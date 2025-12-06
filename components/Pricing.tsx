import React from 'react';
import { Check } from 'lucide-react';
import { PricingTier } from '../types';

const tiers: PricingTier[] = [
  {
    name: "Explore",
    price: "$49",
    audience: "For individual founders",
    features: ["5 Idea validations / month", "Basic market reports", "PDF Export"],
    cta: "Start Exploring"
  },
  {
    name: "Build",
    price: "$199",
    audience: "For startup teams",
    features: ["Unlimited validations", "Deep-dive competitor analysis", "Pitch deck narrative generation", "Team collaboration (3 seats)"],
    cta: "Get Started",
    featured: true
  },
  {
    name: "Scale",
    price: "Custom",
    audience: "For innovation studios",
    features: ["Enterprise security", "Custom frameworks", "API access", "Dedicated strategist support"],
    cta: "Contact Sales"
  }
];

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-24 bg-white border-b border-zinc-200">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900 mb-4">
            Simple, transparent pricing.
          </h2>
          <p className="text-zinc-600">Invest in clarity before you invest in code.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto items-start">
          {tiers.map((tier, index) => (
            <div 
              key={index} 
              className={`relative p-8 rounded-xl border ${
                tier.featured 
                  ? 'border-zinc-900 shadow-2xl scale-105 z-10 bg-white' 
                  : 'border-zinc-200 bg-zinc-50/50'
              }`}
            >
              <div className="mb-8">
                <h3 className="text-lg font-medium text-zinc-900 mb-2">{tier.name}</h3>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-4xl font-bold text-zinc-900">{tier.price}</span>
                  {tier.price !== "Custom" && <span className="text-zinc-500 text-sm">/month</span>}
                </div>
                <p className="text-sm text-zinc-500">{tier.audience}</p>
              </div>

              <ul className="space-y-4 mb-8">
                {tier.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check size={18} className="text-zinc-900 shrink-0 mt-0.5" />
                    <span className="text-sm text-zinc-600 leading-snug">{feature}</span>
                  </li>
                ))}
              </ul>

              <button 
                className={`w-full py-3 px-4 rounded-md text-sm font-medium transition-colors ${
                  tier.featured
                    ? 'bg-zinc-900 text-white hover:bg-zinc-800'
                    : 'bg-white border border-zinc-200 text-zinc-900 hover:bg-zinc-50'
                }`}
              >
                {tier.cta}
              </button>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
            <p className="text-sm text-zinc-500">
                Are you an enterprise partner? <a href="#" className="underline text-zinc-900">Let's talk about custom integrations.</a>
            </p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;