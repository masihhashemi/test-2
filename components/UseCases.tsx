import React from 'react';
import { UseCase } from '../types';

const cases: UseCase[] = [
  {
    title: "For Startup Founders",
    target: "Early Stage",
    description: "Stop building in the dark. Validate your hunch before writing a single line of code. Get clarity on who cares and why."
  },
  {
    title: "For Product Teams",
    target: "Scale Ups",
    description: "Explore adjacent features or new product lines without distracting the core team. Frame problems before solutions."
  },
  {
    title: "For Innovation Labs",
    target: "Enterprise",
    description: "Map complex opportunity spaces rapidly. Turn boardroom directives into concrete, evidence-backed strategic options."
  }
];

const UseCases: React.FC = () => {
  return (
    <section id="use-cases" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900">
            Built for those who build.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {cases.map((useCase, index) => (
            <div key={index} className="group p-8 border border-zinc-100 bg-white hover:border-zinc-200 hover:shadow-xl transition-all duration-300 rounded-xl">
              <div className="mb-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                  {useCase.target}
                </span>
              </div>
              <h3 className="text-xl font-bold text-zinc-900 mb-3 group-hover:text-blue-600 transition-colors">
                {useCase.title}
              </h3>
              <p className="text-zinc-600 leading-relaxed">
                {useCase.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UseCases;