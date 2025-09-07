import React from 'react';
import { 
  AnalyzeIcon, 
  DeconstructIcon, 
  SketchIcon, 
  GearsIcon, 
  NotesIcon, 
  TextureIcon 
} from '../constants.tsx';

interface ProcessStepProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const ProcessStep: React.FC<ProcessStepProps> = ({ icon, title, description }) => (
  <div className="flex items-start space-x-4 p-4">
    <div className="flex-shrink-0 w-12 h-12 bg-amber-200/50 rounded-full flex items-center justify-center border border-amber-800/20">
      {icon}
    </div>
    <div>
      <h4 className="text-lg font-bold text-stone-800 font-display">{title}</h4>
      <p className="mt-1 text-stone-600">{description}</p>
    </div>
  </div>
);

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 className="text-3xl md:text-4xl font-bold text-center text-amber-900 mb-12 relative">
    <span className="relative z-10 bg-amber-50 px-4">{children}</span>
    <span className="absolute left-0 right-0 top-1/2 h-px bg-stone-300 z-0"></span>
  </h2>
);

const stepsContent = [
  { title: "1. Analyze Modern Object", description: "The AI identifies key features, materials, and the purpose of the uploaded image." },
  { title: "2. Deconstruct to Core Form", description: "It simplifies the object into basic geometric shapes and functional parts." },
  { title: "3. Apply Da Vinci Sketch Style", description: "The model is trained on Da Vinci's sketches to replicate his line work, shading, and hatching." },
  { title: "4. Introduce Mechanical Concepts", description: "It creatively adds gears, levers, and wooden structures, typical of Renaissance engineering." },
  { title: "5. Add Mirror-Writing Annotations", description: "Fictional, reversed Italian script is added to mimic Leonardo's famous note-taking style." },
  { title: "6. Render on Parchment Texture", description: "The final image is given an aged, parchment-like background to complete the manuscript feel." }
];

const icons = [
  <AnalyzeIcon />,
  <DeconstructIcon />,
  <SketchIcon />,
  <GearsIcon />,
  <NotesIcon />,
  <TextureIcon />,
];

const processSteps = stepsContent.map((step, index) => ({
  ...step,
  icon: icons[index]
}));

const Process: React.FC = () => {
  return (
    <section id="process" className="py-16 md:py-20 px-4">
      <div className="container mx-auto">
        <SectionTitle>The Transformation Process</SectionTitle>
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-x-8 gap-y-10">
          {processSteps.map((step, index) => (
            <ProcessStep 
              key={index} 
              icon={step.icon} 
              title={step.title} 
              description={step.description} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;