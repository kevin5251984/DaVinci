import React, { useState, useEffect } from 'react';

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 className="text-3xl md:text-4xl font-bold text-center text-amber-900 mb-12 relative">
    <span className="relative z-10 bg-amber-50 px-4">{children}</span>
    <span className="absolute left-0 right-0 top-1/2 h-px bg-stone-300 z-0"></span>
  </h2>
);

interface FetchedImageProps {
  src: string;
  alt: string;
  className: string;
}

const FetchedImage: React.FC<FetchedImageProps> = ({ src, alt, className }) => {
  const [imageUrl, setImageUrl] = useState('');

  useEffect(() => {
    let objectUrl: string | undefined;
    const fetchImage = async () => {
      try {
        const response = await fetch(src);
        if (!response.ok) {
          throw new Error(`Network response was not ok for ${src}`);
        }
        const blob = await response.blob();
        objectUrl = URL.createObjectURL(blob);
        setImageUrl(objectUrl);
      } catch (error) {
        console.error(`Failed to fetch image from ${src}:`, error);
      }
    };

    fetchImage();

    return () => {
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [src]);

  if (!imageUrl) {
    return <div className={`${className} bg-stone-200 animate-pulse`}></div>;
  }

  return <img src={imageUrl} alt={alt} className={className} />;
};


const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-16 md:py-20 px-4">
      <div className="container mx-auto">
        <SectionTitle>From the Workshop</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {/* Main Image */}
          <div className="md:col-span-3 p-4 bg-white shadow-xl rounded-lg border-2 border-stone-300">
            <FetchedImage src="public/01.png" alt="Da Vinci style flashlight diagram" className="rounded-md w-full h-auto" />
            <p className="text-center text-sm text-stone-600 mt-2">Detailed schematic of a reimagined flashlight.</p>
          </div>
          
          {/* Side Images */}
          <div className="md:col-span-2 grid grid-cols-2 md:grid-cols-1 gap-6">
            <div className="p-4 bg-white shadow-lg rounded-lg border-2 border-stone-300">
              <FetchedImage src="public/02.png" alt="Da Vinci style flashlight components" className="rounded-md w-full h-auto" />
              <p className="text-center text-sm text-stone-600 mt-2">Exploded view of the internal mechanics.</p>
            </div>
            <div className="p-4 bg-white shadow-lg rounded-lg border-2 border-stone-300">
              <FetchedImage src="public/03.png" alt="Da Vinci style flashlight perspective sketch" className="rounded-md w-full h-auto" />
              <p className="text-center text-sm text-stone-600 mt-2">Study of light and form.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;