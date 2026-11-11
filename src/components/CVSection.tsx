import React, { useState } from 'react';
import { FileText, Download, Upload, ExternalLink, Maximize2 } from 'lucide-react';

export const CVSection: React.FC = () => {
  const [cvUrl, setCvUrl] = useState<string>('/cv.pdf');
  const [hasFile, setHasFile] = useState<boolean>(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setCvUrl(url);
      setHasFile(true);
    }
  };

  return (
    <section id="cv" className="py-20 md:py-28 border-b border-white/20">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Curriculum Vitae
          </h2>

          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/25 rounded-xl transition-colors cursor-pointer shadow-sm">
              <Upload className="w-4 h-4 text-white" />
              <span>Upload CV PDF</span>
              <input 
                type="file" 
                accept="application/pdf" 
                onChange={handleFileUpload} 
                className="hidden" 
              />
            </label>

            {hasFile && (
              <a
                href={cvUrl}
                download="Hasib_Zia_CV.pdf"
                className="flex items-center gap-2 px-4 py-2 text-xs font-bold text-black bg-white hover:bg-neutral-200 rounded-xl transition-colors shadow-md"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF</span>
              </a>
            )}
          </div>
        </div>

        {/* CV Embed Container */}
        <div className="glass-card-pop rounded-2xl overflow-hidden p-2 sm:p-4 min-h-[600px] flex flex-col justify-center items-center">
          {hasFile ? (
            <iframe
              src={cvUrl}
              title="Hasib Zia Curriculum Vitae"
              className="w-full h-[750px] rounded-xl border border-white/10 bg-white"
            />
          ) : (
            <div className="w-full h-[650px] rounded-xl border-2 border-dashed border-white/20 flex flex-col items-center justify-center p-8 text-center bg-black/40">
              <div className="w-16 h-16 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center mb-4 text-white shadow-lg">
                <FileText className="w-8 h-8" />
              </div>

              <h3 className="text-xl font-bold text-white mb-2">
                CV Document Space
              </h3>

              <p className="text-sm text-neutral-300 max-w-md mb-6 leading-relaxed">
                Space reserved for embedding your CV PDF. You can upload your PDF directly using the button above, or place a file named <code className="text-white font-mono bg-white/10 px-1.5 py-0.5 rounded">cv.pdf</code> in your project public folder.
              </p>

              <label className="flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-black bg-white hover:bg-neutral-200 rounded-xl transition-colors cursor-pointer shadow-md">
                <Upload className="w-4 h-4" />
                <span>Select PDF to Embed</span>
                <input 
                  type="file" 
                  accept="application/pdf" 
                  onChange={handleFileUpload} 
                  className="hidden" 
                />
              </label>
            </div>
          )}
        </div>

      </div>
    </section>
  );
};
