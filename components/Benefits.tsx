import React from 'react';
import { Target, Users, Zap, ShieldAlert, BarChart3, Puzzle } from 'lucide-react';
import { Benefit } from '../types';

const benefits: Benefit[] = [
  {
    title: "Audience Clarity",
    description: "Pinpoint exactly who feels the pain most acutely.",
    icon: Users
  },
  {
    title: "Market Gaps",
    description: "Identify where current solutions are failing users.",
    icon: Target
  },
  {
    title: "Velocity",
    description: "Move from 'what if' to 'here is how' in hours.",
    icon: Zap
  },
  {
    title: "Risk Mitigation",
    description: "Spot business model flaws before they become costs.",
    icon: ShieldAlert
  },
  {
    title: "Revenue Logic",
    description: "Validate the viability of your unit economics early.",
    icon: BarChart3
  },
  {
    title: "Solution Fit",
    description: "Ensure the mechanism actually solves the core problem.",
    icon: Puzzle
  }
];

const Benefits: React.FC = () => {
  return (
    <section className="py-24 bg-zinc-900 text-white">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex gap-4">
              <div className="shrink-0 mt-1">
                <div className="w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center text-zinc-100">
                    <benefit.icon size={20} />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-bold mb-2 text-zinc-100">{benefit.title}</h3>
                <p className="text-zinc-400 leading-relaxed text-sm">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;