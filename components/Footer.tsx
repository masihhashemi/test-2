import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 bg-white border-t border-zinc-200">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold tracking-tight text-zinc-900 mb-2">ParallelFoundry</h3>
            <p className="text-sm text-zinc-500">
              Turning messy ideas into sharp startup theses.
            </p>
          </div>

          <div className="flex gap-8">
            <a href="#" className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors">Privacy Policy</a>
            <a href="#" className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors">Terms of Service</a>
            <a href="#" className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors">Contact</a>
          </div>

          <div className="text-sm text-zinc-400">
            © ParallelFoundry, 2025
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-zinc-100 text-center">
            <button className="bg-zinc-900 text-white px-8 py-3 rounded-md font-medium hover:bg-zinc-800 transition-colors">
                Get early access
            </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;