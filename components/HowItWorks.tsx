import React from 'react';
import { PenLine, Cpu, Layers, FileText } from 'lucide-react';
import { Step } from '../types';

const steps: Step[] = [
  {
    id: 1,
    title: "Capture context",
    description: "Input your raw idea, observation, or vague hypothesis in natural language.",
    icon: PenLine
  },
  {
    id: 2,
    title: "Parallel Analysis",
    description: "Our system runs simultaneous deep-dives on users, competition, and technical feasibility.",
    icon: Cpu
  },
  {
    id: 3,
    title: "Strategic Synthesis",
    description: "Insights are converged into a coherent opportunity map and clear value proposition.",
    icon: Layers
  },
  {
    id: 4,
    title: "Actionable Report",
    description: "Export a comprehensive thesis with risks, roadmap options, and pitch narratives.",
    icon: FileText
  }
];

const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="py-24 bg-zinc-50 border-y border-zinc-200">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900 mb-4">
            Deep strategy work. <span className="text-zinc-400">Automated.</span>
          </h2>
          <p className="text-lg text-zinc-600 max-w-xl">
            We replace weeks of scattered Googling and whiteboard sessions with a structured, rigorous intelligent process.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8 relative">
           {/* Connecting Line (Desktop) */}
           <div className="hidden md:block absolute top-12 left-0 w-full h-px bg-zinc-200 -z-10 transform translate-y-1/2"></div>
           
           {steps.map((step) => (
             <div key={step.id} className="relative bg-zinc-50 md:bg-transparent">
               <div className="w-12 h-12 bg-white border border-zinc-200 rounded-lg flex items-center justify-center mb-6 shadow-sm">
                 <step.icon size={20} className="text-zinc-900" />
               </div>
               <h3 className="text-lg font-bold text-zinc-900 mb-2">{step.title}</h3>
               <p className="text-sm text-zinc-600 leading-relaxed">
                 {step.description}
               </p>
             </div>
           ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;