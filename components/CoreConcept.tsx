import React from 'react';

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 className="text-3xl md:text-4xl font-bold text-center text-amber-900 mb-12 relative">
    <span className="relative z-10 bg-amber-50 px-4">{children}</span>
    <span className="absolute left-0 right-0 top-1/2 h-px bg-stone-300 z-0"></span>
  </h2>
);

const sections = [
  { 
    title: "Observation & Analysis", 
    description: "Just as Leonardo studied the world around him, our AI first analyzes the core function and form of your object." 
  },
  { 
    title: "Deconstruction", 
    description: "We break down the object into its fundamental components and mechanisms, searching for its mechanical soul." 
  },
  { 
    title: "Renaissance Reimagination", 
    description: "Finally, we 'resurrect' the object using the materials, techniques, and artistic style of Da Vinci's codices." 
  }
];

const CoreConcept: React.FC = () => {
  return (
    <section id="core-concept" className="py-16 md:py-20 px-4 bg-amber-100/70">
      <div className="container mx-auto">
        <SectionTitle>The Da Vinci Method</SectionTitle>
        <div className="grid md:grid-cols-3 gap-8 text-center">
          {sections.map((section, index) => (
            <div className="p-6" key={index}>
              <h3 className="text-xl font-bold font-display text-stone-800 mb-4">{section.title}</h3>
              <p className="text-stone-600 leading-relaxed">
                {section.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoreConcept;