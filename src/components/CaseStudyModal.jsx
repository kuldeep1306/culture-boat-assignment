import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';

export default function CaseStudyModal({ study, onClose, onInquire }) {
  useEffect(() => {
    if (!study) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [study, onClose]);

  if (!study) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141311]/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#181715]/15 bg-[#FCFBF8] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close case study"
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#FCFBF8]/90 text-[#181715] shadow-md transition hover:bg-[#181715] hover:text-[#FCFBF8]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="aspect-[16/9] w-full overflow-hidden bg-[#EFEAE1]">
          <img
            src={study.image}
            alt={study.client}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-10">
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#C44D34]">
            <span>{study.category}</span>
            <span className="text-[#181715]/25">•</span>
            <span className="text-[#635E56]">{study.year}</span>
          </div>

          <h2 id="case-study-title" className="mt-3 font-serif text-3xl font-medium text-[#181715] sm:text-4xl">
            {study.client}
          </h2>
          <p className="mt-2 text-base leading-relaxed text-[#635E56]">{study.headline}</p>

          <div className="mt-6 flex flex-wrap gap-2">
            {study.services.map((service) => (
              <span
                key={service}
                className="rounded-full border border-[#181715]/12 bg-[#F7F4EF] px-3.5 py-1 text-xs font-medium text-[#181715]"
              >
                {service}
              </span>
            ))}
          </div>

          <div className="mt-8 grid gap-6 border-t border-[#181715]/10 pt-7 sm:grid-cols-3">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#635E56]">
                The Challenge
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#181715]/85">{study.challenge}</p>
            </div>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#635E56]">
                Our Approach
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#181715]/85">{study.approach}</p>
            </div>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#635E56]">
                Impact & Outcome
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#181715]/85">{study.outcome}</p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#181715]/10 pt-6">
            <span className="text-xs text-[#635E56]">
              Interested in a similar campaign for your brand?
            </span>
            <button
              type="button"
              onClick={() => {
                onClose();
                onInquire();
              }}
              className="inline-flex items-center gap-2 rounded-full bg-[#181715] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#FCFBF8] transition hover:bg-[#C44D34]"
            >
              Discuss a Campaign
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
