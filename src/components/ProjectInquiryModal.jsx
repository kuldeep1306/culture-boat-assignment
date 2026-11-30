import { useEffect } from 'react';
import { X } from 'lucide-react';
import ContactForm from './ContactForm';
import { STUDIO_INFO } from '../data/cultreBoatData';

export default function ProjectInquiryModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141311]/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#181715]/15 bg-[#F7F4EF] p-6 shadow-2xl sm:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close inquiry modal"
          className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-[#181715]/15 bg-[#FCFBF8] text-[#181715] transition hover:bg-[#181715] hover:text-[#FCFBF8]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="mb-6 pr-10">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C44D34]">
            Start a Conversation
          </span>
          <h2 id="inquiry-modal-title" className="mt-2 font-serif text-3xl font-medium text-[#181715] sm:text-4xl">
            Let’s build your brand narrative.
          </h2>
          <p className="mt-2 text-sm text-[#635E56]">
            {STUDIO_INFO.address} · {STUDIO_INFO.hours}
          </p>
        </div>

        <ContactForm compact />
      </div>
    </div>
  );
}
