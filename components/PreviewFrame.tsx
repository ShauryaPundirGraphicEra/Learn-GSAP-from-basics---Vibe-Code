
import React, { useMemo } from 'react';
import { UserCode } from '../types';

interface PreviewFrameProps {
  code: UserCode;
}

const PreviewFrame: React.FC<PreviewFrameProps> = ({ code }) => {
  // We use useMemo to generate the full document string whenever the code changes.
  // The iframe will automatically reload when the srcdoc attribute updates.
  const srcDoc = useMemo(() => {
    return `
      <!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="UTF-8">
          <style>
            body { 
              margin: 0; 
              padding: 20px; 
              font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; 
              background: #f8fafc; 
              color: #1e293b;
              min-height: 100vh;
              overflow-x: hidden;
            }
            ${code.css}
          </style>
          <!-- GSAP CORE -->
          <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
          <!-- GSAP PLUGINS -->
          <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
        </head>
        <body>
          ${code.html}
          <script>
            // We use a slight delay to ensure GSAP and plugins are fully initialized
            // and the DOM is ready before executing the user's animation code.
            window.addEventListener('load', () => {
              try {
                ${code.js}
              } catch (e) {
                console.error("GSAP Execution Error:", e);
              }
            });
          </script>
        </body>
      </html>
    `;
  }, [code.html, code.css, code.js]);

  return (
    <div className="w-full h-full bg-white rounded-lg overflow-hidden border border-slate-700 shadow-xl relative flex flex-col">
      <div className="flex-none h-8 bg-slate-100 border-b flex items-center px-3 gap-1.5 z-10">
        <div className="w-2.5 h-2.5 rounded-full bg-rose-400"></div>
        <div className="w-2.5 h-2.5 rounded-full bg-amber-400"></div>
        <div className="w-2.5 h-2.5 rounded-full bg-emerald-400"></div>
        <span className="text-[10px] text-slate-500 ml-2 font-bold uppercase tracking-wider">Live Preview</span>
      </div>
      <div className="flex-grow relative">
        <iframe
          title="preview"
          srcDoc={srcDoc}
          className="absolute inset-0 w-full h-full border-none"
          sandbox="allow-scripts"
        />
      </div>
    </div>
  );
};

export default PreviewFrame;
