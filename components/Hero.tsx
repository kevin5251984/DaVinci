import React, { useRef } from 'react';

// Helper: Spinner component for loading state
const Spinner: React.FC = () => (
  <div className="absolute inset-0 bg-white/70 flex justify-center items-center rounded-lg">
    <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-amber-800"></div>
  </div>
);

// Helper: Camera Icon for the placeholder
const CameraIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20 text-stone-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

// Helper: Polaroid Card component
interface PolaroidCardProps {
  imageSrc: string | null;
  title: string;
  children?: React.ReactNode;
}
const PolaroidCard: React.FC<PolaroidCardProps> = ({ imageSrc, title, children }) => (
  <div className="w-full max-w-md">
    <div className="bg-white p-4 pb-2 shadow-xl rounded-lg border-2 border-stone-300 transform transition-transform duration-300 relative">
      <div className="bg-black aspect-square rounded-sm flex justify-center items-center overflow-hidden">
        {imageSrc ? <img src={imageSrc} alt={title} className="w-full h-full object-cover" /> : children}
      </div>
    </div>
    <p className="text-center font-display text-lg text-stone-700 mt-4">{title}</p>
  </div>
);

interface HeroProps {
  uploadedImageUrl: string | null;
  generatedImage: string | null;
  isLoading: boolean;
  error: string | null;
  onFileSelect: (file: File) => void;
  onTransform: () => void;
  onReset: () => void;
}

const Hero: React.FC<HeroProps> = ({
  uploadedImageUrl,
  generatedImage,
  isLoading,
  error,
  onFileSelect,
  onTransform,
  onReset,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleContainerClick = () => {
    if (!uploadedImageUrl && fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onFileSelect(file);
    }
    // Reset file input to allow uploading the same file again
    event.target.value = ''; 
  };
  
  const hasUploaded = !!uploadedImageUrl;
  const isTransformed = !!generatedImage;

  return (
    <section id="home" className="py-16 md:py-24 px-4">
      <div className="container mx-auto flex flex-col items-center text-center">
        <div className="max-w-3xl">
          <h2 className="text-3xl md:text-5xl font-bold text-stone-900 leading-tight">Transform Your Photos into Da Vinci Sketches</h2>
          <h3 className="text-xl md:text-2xl text-amber-800 mt-2 mb-6">Upload an image and watch our AI artist channel the spirit of the Renaissance.</h3>
          <p className="text-stone-700 leading-relaxed mb-10">
            Inspired by Leonardo da Vinci's meticulous process, this tool uses generative AI to deconstruct and reimagine modern objects as if they were conceived in his workshop. Witness the fusion of past and present, art and technology.
          </p>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative max-w-2xl mb-6" role="alert">
            <strong className="font-bold">Error: </strong>
            <span className="block sm:inline">{error}</span>
          </div>
        )}

        <div className="w-full flex flex-col md:flex-row justify-center items-start gap-8 md:gap-12">
          {!isTransformed ? (
            <div className="w-full max-w-md relative">
               <div 
                className={`bg-white p-4 pb-12 shadow-xl rounded-lg border-2 border-stone-300 transform transition-transform duration-300 relative ${!hasUploaded ? 'cursor-pointer hover:-rotate-1' : ''}`}
                onClick={handleContainerClick}
                role="button"
                aria-label="Upload an image"
              >
                <div className="bg-black aspect-square rounded-sm flex justify-center items-center overflow-hidden">
                  {uploadedImageUrl ? (
                    <img src={uploadedImageUrl} alt="Uploaded image preview" className="w-full h-full object-cover" />
                  ) : (
                    <div className="flex flex-col items-center">
                      <CameraIcon />
                      <p className="font-display text-xl text-stone-500">Click to Upload</p>
                    </div>
                  )}
                </div>
                {isLoading && <Spinner />}
              </div>
              <p className="text-center font-display text-2xl text-stone-700 mt-4">
                {hasUploaded ? "Ready to Transform" : "Your Modern Object"}
              </p>
            </div>
          ) : (
            <>
              <PolaroidCard imageSrc={uploadedImageUrl} title="Your Original" />
              <PolaroidCard imageSrc={generatedImage} title="Da Vinci's Version" />
            </>
          )}
        </div>

        <div className="mt-8">
          {!hasUploaded && (
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              className="hidden"
              accept="image/png, image/jpeg, image/webp"
            />
          )}

          {hasUploaded && !isTransformed && (
            <button
              onClick={onTransform}
              disabled={isLoading}
              className="bg-amber-800 text-white font-bold py-3 px-10 rounded-full hover:bg-amber-900 transition-colors duration-300 shadow-lg disabled:bg-stone-400 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Inventing...' : 'Transform into Manuscript'}
            </button>
          )}

          {isTransformed && (
            <button
              onClick={onReset}
              className="bg-stone-700 text-white font-bold py-3 px-10 rounded-full hover:bg-stone-800 transition-colors duration-300 shadow-lg"
            >
              Start a New Invention
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default Hero;