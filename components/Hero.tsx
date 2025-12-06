import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const outcomes = [
  "Sharper problem statements",
  "Clearer target audience",
  "Market gaps mapped",
  "Solution options + risks"
];

const Hero: React.FC = () => {
  return (
    <section className="pt-32 pb-20 md:pt-48 md:pb-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 border border-zinc-200 mb-8">
            <span className="w-2 h-2 rounded-full bg-blue-600"></span>
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-600">Now in Private Beta</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-zinc-900 mb-8 leading-[1.1]">
            Turn messy ideas into <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-br from-zinc-900 to-zinc-500">
              sharp startup theses.
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-zinc-500 mb-10 max-w-2xl mx-auto leading-relaxed font-light">
            ParallelFoundry runs multiple research and strategy workflows simultaneously—giving you rigor, clarity, and validation in minutes, not months.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <button className="w-full sm:w-auto bg-zinc-900 hover:bg-zinc-800 text-white text-lg font-medium px-8 py-4 rounded-md transition-all flex items-center justify-center gap-2 group">
              Get early access
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="w-full sm:w-auto bg-white hover:bg-zinc-50 border border-zinc-200 text-zinc-900 text-lg font-medium px-8 py-4 rounded-md transition-all">
              View example report
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-left border-t border-zinc-100 pt-10">
            {outcomes.map((outcome, index) => (
              <div key={index} className="flex items-center gap-3">
                <CheckCircle2 size={16} className="text-blue-600 shrink-0" />
                <span className="text-sm font-medium text-zinc-600">{outcome}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;