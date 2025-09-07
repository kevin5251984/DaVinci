import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="py-6 px-4 md:px-8 bg-amber-100/50 backdrop-blur-sm sticky top-0 z-10 border-b border-amber-800/20">
      <div className="container mx-auto text-center">
        <h1 className="text-2xl md:text-4xl font-bold text-amber-900 tracking-wider">
          Da Vinci's Modern Inventions
        </h1>
        <p className="text-sm md:text-base text-stone-600 mt-1">Reimagining modern objects in the style of the master.</p>
      </div>
    </header>
  );
};

export default Header;