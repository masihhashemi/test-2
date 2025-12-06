import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { FaqItem } from '../types';

const faqs: FaqItem[] = [
  {
    question: "Who is this for?",
    answer: "ParallelFoundry is designed for startup founders, product managers, and corporate innovation teams who want to rigorously test ideas before investing significant resources in building them."
  },
  {
    question: "Do I need to understand AI?",
    answer: "Not at all. We handle the complexity of the agent workflows. You simply provide your ideas and context in plain English, and we deliver structured business insights."
  },
  {
    question: "What do I need to provide to get value?",
    answer: "A rough idea is enough to start. The more context you provide (target market, initial observations, constraints), the more specific the output will be."
  },
  {
    question: "Will this replace customer interviews?",
    answer: "No. ParallelFoundry helps you shape *what* to ask and *who* to interview. It synthesizes secondary research to prep you for high-quality primary research."
  },
  {
    question: "Can I export the results?",
    answer: "Yes. All reports can be exported as PDF, Notion pages, or slide decks to share with your team or investors."
  }
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-3xl">
        <h2 className="text-3xl font-bold tracking-tight text-zinc-900 mb-12 text-center">
          Common Questions
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-zinc-100 last:border-0">
              <button
                className="w-full flex justify-between items-center py-6 text-left focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="text-lg font-medium text-zinc-900">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="text-zinc-400" size={20} />
                ) : (
                  <ChevronDown className="text-zinc-400" size={20} />
                )}
              </button>
              {openIndex === index && (
                <div className="pb-6 text-zinc-600 leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;