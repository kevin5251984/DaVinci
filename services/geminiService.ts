/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import { 
    GoogleGenAI, 
    GenerateContentResponse, 
    Modality,
    Part
} from "@google/genai";

// Safely access the API key to prevent a crash if `process` is not defined.
const API_KEY = (globalThis as any).process?.env?.API_KEY || '';

// A single, module-level instance of the Gemini AI client.
// It's initialized once and reused for all calls.
let ai: GoogleGenAI | null = null;

if (API_KEY) {
    ai = new GoogleGenAI({ apiKey: API_KEY });
} else {
    console.warn("Gemini API key is not configured. The application will load, but image generation will fail.");
}

// --- Helper Functions ---

/**
 * Fetches an image from a URL and converts it into a GenAI Part object.
 * @param url The URL of the image to fetch.
 * @returns A promise that resolves to a Part object.
 */
async function urlToPart(url: string): Promise<Part> {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`Failed to fetch image ${url}: ${response.statusText}`);
    }
    const blob = await response.blob();
    
    let mimeType = blob.type;
    // If the server doesn't provide a MIME type, infer it from the file extension.
    if (!mimeType) {
        const extension = url.split('.').pop()?.toLowerCase();
        switch (extension) {
            case 'png':
                mimeType = 'image/png';
                break;
            case 'jpg':
            case 'jpeg':
                mimeType = 'image/jpeg';
                break;
            case 'webp':
                mimeType = 'image/webp';
                break;
            default:
                // If the type is still unknown, we can't proceed.
                throw new Error(`Could not determine MIME type for ${url}`);
        }
    }

    const data = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => {
            if (typeof reader.result === 'string') {
                const parts = reader.result.split(',');
                if (parts.length === 2) {
                    resolve(parts[1]);
                } else {
                    reject(new Error('Invalid Data URL format.'));
                }
            } else {
                reject(new Error('Failed to read blob as a data URL.'));
            }
        };
        reader.onerror = reject;
        reader.readAsDataURL(blob);
    });

    return { inlineData: { mimeType, data } };
}


/**
 * Processes the Gemini API response, extracting the image or throwing an error if none is found.
 * @param response The response from the generateContent call.
 * @returns A data URL string for the generated image.
 */
function processGeminiResponse(response: GenerateContentResponse): string {
    // According to the image editing guide, the response can contain multiple parts.
    // We should iterate through them to find the image.
    for (const part of response.candidates?.[0]?.content?.parts ?? []) {
        if (part.inlineData) {
            const { mimeType, data } = part.inlineData;
            return `data:${mimeType};base64,${data}`;
        }
    }

    const textResponse = response.text?.trim();
    console.error("API did not return an image. Response:", textResponse);
    throw new Error(`The AI model responded with text instead of an image: "${textResponse || 'No text response received.'}"`);
}

/**
 * A wrapper for the Gemini API call that includes a retry mechanism for internal server errors.
 * @param allParts An array containing all image and text parts for the request.
 * @returns The GenerateContentResponse from the API.
 */
async function callGeminiWithRetry(allParts: Part[]): Promise<GenerateContentResponse> {
    if (!ai) {
        throw new Error("Gemini client is not initialized. Was the API key provided?");
    }

    const maxRetries = 3;
    const initialDelay = 1000;
   
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
            return await ai.models.generateContent({
                model: 'gemini-2.5-flash-image-preview',
                contents: { parts: allParts },
                 config: {
                    responseModalities: [Modality.IMAGE, Modality.TEXT],
                },
            });
        } catch (error) {
            console.error(`Error calling Gemini API (Attempt ${attempt}/${maxRetries}):`, error);
            const errorMessage = error instanceof Error ? error.message : JSON.stringify(error);
            const isInternalError = errorMessage.includes('"code":500') || errorMessage.includes('INTERNAL');

            if (isInternalError && attempt < maxRetries) {
                const delay = initialDelay * Math.pow(2, attempt - 1);
                console.log(`Internal error detected. Retrying in ${delay}ms...`);
                await new Promise(resolve => setTimeout(resolve, delay));
                continue;
            }
            throw error;
        }
    }
    throw new Error("Gemini API call failed after all retries.");
}


/**
 * Generates an image from a source image and a prompt.
 * @param imageDataUrl A data URL string of the source image (e.g., 'data:image/png;base64,...').
 * @param prompt The prompt to guide the image generation.
 * @returns A promise that resolves to a base64-encoded image data URL of the generated image.
 */
export async function generateImageFromPrompt(imageDataUrl: string, prompt: string): Promise<string> {
  if (!API_KEY) {
    throw new Error("Gemini API Key is not configured. Unable to generate an image.");
  }

  const match = imageDataUrl.match(/^data:(image\/\w+);base64,(.*)$/);
  if (!match) {
    throw new Error("Invalid image data URL format. Expected 'data:image/...;base64,...'");
  }
  const [, mimeType, base64Data] = match;

    const userImagePart: Part = {
        inlineData: { mimeType, data: base64Data },
    };
    
    const textPart: Part = { text: prompt };

    // Load reference images to guide the model's style.
    // These images (01.png, 02.png, 03.png) demonstrate the desired "da Vinci manuscript" aesthetic.
    const basePart1 = await urlToPart('public/01.png');
    const basePart2 = await urlToPart('public/02.png');
    const basePart3 = await urlToPart('public/03.png');

    const allParts = [
      // Providing the reference images first to set the style context.
      basePart1,
      basePart2,
      basePart3,
      // Then provide the user's image to be transformed.
      userImagePart,
      // Finally, the instruction.
      textPart,
    ];

    try {
        console.log("Attempting generation with prompt and reference images...");
        const response = await callGeminiWithRetry(allParts);
        return processGeminiResponse(response);
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : JSON.stringify(error);
        console.error("An unrecoverable error occurred during image generation.", error);
        throw new Error(`The AI model failed to generate an image. Details: ${errorMessage}`);
    }
}