
import React, { useState, useEffect } from 'react';
import Header from './components/Header.tsx';
import Hero from './components/Hero.tsx';
import CoreConcept from './components/CoreConcept.tsx';
import Process from './components/Process.tsx';
import Tools from './components/Tools.tsx';
import Gallery from './components/Gallery.tsx';
import Contact from './components/Contact.tsx';
import Footer from './components/Footer.tsx';
import { generateImageFromPrompt } from './services/geminiService.ts';


const App: React.FC = () => {
  const [uploadedImageFile, setUploadedImageFile] = useState<File | null>(null);
  const [uploadedImageUrl, setUploadedImageUrl] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Clean up object URLs on unmount or when the URL changes
  useEffect(() => {
    return () => {
      if (uploadedImageUrl) {
        URL.revokeObjectURL(uploadedImageUrl);
      }
    };
  }, [uploadedImageUrl]);

  const handleFileSelect = (file: File) => {
    // Reset previous state before setting new file
    if (uploadedImageUrl) URL.revokeObjectURL(uploadedImageUrl);
    setGeneratedImage(null);
    setError(null);
    setIsLoading(false);
    
    setUploadedImageFile(file);
    setUploadedImageUrl(URL.createObjectURL(file));
  };
  
  const fileToDataUrl = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = error => reject(error);
    });
  };

  const handleTransform = async () => {
    if (!uploadedImageFile) return;

    setIsLoading(true);
    setError(null);

    try {
      const imageDataUrl = await fileToDataUrl(uploadedImageFile);
      
      const prompt = "Transform this image into a Leonardo da Vinci style manuscript drawing. The output should be a sketch on old, yellowed parchment paper, with annotations and notes in his characteristic mirror-writing style. The style should be reminiscent of pen and ink drawings. Do not include any explanatory text, only the image.";

      const generatedImageUrl = await generateImageFromPrompt(imageDataUrl, prompt);
      
      setGeneratedImage(generatedImageUrl);

    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
      setError(`Failed to generate image. Details: ${errorMessage}`);
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    if (uploadedImageUrl) URL.revokeObjectURL(uploadedImageUrl);
    setUploadedImageFile(null);
    setUploadedImageUrl(null);
    setGeneratedImage(null);
    setError(null);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-amber-50">
      <Header />
      <main>
        <Hero 
          uploadedImageUrl={uploadedImageUrl}
          generatedImage={generatedImage}
          isLoading={isLoading}
          error={error}
          onFileSelect={handleFileSelect}
          onTransform={handleTransform}
          onReset={handleReset}
        />
        <CoreConcept />
        <Process />
        <Tools />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;