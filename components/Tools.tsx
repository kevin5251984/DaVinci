import React from 'react';

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 className="text-3xl md:text-4xl font-bold text-center text-amber-900 mb-12 relative">
    <span className="relative z-10 bg-amber-100/70 px-4">{children}</span>
    <span className="absolute left-0 right-0 top-1/2 h-px bg-stone-300 z-0"></span>
  </h2>
);

const ToolIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-amber-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const tools = [
  { name: "Gemini Image Understanding", description: "The core intelligence, analyzing the image and understanding the complex transformation prompt." },
  { name: "Generative AI Image Editing", description: "Advanced generative techniques are used to apply the Da Vinci aesthetic while preserving the object's essence." },
  { name: "React & Tailwind CSS", description: "The workshop's digital framework, ensuring a seamless and responsive experience for the modern inventor." }
];

const Tools: React.FC = () => {
  return (
    <section id="tools" className="py-16 md:py-20 px-4 bg-amber-100/70">
      <div className="container mx-auto">
        <SectionTitle>Powered by Modern Alchemy</SectionTitle>
        <div className="max-w-3xl mx-auto">
          <ul className="space-y-4">
            {tools.map((tool, index) => (
              <li key={index} className="flex items-center bg-amber-50 p-4 rounded-lg shadow-sm border border-stone-200">
                <ToolIcon />
                <div>
                  <h4 className="font-bold text-stone-800">{tool.name}</h4>
                  <p className="text-sm text-stone-600">{tool.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Tools;