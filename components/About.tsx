import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-zinc-50">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="space-y-8">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900">
            Strategy without the chaos.
          </h2>
          
          <div className="prose prose-lg text-zinc-600 leading-relaxed">
            <p>
              We built ParallelFoundry because the early stage of building is often the most chaotic. 
              Founders are overwhelmed by data, conflicting advice, and the pressure to execute.
            </p>
            <p>
              Most great ideas die not because they couldn't be built, but because they solved the wrong problem for the wrong people.
              We believe that structured thinking, amplified by AI, can eliminate the guesswork.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6 pt-8">
            {[
              { title: "Clarity first", desc: "We prize specific, falsifiable hypotheses over vague optimism." },
              { title: "Evidence backed", desc: "Every insight is grounded in market realities, not hallucinations." },
              { title: "Ruthless focus", desc: "We help you identify what matters, and ignore the noise." }
            ].map((item, i) => (
              <div key={i} className="bg-white p-6 border border-zinc-200 rounded-lg">
                <h4 className="font-bold text-zinc-900 mb-2">{item.title}</h4>
                <p className="text-sm text-zinc-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;