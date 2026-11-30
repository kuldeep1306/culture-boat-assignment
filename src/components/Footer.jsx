import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock, MapPin, Phone } from 'lucide-react';
import { STUDIO_INFO } from '../data/cultreBoatData';

export default function Footer({ onOpenInquiry }) {
  return (
    <footer className="bg-[#141311] text-[#F7F4EF]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-12 border-b border-[#F7F4EF]/12 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link to="/" className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
              cultre <span className="italic font-normal text-[#C44D34]">boat</span>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#F7F4EF]/70">
              A creative studio of marketers, copywriters, thinkers, social media enthusiasts, and visual designers crafting enduring brand narratives from New Delhi.
            </p>
            <button
              type="button"
              onClick={onOpenInquiry}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#C44D34] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#FCFBF8] transition hover:bg-[#A63C25]"
            >
              Discuss a Project
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B38B59]">
                Navigation
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#F7F4EF]/75">
                <li>
                  <Link to="/" className="transition hover:text-[#FCFBF8]">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/#about" className="transition hover:text-[#FCFBF8]">
                    About Studio
                  </Link>
                </li>
                <li>
                  <Link to="/#services" className="transition hover:text-[#FCFBF8]">
                    Capabilities
                  </Link>
                </li>
                <li>
                  <Link to="/work" className="transition hover:text-[#FCFBF8]">
                    Work & Client Roster
                  </Link>
                </li>
                <li>
                  <Link to="/#contact" className="transition hover:text-[#FCFBF8]">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B38B59]">
                Disciplines
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#F7F4EF]/75">
                <li>
                  <Link to="/#services" className="transition hover:text-[#FCFBF8]">
                    Brand Strategy
                  </Link>
                </li>
                <li>
                  <Link to="/#services" className="transition hover:text-[#FCFBF8]">
                    Public Relations
                  </Link>
                </li>
                <li>
                  <Link to="/#services" className="transition hover:text-[#FCFBF8]">
                    Social Media Management
                  </Link>
                </li>
                <li>
                  <Link to="/#services" className="transition hover:text-[#FCFBF8]">
                    Digital Creation
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B38B59]">
                New Delhi Studio
              </h3>
              <ul className="mt-4 space-y-3.5 text-sm text-[#F7F4EF]/75">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C44D34]" />
                  <span>{STUDIO_INFO.address}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#C44D34]" />
                  <a href={STUDIO_INFO.phoneHref} className="transition hover:text-[#FCFBF8]">
                    {STUDIO_INFO.phone}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-[#C44D34]" />
                  <span>{STUDIO_INFO.hours}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-[#F7F4EF]/55 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Cultre Boat. Creative Studio, New Delhi.</p>
          <div className="flex items-center gap-6">
            {STUDIO_INFO.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 transition hover:text-[#FCFBF8]"
              >
                {social.label}
                <ArrowUpRight className="h-3 w-3" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
