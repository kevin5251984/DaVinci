import React from 'react';

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 className="text-3xl md:text-4xl font-bold text-center text-amber-900 mb-12 relative">
    <span className="relative z-10 bg-amber-100/70 px-4">{children}</span>
    <span className="absolute left-0 right-0 top-1/2 h-px bg-stone-300 z-0"></span>
  </h2>
);

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-16 md:py-20 px-4 bg-amber-100/70">
      <div className="container mx-auto text-center max-w-2xl">
        <SectionTitle>Share Your Invention</SectionTitle>
        <p className="text-stone-700 leading-relaxed mb-6">
          Have an idea or a creation you're proud of? We'd love to see how you're blending the old with the new. Reach out and share your work.
        </p>
        <a 
          href="mailto:t110379010@ntut.org.tw" 
          className="inline-block bg-amber-800 text-white font-bold py-3 px-8 rounded-full hover:bg-amber-900 transition-colors duration-300 shadow-lg"
        >
          t110379010@ntut.org.tw
        </a>
      </div>
    </section>
  );
};

export default Contact;