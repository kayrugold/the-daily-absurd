import { CheckCircle2, ChevronLeft, ChevronRight, Feather, Send, Stamp } from 'lucide-react';
import { useState } from 'react';
import { ADVICE_LETTERS, AdviceLetter, INSTANT_DECREES } from '../data/adviceColumn';
import { playComicSfx } from '../utils/comicSfx';

export function AdviceColumn({ letters = ADVICE_LETTERS }: { letters?: AdviceLetter[] }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPetitionOpen, setIsPetitionOpen] = useState(false);
  const [userQuestion, setUserQuestion] = useState('');
  const [submittedDecree, setSubmittedDecree] = useState<string | null>(null);

  const activeLetter: AdviceLetter = letters[activeIdx] ?? letters[0];

  const handleNext = () => {
    playComicSfx('ding');
    setActiveIdx((prev) => (prev + 1) % letters.length);
  };

  const handlePrev = () => {
    playComicSfx('ding');
    setActiveIdx((prev) => (prev - 1 + letters.length) % letters.length);
  };

  const handlePetitionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userQuestion.trim()) return;
    playComicSfx('clunk');
    const randomDecree = INSTANT_DECREES[Math.floor(Math.random() * INSTANT_DECREES.length)];
    setSubmittedDecree(randomDecree);
  };

  const handlePresetClick = (preset: string) => {
    setUserQuestion(preset);
  };

  return (
    <section
      id="advice"
      aria-labelledby="advice-heading"
      className="mt-14 mb-8 bg-[#fff1d6] border-[5px] border-[#251a20] shadow-[8px_9px_0_#24131c] p-4 sm:p-7 relative overflow-hidden"
    >
      {/* Background vintage newspaper watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -bottom-10 text-[#251a20]/[0.03] select-none font-serif text-[180px] font-black leading-none"
      >
        ADVICE
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-3 border-b-4 border-[#251a20] pb-4 mb-6">
        <div>
          <div className="font-sans text-[11px] font-black uppercase tracking-[0.18em] text-[#bf302e]">
            Bureau of Unhelpful Counsel · Editorial Mailbag
          </div>
          <h2
            id="advice-heading"
            className="font-serif text-[clamp(26px,4vw,42px)] font-black text-[#251a20] tracking-tight leading-none mt-1"
          >
            Letters to the Ministry
          </h2>
          <p className="font-sans text-xs sm:text-sm text-[#5c4a40] font-medium mt-1.5 max-w-2xl">
            Distressed citizens consult <strong>Minister Grim</strong> and <strong>Director Beam</strong> regarding modern absurdities. Zero practical solutions guaranteed.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-stretch sm:self-auto justify-between sm:justify-end min-w-0">
          <div className="font-sans text-[11px] font-bold text-[#493d37] pr-1">
            Dispatch {activeIdx + 1} of {letters.length}
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous advice letter"
              className="p-1.5 bg-[#f6ba36] hover:bg-[#ffe15f] border-2 border-[#251a20] text-[#251a20] shadow-[2px_2px_0_#24131c] transition-transform active:translate-y-0.5"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next advice letter"
              className="p-1.5 bg-[#f6ba36] hover:bg-[#ffe15f] border-2 border-[#251a20] text-[#251a20] shadow-[2px_2px_0_#24131c] transition-transform active:translate-y-0.5"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <button
            type="button"
            onClick={() => {
              playComicSfx('ding');
              setIsPetitionOpen(true);
              setSubmittedDecree(null);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#bf302e] text-[#fff8e6] hover:bg-[#251a20] border-2 border-[#251a20] font-sans text-xs font-black uppercase tracking-wider shadow-[2px_2px_0_#24131c] transition-colors max-w-full whitespace-normal"
          >
            <Feather className="w-3.5 h-3.5" aria-hidden="true" />
            Petition the Bureau
          </button>
        </div>
      </div>

      {/* Main Letter Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: The Citizen's Complaint */}
        <div className="lg:col-span-5 bg-[#faf4e6] border-3 border-[#251a20] p-5 shadow-[4px_4px_0_#24131c] relative">
          <div className="flex justify-between items-start gap-2 mb-3 border-b-2 border-[#251a20]/20 pb-2">
            <div>
              <div className="font-sans text-[10px] font-black uppercase tracking-widest text-[#bf302e]">
                Inquiry from Citizen
              </div>
              <h3 className="font-serif text-lg font-black text-[#251a20] mt-0.5">
                {activeLetter.sender}
              </h3>
              <span className="font-sans text-[11px] font-semibold text-[#665449]">
                {activeLetter.location}
              </span>
            </div>
            <div className="border-2 border-[#bf302e] text-[#bf302e] px-2 py-0.5 text-[9px] font-black uppercase tracking-wider -rotate-2 select-none">
              {activeLetter.stamp}
            </div>
          </div>

          <h4 className="font-serif text-base font-bold text-[#251a20] italic mb-2">
            “{activeLetter.subject}”
          </h4>

          <p className="font-serif text-sm sm:text-base leading-relaxed text-[#3a2e35]">
            {activeLetter.question}
          </p>

          <div className="mt-4 pt-3 border-t-2 border-[#251a20]/15 flex items-center justify-between text-[11px] font-sans font-bold text-[#705c50]">
            <span>Official Stamp: #ORD-{activeLetter.id.toUpperCase().slice(0, 6)}</span>
            <span className="text-[#bf302e]">Action Pending Review</span>
          </div>
        </div>

        {/* Right: The Two Ministerial Responses */}
        <div className="lg:col-span-7 space-y-4">
          {/* Minister Grim's Stern Decree */}
          <div className="bg-[#253c5b] text-[#fff8e6] border-3 border-[#251a20] p-4.5 shadow-[4px_4px_0_#24131c] relative overflow-hidden">
            <div className="flex items-center justify-between border-b border-[#fff8e6]/25 pb-2 mb-2.5">
              <div className="flex items-center gap-2">
                <span className="inline-block w-2.5 h-2.5 bg-[#f6ba36] rounded-full" />
                <span className="font-sans text-xs font-black uppercase tracking-[0.14em] text-[#ffe15f]">
                  Minister Grim’s Official Decree
                </span>
              </div>
              <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-[#b8d4e3]">
                Strict Adherence Required
              </span>
            </div>
            <p className="font-serif text-sm sm:text-[15px] leading-relaxed text-[#f4ebd9]">
              “{activeLetter.grimDecree}”
            </p>
            <div className="mt-3 text-right font-sans text-[10px] font-black uppercase tracking-wider text-[#ffe15f]/80">
              — Minister Grim, Department of Unnecessary Restraint
            </div>
          </div>

          {/* Director Beam's Scheming Counsel */}
          <div className="bg-[#fffdf7] text-[#251a20] border-3 border-[#251a20] p-4.5 shadow-[4px_4px_0_#24131c] relative overflow-hidden">
            <div className="flex items-center justify-between border-b-2 border-[#251a20]/15 pb-2 mb-2.5">
              <div className="flex items-center gap-2">
                <span className="inline-block w-2.5 h-2.5 bg-[#bf302e] rounded-full" />
                <span className="font-sans text-xs font-black uppercase tracking-[0.14em] text-[#bf302e]">
                  Director Beam’s Irresponsible Advice
                </span>
              </div>
              <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-[#705c50]">
                Loophole Exploitation
              </span>
            </div>
            <p className="font-serif text-sm sm:text-[15px] leading-relaxed text-[#251a20]">
              “{activeLetter.beamCounsel}”
            </p>
            <div className="mt-3 text-right font-sans text-[10px] font-black uppercase tracking-wider text-[#bf302e]">
              — Director Beam, Bureau of Enthusiastic Chaos
            </div>
          </div>
        </div>
      </div>

      {/* Interactive "Petition the Ministry" Dialog */}
      {isPetitionOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="petition-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#251a20]/75 backdrop-blur-xs"
        >
          <div className="bg-[#fff8e6] border-[5px] border-[#251a20] shadow-[10px_10px_0_#24131c] w-full max-w-lg p-5 sm:p-7 relative max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setIsPetitionOpen(false)}
              className="absolute top-3 right-3 text-[#251a20] hover:text-[#bf302e] text-lg font-black p-1 leading-none"
              aria-label="Close petition modal"
            >
              ✕
            </button>

            <div className="font-sans text-[10px] font-black uppercase tracking-[0.2em] text-[#bf302e] mb-1">
              Federal Form 1040-ABSURD
            </div>
            <h3
              id="petition-modal-title"
              className="font-serif text-2xl font-black text-[#251a20] mb-2 leading-tight"
            >
              Petition the Ministry of Important Buttons
            </h3>
            <p className="font-sans text-xs text-[#5c4a40] mb-4">
              State your modern grievance. An official decree will be issued immediately under Ministerial Statute 9.
            </p>

            {submittedDecree ? (
              <div className="bg-[#fff1d6] border-3 border-[#251a20] p-4 text-center my-4 animate-fadeIn">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-[#bf302e] text-white rounded-full mb-3 shadow-[2px_2px_0_#24131c]">
                  <Stamp className="w-6 h-6" />
                </div>
                <div className="font-sans text-[11px] font-black uppercase tracking-widest text-[#bf302e] mb-1">
                  OFFICIAL MINISTERIAL DECREE
                </div>
                <p className="font-serif text-lg font-bold text-[#251a20] leading-snug px-2 mb-4">
                  “{submittedDecree}”
                </p>
                <div className="flex items-center justify-center gap-2 text-xs font-sans font-bold text-[#5c4a40]">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                  Grievance recorded and swiftly discarded into the archives.
                </div>
                <button
                  type="button"
                  onClick={() => {
                    playComicSfx('ding');
                    setUserQuestion('');
                    setSubmittedDecree(null);
                  }}
                  className="mt-5 px-4 py-2 bg-[#251a20] text-[#fff8e6] hover:bg-[#bf302e] font-sans text-xs font-black uppercase tracking-wider transition-colors"
                >
                  File Another Grievance
                </button>
              </div>
            ) : (
              <form onSubmit={handlePetitionSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="petition-input"
                    className="block font-sans text-xs font-bold uppercase tracking-wider text-[#251a20] mb-1.5"
                  >
                    Describe Your Predicament:
                  </label>
                  <textarea
                    id="petition-input"
                    rows={3}
                    required
                    value={userQuestion}
                    onChange={(e) => setUserQuestion(e.target.value)}
                    placeholder="e.g. My airline gave me an expired pretzel or my video call muted my microphone when I was right..."
                    className="w-full bg-[#faf4e6] border-2 border-[#251a20] p-2.5 font-serif text-sm text-[#251a20] focus:outline-none focus:ring-2 focus:ring-[#bf302e]"
                  />
                </div>

                <div>
                  <span className="block font-sans text-[10px] font-black uppercase tracking-wider text-[#705c50] mb-1.5">
                    Or select a common administrative tragedy:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      'My self-checkout accused me of theft over a lime.',
                      'My meeting scheduled another meeting to prepare for the meeting.',
                      'A password requires an uppercase exclamation mark and a hieroglyph.',
                    ].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => handlePresetClick(preset)}
                        className="text-[11px] font-sans text-left bg-[#fffdf7] hover:bg-[#f6ba36] border border-[#251a20] px-2 py-1 text-[#251a20] transition-colors"
                      >
                        {preset}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsPetitionOpen(false)}
                    className="px-3.5 py-2 border-2 border-[#251a20] font-sans text-xs font-bold uppercase tracking-wider hover:bg-[#ebd5b3]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#bf302e] text-[#fff8e6] hover:bg-[#251a20] border-2 border-[#251a20] font-sans text-xs font-black uppercase tracking-wider shadow-[2px_2px_0_#24131c] transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Dispatch to Ministry
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
