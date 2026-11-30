import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Search, X } from 'lucide-react';
import { CASE_STUDIES, CLIENT_CATEGORIES, CLIENT_ROSTER } from '../data/cultreBoatData';

export default function WorkPage({ onSelectStudy, onOpenInquiry }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredStudies = useMemo(() => {
    return CASE_STUDIES.filter((study) => {
      const matchesCategory =
        selectedCategory === 'All' || study.category === selectedCategory;
      const matchesQuery =
        !normalizedQuery ||
        study.client.toLowerCase().includes(normalizedQuery) ||
        study.headline.toLowerCase().includes(normalizedQuery) ||
        study.services.some((s) => s.toLowerCase().includes(normalizedQuery));
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, normalizedQuery]);

  const filteredClients = useMemo(() => {
    return CLIENT_ROSTER.filter((client) => {
      const matchesCategory =
        selectedCategory === 'All' || client.category === selectedCategory;
      const matchesQuery =
        !normalizedQuery ||
        client.name.toLowerCase().includes(normalizedQuery) ||
        client.focus.toLowerCase().includes(normalizedQuery) ||
        client.category.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, normalizedQuery]);

  const resetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
  };

  return (
    <main>
      {/* 1. Portfolio Hero */}
      <section className="border-b border-[#181715]/10 bg-[#F7F4EF] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#635E56] transition hover:text-[#181715]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Studio
          </Link>

          <div className="mt-6 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C44D34]">
                Portfolio &amp; Client Roster
              </span>
              <h1 className="mt-3 font-serif text-5xl font-medium leading-[1.04] text-[#181715] sm:text-6xl">
                Brands we’ve helped{' '}
                <span className="italic font-normal text-[#C44D34]">shape &amp; amplify.</span>
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#635E56] sm:text-lg">
                From flagship couture houses and luxury multi-designer platforms to specialty coffee roasters and modern beauty labels, explore our featured campaigns and client partnerships.
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-6 border-t border-[#181715]/12 pt-5 lg:border-t-0 lg:pt-0">
              <div>
                <p className="font-serif text-3xl font-medium text-[#181715]">{CASE_STUDIES.length}</p>
                <p className="text-xs text-[#635E56]">Featured Case Studies</p>
              </div>
              <div className="h-9 w-px bg-[#181715]/12" />
              <div>
                <p className="font-serif text-3xl font-medium text-[#181715]">{CLIENT_ROSTER.length}</p>
                <p className="text-xs text-[#635E56]">Listed Client Brands</p>
              </div>
            </div>
          </div>

          {/* Filter & Search Bar */}
          <div className="mt-10 flex flex-col gap-4 border-t border-[#181715]/10 pt-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter work by sector">
              {CLIENT_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                      active
                        ? 'bg-[#181715] text-[#FCFBF8]'
                        : 'border border-[#181715]/15 bg-[#FCFBF8] text-[#181715]/80 hover:border-[#181715]/40'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#635E56]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search brand or service..."
                aria-label="Search brands or services"
                className="w-full rounded-full border border-[#181715]/15 bg-[#FCFBF8] py-2.5 pl-10 pr-9 text-sm text-[#181715] placeholder:text-[#635E56]/60 focus:border-[#C44D34] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#635E56] hover:text-[#181715]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Case Studies */}
      <section className="border-b border-[#181715]/10 bg-[#FCFBF8] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="font-serif text-3xl font-medium text-[#181715] sm:text-4xl">
              Featured Case Studies
            </h2>
            <span className="text-xs font-medium text-[#635E56]">
              Showing {filteredStudies.length} of {CASE_STUDIES.length}
            </span>
          </div>

          {filteredStudies.length > 0 ? (
            <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredStudies.map((study) => (
                <article
                  key={study.id}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-[#181715]/10 bg-[#F7F4EF] transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <button
                    type="button"
                    onClick={() => onSelectStudy(study)}
                    className="aspect-[16/11] w-full overflow-hidden bg-[#EFEAE1] text-left"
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
                      {study.headline}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {study.services.map((service) => (
                        <span
                          key={service}
                          className="rounded-full border border-[#181715]/10 bg-[#FCFBF8] px-2.5 py-1 text-[11px] font-medium text-[#181715]/80"
                        >
                          {service}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectStudy(study)}
                      className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#181715] transition group-hover:text-[#C44D34]"
                    >
                      Inspect Campaign Brief
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-3xl border border-[#181715]/12 bg-[#F7F4EF] p-10 text-center">
              <p className="font-serif text-2xl text-[#181715]">
                No featured case studies match “{searchQuery || selectedCategory}”.
              </p>
              <p className="mt-2 text-sm text-[#635E56]">
                Try clearing your filter or check our full client roster below.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 rounded-full bg-[#181715] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#FCFBF8] transition hover:bg-[#C44D34]"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 3. Full Client Roster Index */}
      <section className="border-b border-[#181715]/10 bg-[#F7F4EF] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C44D34]">
                Client Directory
              </span>
              <h2 className="mt-2 font-serif text-3xl font-medium text-[#181715] sm:text-4xl">
                Complete Brand Roster
              </h2>
            </div>
            <p className="text-xs font-medium text-[#635E56]">
              {filteredClients.length} {filteredClients.length === 1 ? 'brand' : 'brands'} displayed
            </p>
          </div>

          {filteredClients.length > 0 ? (
            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {filteredClients.map((client) => (
                <div
                  key={client.name}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-[#181715]/10 bg-[#FCFBF8] px-5 py-4 transition hover:border-[#C44D34]/50"
                >
                  <div>
                    <h3 className="font-serif text-xl font-medium text-[#181715]">
                      {client.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#635E56]">{client.focus}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-[#EFEAE1] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#181715]/75">
                    {client.category.split(' ')[0]}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-2xl border border-[#181715]/12 bg-[#FCFBF8] p-8 text-center">
              <p className="text-sm text-[#635E56]">No brands matched your current search.</p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#C44D34] underline underline-offset-4"
              >
                Show all {CLIENT_ROSTER.length} clients
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 4. Bottom Collaboration CTA */}
      <section className="bg-[#141311] py-16 text-[#F7F4EF] sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 sm:px-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B38B59]">
              Collaborate With Us
            </span>
            <h2 className="mt-3 font-serif text-4xl font-medium leading-tight sm:text-5xl">
              Have a launch, rebrand, or PR campaign in mind?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#F7F4EF]/70 sm:text-base">
              Let’s talk strategy, storytelling, and digital craft with our New Delhi studio team.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <button
              type="button"
              onClick={onOpenInquiry}
              className="inline-flex items-center gap-2 rounded-full bg-[#C44D34] px-7 py-3.5 text-sm font-semibold text-[#FCFBF8] transition hover:bg-[#A63C25]"
            >
              Start a Project
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <Link
              to="/#contact"
              className="inline-flex items-center gap-2 rounded-full border border-[#F7F4EF]/25 px-7 py-3.5 text-sm font-semibold text-[#F7F4EF] transition hover:border-[#F7F4EF] hover:bg-[#F7F4EF] hover:text-[#141311]"
            >
              Visit Contact Section
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
