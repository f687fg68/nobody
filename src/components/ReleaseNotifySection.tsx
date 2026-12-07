import { useState, type FormEvent } from 'react';
import { Check } from 'lucide-react';
import { validateEmail } from '../utils/workspace';

export function ReleaseNotifySection() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateEmail(email);
    if (!result.valid) {
      setError(result.error ?? 'Enter a valid email address.');
      return;
    }
    setError(null);
    setSubmittedEmail(email.trim());
    setEmail('');
  };

  return (
    <section className="py-16 lg:py-20 bg-[#F8F7F4] border-t border-[#E6E4DE]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="rounded-2xl border border-[#E6E4DE] bg-white p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="text-2xl font-semibold tracking-tight text-[#111317]">
              Follow desktop release notes
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#4E535C] leading-relaxed">
              Receive quiet, infrequent emails when new PaperworkOS builds for macOS, Windows, and
              Linux are signed and published.
            </p>
          </div>

          <div className="w-full lg:w-auto lg:min-w-[400px]">
            {submittedEmail ? (
              <div
                role="status"
                className="flex items-center gap-3 rounded-xl border border-[#E6E4DE] bg-[#F8F7F4] px-4 py-3.5 text-sm text-[#111317]"
              >
                <Check className="w-4 h-4 text-[#2B466B] shrink-0" />
                <span>
                  Release notifications enabled for{' '}
                  <strong className="font-medium">{submittedEmail}</strong>.
                </span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-2">
                <label htmlFor="release-email" className="sr-only">
                  Email address for release notes
                </label>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    id="release-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="you@domain.com"
                    aria-invalid={error ? 'true' : 'false'}
                    aria-describedby={error ? 'release-email-error' : undefined}
                    className="flex-1 px-4 py-2.5 text-sm text-[#111317] placeholder:text-[#747A84] bg-[#F8F7F4] border border-[#E6E4DE] rounded-xl focus:outline-none focus:bg-white focus:border-[#2B466B] transition-colors"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 text-sm font-medium text-white bg-[#2B466B] hover:bg-[#213756] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2B466B]"
                  >
                    Notify me
                  </button>
                </div>
                {error && (
                  <p id="release-email-error" role="alert" className="text-xs text-[#9C3A2B]">
                    {error}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
