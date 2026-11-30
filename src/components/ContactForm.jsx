import { useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  designation: '',
  service: 'Brand Strategy & Consultancy',
  budget: '₹1L – ₹3L / month',
  message: '',
};

export default function ContactForm({ compact = false, onSuccess }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.phone.trim() || formData.phone.trim().length < 7) {
      nextErrors.phone = 'Please enter a valid contact number.';
    }
    if (!formData.message.trim()) {
      nextErrors.message = 'Tell us briefly about your brand or project.';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitted(true);
    if (onSuccess) onSuccess(formData);
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setErrors({});
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-[#181715]/15 bg-[#FCFBF8] p-8 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#C44D34]/12 text-[#C44D34]">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="font-serif text-3xl font-medium text-[#181715]">
          Thank you, {formData.name.split(' ')[0]}.
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#635E56]">
          Your project brief for <span className="font-medium text-[#181715]">{formData.service}</span> has been recorded. Our New Delhi studio team will reach out to{' '}
          <span className="font-medium text-[#181715]">{formData.email}</span> within 1–2 business days.
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#181715]/20 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#181715] transition hover:border-[#181715] hover:bg-[#181715] hover:text-[#FCFBF8]"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className={`grid gap-4 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-2'}`}>
        <div>
          <label htmlFor="name" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#635E56]">
            Full Name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            placeholder="Aarav Mehta"
            className="w-full rounded-xl border border-[#181715]/15 bg-[#FCFBF8] px-4 py-3 text-sm text-[#181715] placeholder:text-[#635E56]/50 focus:border-[#C44D34] focus:outline-none"
          />
          {errors.name && <p className="mt-1 text-xs text-[#C44D34]">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="email" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#635E56]">
            Work Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="aarav@brand.in"
            className="w-full rounded-xl border border-[#181715]/15 bg-[#FCFBF8] px-4 py-3 text-sm text-[#181715] placeholder:text-[#635E56]/50 focus:border-[#C44D34] focus:outline-none"
          />
          {errors.email && <p className="mt-1 text-xs text-[#C44D34]">{errors.email}</p>}
        </div>
      </div>

      <div className={`grid gap-4 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-2'}`}>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#635E56]">
            Contact Number *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+91 98189 92828"
            className="w-full rounded-xl border border-[#181715]/15 bg-[#FCFBF8] px-4 py-3 text-sm text-[#181715] placeholder:text-[#635E56]/50 focus:border-[#C44D34] focus:outline-none"
          />
          {errors.phone && <p className="mt-1 text-xs text-[#C44D34]">{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor="designation" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#635E56]">
            Designation / Brand
          </label>
          <input
            id="designation"
            name="designation"
            type="text"
            value={formData.designation}
            onChange={handleChange}
            placeholder="Founder, Studio Label"
            className="w-full rounded-xl border border-[#181715]/15 bg-[#FCFBF8] px-4 py-3 text-sm text-[#181715] placeholder:text-[#635E56]/50 focus:border-[#C44D34] focus:outline-none"
          />
        </div>
      </div>

      <div className={`grid gap-4 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-2'}`}>
        <div>
          <label htmlFor="service" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#635E56]">
            Primary Discipline
          </label>
          <select
            id="service"
            name="service"
            value={formData.service}
            onChange={handleChange}
            className="w-full rounded-xl border border-[#181715]/15 bg-[#FCFBF8] px-4 py-3 text-sm text-[#181715] focus:border-[#C44D34] focus:outline-none"
          >
            <option value="Brand Strategy & Consultancy">Brand Strategy & Consultancy</option>
            <option value="Public Relations (PR)">Public Relations (PR)</option>
            <option value="Social Media Management">Social Media Management</option>
            <option value="Digital Creation & Production">Digital Creation & Production</option>
            <option value="Full-Service Retainer">Full-Service Retainer</option>
          </select>
        </div>

        <div>
          <label htmlFor="budget" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#635E56]">
            Intended Project Budget
          </label>
          <select
            id="budget"
            name="budget"
            value={formData.budget}
            onChange={handleChange}
            className="w-full rounded-xl border border-[#181715]/15 bg-[#FCFBF8] px-4 py-3 text-sm text-[#181715] focus:border-[#C44D34] focus:outline-none"
          >
            <option value="Under ₹1L">Under ₹1L</option>
            <option value="₹1L – ₹3L / month">₹1L – ₹3L / month</option>
            <option value="₹3L – ₹6L / campaign">₹3L – ₹6L / campaign</option>
            <option value="₹6L+ / bespoke retainer">₹6L+ / bespoke retainer</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#635E56]">
          Project Description *
        </label>
        <textarea
          id="message"
          name="message"
          rows={compact ? 3 : 4}
          value={formData.message}
          onChange={handleChange}
          placeholder="Share your brand story, launch timeline, and what you'd like to build together..."
          className="w-full resize-none rounded-xl border border-[#181715]/15 bg-[#FCFBF8] px-4 py-3 text-sm text-[#181715] placeholder:text-[#635E56]/50 focus:border-[#C44D34] focus:outline-none"
        />
        {errors.message && <p className="mt-1 text-xs text-[#C44D34]">{errors.message}</p>}
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#181715] px-7 py-3.5 text-sm font-semibold text-[#FCFBF8] transition hover:bg-[#C44D34] sm:w-auto"
      >
        Submit Project Brief
        <ArrowUpRight className="h-4 w-4" />
      </button>
    </form>
  );
}
