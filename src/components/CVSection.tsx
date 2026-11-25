import React, { useState, useEffect } from 'react';
import { FileText, Download, Upload, ArrowLeft, ExternalLink } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface CVSectionProps {
  onBackHome: () => void;
}

export const CVSection: React.FC<CVSectionProps> = ({ onBackHome }) => {
  const [cvUrl, setCvUrl] = useState<string>('/cv.pdf');
  const [hasFile, setHasFile] = useState<boolean>(false);

  useEffect(() => {
    let cancelled = false;
    fetch('/cv.pdf', { method: 'HEAD' })
      .then((res) => {
        const contentType = res.headers.get('content-type') || '';
        if (!cancelled && res.ok && contentType.includes('pdf')) {
          setCvUrl('/cv.pdf');
          setHasFile(true);
        }
      })
      .catch(() => {
        // Ignore if /cv.pdf does not exist yet
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setCvUrl(url);
      setHasFile(true);
    }
  };

  return (
    <section id="cv" className="min-h-[calc(100vh-4rem)] bg-[#111116] text-white py-12 md:py-16 border-b-2 border-[#111116]">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Top Navigation & Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-8 pb-6 border-b border-white/15">
          <div>
            <button
              onClick={onBackHome}
              className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#D2FD51] hover:text-white transition-colors mb-3 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Portfolio</span>
            </button>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
              Curriculum Vitae
            </h1>
            <p className="text-xs sm:text-sm text-neutral-300 mt-1 font-mono">
              {PERSONAL_INFO.name} · {PERSONAL_INFO.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="vibrant-btn-primary flex items-center gap-2 px-5 py-2.5 text-xs font-extrabold rounded-full cursor-pointer whitespace-nowrap shrink-0">
              <Upload className="w-4 h-4 text-[#111116]" />
              <span>Upload CV PDF</span>
              <input 
                type="file" 
                accept="application/pdf" 
                onChange={handleFileUpload} 
                className="hidden" 
              />
            </label>

            {hasFile && (
              <>
                <a
                  href={cvUrl}
                  download="Hasib_Zia_CV.pdf"
                  className="flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-[#111116] bg-[#FAF7F2] hover:bg-white rounded-full transition-colors border-2 border-[#FAF7F2] whitespace-nowrap shrink-0"
                >
                  <Download className="w-4 h-4" />
                  <span>Download PDF</span>
                </a>
                <a
                  href={cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 text-xs font-bold text-white bg-[#1E4EE0] hover:bg-[#3577F6] rounded-full transition-colors border-2 border-[#1E4EE0] whitespace-nowrap shrink-0"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Open Full Tab</span>
                </a>
              </>
            )}
          </div>
        </div>

        {/* Full Sub-Page PDF Viewer Container */}
        <div className="rounded-2xl overflow-hidden bg-[#1A1A22] border-2 border-[#D2FD51]/50 p-3 sm:p-5 min-h-[75vh] flex flex-col justify-center items-center shadow-2xl">
          {hasFile ? (
            <iframe
              src={cvUrl}
              title="Hasib Zia Curriculum Vitae"
              className="w-full h-[80vh] min-h-[680px] rounded-xl border border-white/15 bg-white"
            />
          ) : (
            <div className="w-full h-[65vh] min-h-[520px] rounded-xl border-2 border-dashed border-white/25 flex flex-col items-center justify-center p-8 text-center bg-[#111116]">
              <div className="w-16 h-16 rounded-2xl bg-[#D2FD51] border-2 border-[#111116] flex items-center justify-center mb-5 text-[#111116] shadow-[4px_4px_0px_#1E4EE0]">
                <FileText className="w-8 h-8" />
              </div>

              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white mb-2">
                CV PDF Ready for Upload
              </h2>

              <p className="text-sm text-neutral-300 max-w-md mb-6 leading-relaxed">
                Upload your CV PDF in the chat or select it below to display the full document right on this page.
              </p>

              <label className="vibrant-btn-primary flex items-center gap-2 px-6 py-3 text-xs font-extrabold rounded-full cursor-pointer">
                <Upload className="w-4 h-4 text-[#111116]" />
                <span>Select PDF to Preview</span>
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
