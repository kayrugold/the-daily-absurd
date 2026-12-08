import { CheckCircle2, Mail, Send } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { IssueConfig } from '../data/sketches';
import { ShareButton } from './ShareButton';

const BUTTONDOWN_USERNAME = (import.meta.env.VITE_BUTTONDOWN_USERNAME as string | undefined)?.trim() || 'kayrugold';

export function NewsletterSubscribe({ issue }: { issue: IssueConfig }) {
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !consent) return;

    if (!BUTTONDOWN_USERNAME) {
      // Fallback: open a pre-filled subscribe email until Buttondown username is configured
      const subject = encodeURIComponent('Subscribe to The Daily Absurd Morning Edition');
      const body = encodeURIComponent(
        `Please add ${email.trim()} to The Daily Absurd daily morning delivery list.\n\nConsent confirmed: Yes, send me daily satire issues (unsubscribe anytime).`,
      );
      window.location.href = `mailto:andys.dev.studio@gmail.com?subject=${subject}&body=${body}`;
      setStatus('success');
      setMessage('Opened your email app to confirm delivery! Once automatic delivery is linked, sign-ups confirm in one click.');
      return;
    }

    setStatus('submitting');
    setMessage('');

    try {
      const formData = new FormData();
      formData.append('email', email.trim());
      formData.append('embed', '1');
      const res = await fetch(`https://buttondown.com/api/emails/embed-subscribe/${encodeURIComponent(BUTTONDOWN_USERNAME)}`, {
        method: 'POST',
        body: formData,
        mode: 'no-cors',
      });
      // In no-cors mode res.type is 'opaque'; treat completion as submitted
      if (res.ok || res.type === 'opaque') {
        setStatus('success');
        setMessage('You’re on the morning press list! Check your inbox for a quick confirmation link.');
        setEmail('');
        setConsent(false);
      } else {
        throw new Error('Could not complete subscription.');
      }
    } catch {
      setStatus('error');
      setMessage('Our carrier pigeon tripped. Please try again in a moment.');
    }
  };

  return (
    <section
      id="subscribe"
      aria-labelledby="subscribe-heading"
      className="mt-12 bg-[#fff1d6] border-[4px] border-[#251a20] shadow-[7px_8px_0_#24131c] overflow-hidden"
    >
      <div className="bg-[#251a20] text-[#fff8e6] px-5 py-3 border-b-[3px] border-[#251a20] flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 font-sans text-[11px] font-black uppercase tracking-[0.16em] text-[#ffe15f]">
          <Mail className="w-3.5 h-3.5" aria-hidden="true" />
          Morning Porch Delivery · Free Daily Edition
        </span>
        <ShareButton
          sketchId={issue.coverSketchId}
          mode="theater"
          variant="dark-bar"
          label="Share Today's Issue"
        />
      </div>

      <div className="p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] gap-6 items-center">
        <div>
          <h2
            id="subscribe-heading"
            className="font-serif text-[26px] sm:text-[32px] font-black leading-[1.04] tracking-[-0.03em] text-[#251a20]"
          >
            Get The Daily Absurd in Your Inbox at 5:00 AM
          </h2>
          <p className="font-sans text-sm text-[#493d37] leading-relaxed mt-2">
            Fresh political allegory, clean puns, clickable living comics, and absurd horoscopes —
            delivered hot off the digital press every morning. Zero real names, zero spam,
            unsubscribe in one click.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="flex flex-col sm:flex-row gap-2">
            <label htmlFor="daily-absurd-email" className="sr-only">
              Email address
            </label>
            <input
              id="daily-absurd-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="flex-1 bg-white border-[3px] border-[#251a20] px-3.5 py-2.5 font-sans text-sm text-[#251a20] placeholder:text-[#7c6a5e] focus:outline-2 focus:outline-[#253c5b]"
            />
            <button
              type="submit"
              disabled={!consent || status === 'submitting'}
              className="inline-flex items-center justify-center gap-2 bg-[#bf302e] hover:bg-[#992422] disabled:opacity-50 disabled:cursor-not-allowed text-[#fff8e6] border-[3px] border-[#251a20] px-5 py-2.5 font-sans text-xs font-black uppercase tracking-[0.08em] shadow-[3px_3px_0_#24131c] transition-colors whitespace-nowrap shrink-0"
            >
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
              {status === 'submitting' ? 'Sending...' : 'Subscribe Free'}
            </button>
          </div>

          <label className="flex items-start gap-2.5 cursor-pointer select-none">
            <input
              type="checkbox"
              required
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5 w-4 h-4 accent-[#bf302e] border-2 border-[#251a20] shrink-0"
            />
            <span className="font-sans text-xs text-[#493d37] leading-snug">
              Yes, send me <strong>The Daily Absurd</strong> every morning by email. I can unsubscribe anytime with one click.
            </span>
          </label>

          {message && (
            <p
              role="status"
              className={`flex items-center gap-1.5 font-sans text-xs font-bold ${
                status === 'error' ? 'text-[#bf302e]' : 'text-[#253c5b]'
              }`}
            >
              {status === 'success' && <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />}
              {message}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
