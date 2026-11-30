import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, Clock, MapPin, Phone, Sparkles } from 'lucide-react';
import { CASE_STUDIES, CLIENT_ROSTER, SERVICES, STUDIO_INFO } from '../data/cultreBoatData';
import ContactForm from '../components/ContactForm';

export default function HomePage({ onSelectStudy, onOpenInquiry }) {
  const [activeServiceIndex, setActiveServiceIndex] = useState(0);
  const activeService = SERVICES[activeServiceIndex];
  const featuredStudies = CASE_STUDIES.slice(0, 3);
  const marqueeClients = [...CLIENT_ROSTER.slice(0, 12), ...CLIENT_ROSTER.slice(0, 12)];

  return (
    <main>
      {/* 1. Editorial Hero */}
      <section className="relative overflow-hidden border-b border-[#181715]/10 bg-[#F7F4EF]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:py-24">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#181715]/15 bg-[#FCFBF8] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#635E56]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C44D34]" />
              Creative Studio · New Delhi
            </div>

            <h1 className="mt-6 font-serif text-5xl font-medium leading-[1.03] tracking-tight text-[#181715] sm:text-6xl lg:text-[4.5rem]">
              We craft brand narratives that{' '}
              <span className="italic font-normal text-[#C44D34]">move culture.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#635E56] sm:text-lg">
              Cultre Boat is a New Delhi creative studio uniting brand strategy, public relations, social media management, and digital creation for fashion, lifestyle, beauty, and hospitality brands.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/work"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#181715] px-7 py-3.5 text-sm font-semibold text-[#FCFBF8] transition hover:bg-[#C44D34]"
              >
                Explore Selected Work
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={onOpenInquiry}
                className="inline-flex items-center gap-2 rounded-full border border-[#181715]/20 bg-[#FCFBF8] px-7 py-3.5 text-sm font-semibold text-[#181715] transition hover:border-[#181715]"
              >
                Start a Project
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-12 grid max-w-lg grid-cols-3 gap-3 border-t border-[#181715]/12 pt-7 sm:gap-6">
              <div>
                <p className="font-serif text-3xl font-medium text-[#181715] sm:text-4xl">4</p>
                <p className="mt-1 text-xs leading-snug text-[#635E56]">Core creative &amp; PR disciplines</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-medium text-[#181715] sm:text-4xl">29+</p>
                <p className="mt-1 text-xs leading-snug text-[#635E56]">Featured lifestyle &amp; luxury clients</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-medium text-[#181715] sm:text-4xl">Delhi</p>
                <p className="mt-1 text-xs leading-snug text-[#635E56]">Green Park Main studio</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative">
              <div className="aspect-[4/5] overflow-hidden rounded-[2rem] border border-[#181715]/10 bg-[#EFEAE1] shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1000&q=85"
                  alt="Editorial fashion campaign styling by Cultre Boat"
                  className="h-full w-full object-cover transition duration-700 hover:scale-[1.03]"
                />
              </div>

              <div className="mt-4 rounded-2xl border border-[#181715]/12 bg-[#FCFBF8] p-4 shadow-sm sm:absolute sm:-bottom-6 sm:-left-6 sm:mt-0 sm:max-w-xs sm:p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C44D34]">
                  Multidisciplinary Collective
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#181715]">
                  Marketers, copywriters, thinkers, social media enthusiasts &amp; visual designers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Client Marquee Strip */}
      <section aria-label="Selected client roster" className="overflow-hidden border-b border-[#181715]/10 bg-[#EFEAE1] py-5">
        <div className="animate-marquee items-center gap-10">
          {marqueeClients.map((client, idx) => (
            <div key={`${client.name}-${idx}`} className="flex items-center gap-10 whitespace-nowrap">
              <span className="font-serif text-xl font-medium tracking-wide text-[#181715]/80 sm:text-2xl">
                {client.name}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#C44D34]/60" />
            </div>
          ))}
        </div>
      </section>

      {/* 3. About / Studio Philosophy */}
      <section id="about" className="scroll-mt-20 border-b border-[#181715]/10 bg-[#FCFBF8] py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="lg:col-span-5">
            <div className="aspect-[5/6] overflow-hidden rounded-[2rem] border border-[#181715]/10 bg-[#EFEAE1]">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80"
                alt="Creative strategy and editorial collaboration at Cultre Boat"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C44D34]">
              About Cultre Boat
            </span>
            <h2 className="mt-3 font-serif text-4xl font-medium leading-tight text-[#181715] sm:text-5xl">
              Built at the intersection of modern storytelling and data-driven marketing.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#635E56]">
              We are a closely-knit New Delhi creative studio that partners directly with founders, designers, and lifestyle labels to turn brand ambition into cultural presence. Rather than treating PR, social media, and design as separate silos, we weave them into one unmistakable narrative.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#635E56]">
              From heritage couture houses and multi-designer fashion destinations to artisanal coffee roasters and modern beauty labels, our work is anchored in close client collaboration and thoughtful execution.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#181715]/10 bg-[#F7F4EF] p-5">
                <p className="font-serif text-xl font-medium text-[#181715]">Close Partnerships</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#635E56]">
                  Dedicated strategists and creators embedded with your brand team from concept to launch.
                </p>
              </div>
              <div className="rounded-2xl border border-[#181715]/10 bg-[#F7F4EF] p-5">
                <p className="font-serif text-xl font-medium text-[#181715]">Sector Fluency</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#635E56]">
                  Deep experience across fashion, couture, beauty, eyewear, hospitality, and lifestyle retail.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Interactive Core Capabilities */}
      <section id="services" className="scroll-mt-20 border-b border-[#181715]/10 bg-[#F7F4EF] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C44D34]">
                Capabilities
              </span>
              <h2 className="mt-2 font-serif text-4xl font-medium text-[#181715] sm:text-5xl">
                Four disciplines, one cohesive voice.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#635E56]">
              Select a discipline to explore our deliverables and how we structure campaigns for growth and retention.
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left Selector List */}
            <div className="space-y-3 lg:col-span-6">
              {SERVICES.map((service, index) => {
                const isSelected = index === activeServiceIndex;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => setActiveServiceIndex(index)}
                    className={`w-full rounded-2xl border p-6 text-left transition ${
                      isSelected
                        ? 'border-[#181715] bg-[#181715] text-[#FCFBF8] shadow-lg'
                        : 'border-[#181715]/12 bg-[#FCFBF8] text-[#181715] hover:border-[#181715]/35'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-baseline gap-4">
                        <span
                          className={`text-xs font-semibold tracking-widest ${
                            isSelected ? 'text-[#C44D34]' : 'text-[#635E56]'
                          }`}
                        >
                          {service.number}
                        </span>
                        <h3 className="font-serif text-2xl font-medium sm:text-3xl">
                          {service.title}
                        </h3>
                      </div>
                      <ArrowRight
                        className={`h-5 w-5 shrink-0 transition-transform ${
                          isSelected ? 'translate-x-1 text-[#C44D34]' : 'text-[#635E56]'
                        }`}
                      />
                    </div>
                    <p
                      className={`mt-3 text-sm leading-relaxed ${
                        isSelected ? 'text-[#F7F4EF]/80' : 'text-[#635E56]'
                      }`}
                    >
                      {service.summary}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Right Active Service Detail Card */}
            <div className="lg:sticky lg:top-28 lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[#181715]/12 bg-[#FCFBF8] shadow-sm">
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#EFEAE1]">
                  <img
                    src={activeService.image}
                    alt={activeService.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-6 sm:p-8">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C44D34]">
                      Discipline {activeService.number}
                    </span>
                    <span className="text-xs text-[#635E56]">{activeService.shortTitle}</span>
                  </div>

                  <h3 className="mt-2 font-serif text-3xl font-medium text-[#181715]">
                    {activeService.title}
                  </h3>

                  <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                    {activeService.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#181715]/85">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C44D34]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-col justify-between gap-4 border-t border-[#181715]/10 pt-5 sm:flex-row sm:items-center">
                    <p className="text-xs text-[#635E56]">
                      <span className="font-semibold text-[#181715]">Best for: </span>
                      {activeService.idealFor}
                    </p>
                    <button
                      type="button"
                      onClick={onOpenInquiry}
                      className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#C44D34] transition hover:text-[#181715]"
                    >
                      Inquire Now
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Featured Work Preview */}
      <section className="border-b border-[#181715]/10 bg-[#FCFBF8] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C44D34]">
                Selected Work
              </span>
              <h2 className="mt-2 font-serif text-4xl font-medium text-[#181715] sm:text-5xl">
                Stories shaped with our clients.
              </h2>
            </div>
            <Link
              to="/work"
              className="inline-flex items-center gap-2 rounded-full border border-[#181715]/20 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#181715] transition hover:border-[#181715] hover:bg-[#181715] hover:text-[#FCFBF8]"
            >
              View All Work &amp; Client Roster
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featuredStudies.map((study) => (
              <article
                key={study.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#181715]/10 bg-[#F7F4EF] transition hover:-translate-y-1 hover:shadow-lg"
              >
                <button
                  type="button"
                  onClick={() => onSelectStudy(study)}
                  className="aspect-[4/3] w-full overflow-hidden bg-[#EFEAE1] text-left"
                >
                  <img
                    src={study.image}
                    alt={study.client}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </button>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C44D34]">
                    <span>{study.category}</span>
                    <span className="text-[#635E56]">{study.year}</span>
                  </div>
                  <h3 className="mt-3 font-serif text-2xl font-medium text-[#181715]">
                    {study.client}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#635E56]">
                    {study.excerpt}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectStudy(study)}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#181715] transition group-hover:text-[#C44D34]"
                  >
                    Read Case Study
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Editorial Contrast Band — Methodology */}
      <section className="bg-[#141311] py-16 text-[#F7F4EF] sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#B38B59]">
              <Sparkles className="h-3.5 w-3.5" />
              Our Approach
            </span>
            <h2 className="mt-3 font-serif text-4xl font-medium leading-tight sm:text-5xl">
              Designed for cultural resonance, not fleeting noise.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-[#F7F4EF]/12 bg-[#1D1B18] p-7">
              <span className="font-serif text-3xl italic text-[#C44D34]">01</span>
              <h3 className="mt-4 font-serif text-2xl font-medium">Narrative First</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#F7F4EF]/70">
                Every campaign begins with a sharp editorial point of view—defining why your brand matters before choosing the channel.
              </p>
            </div>
            <div className="rounded-3xl border border-[#F7F4EF]/12 bg-[#1D1B18] p-7">
              <span className="font-serif text-3xl italic text-[#C44D34]">02</span>
              <h3 className="mt-4 font-serif text-2xl font-medium">Culture-Led PR</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#F7F4EF]/70">
                Thoughtful press relationships, celebrity placements, and stylist collaborations that build lasting credibility.
              </p>
            </div>
            <div className="rounded-3xl border border-[#F7F4EF]/12 bg-[#1D1B18] p-7">
              <span className="font-serif text-3xl italic text-[#C44D34]">03</span>
              <h3 className="mt-4 font-serif text-2xl font-medium">Cohesive Digital Craft</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#F7F4EF]/70">
                Visual design, copywriting, and social calendars working in lockstep to turn discovery into brand retention.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Contact & Project Brief Section */}
      <section id="contact" className="scroll-mt-20 bg-[#F7F4EF] py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C44D34]">
              New Business &amp; Inquiries
            </span>
            <h2 className="mt-3 font-serif text-4xl font-medium leading-tight text-[#181715] sm:text-5xl">
              Ready to chart your brand’s next chapter?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#635E56]">
              Share your project goals, timeline, and budget. Our Green Park studio team reviews every brief personally.
            </p>

            <div className="mt-8 space-y-5 rounded-3xl border border-[#181715]/12 bg-[#FCFBF8] p-6">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C44D34]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#635E56]">
                    Studio Address
                  </p>
                  <p className="mt-1 text-sm text-[#181715]">{STUDIO_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#C44D34]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#635E56]">
                    Direct Line
                  </p>
                  <a
                    href={STUDIO_INFO.phoneHref}
                    className="mt-1 block text-sm font-medium text-[#181715] transition hover:text-[#C44D34]"
                  >
                    {STUDIO_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#C44D34]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#635E56]">
                    Studio Hours
                  </p>
                  <p className="mt-1 text-sm text-[#181715]">{STUDIO_INFO.hours}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-[#181715]/12 bg-[#EFEAE1]/70 p-6 sm:p-10 lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
