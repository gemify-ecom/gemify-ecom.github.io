import { Check } from 'lucide-react';
import { useTranslations } from '../i18n/use-locale';
import { LocalizedLink } from '../i18n/localized-link';
import { SectionHeading } from './section-heading';

/** Shopify's public list of app security requirements, so merchants can check each row themselves. */
const SHOPIFY_SECURITY_URL = 'https://shopify.dev/docs/apps/build/security';

const LINK_CLASS =
  'font-semibold text-white underline decoration-ink-line underline-offset-4 hover:decoration-white';

/**
 * Shopify's app security requirements as a checklist, each paired with what
 * Gemify apps do to meet it. Every row must stay true of every shipped app.
 */
export function HomeSecuritySection() {
  const { security } = useTranslations('home');

  return (
    <section id="security" className="py-16 md:py-24 px-6 bg-ink text-white">
      <div className="max-w-[1120px] mx-auto grid gap-10">
        <SectionHeading label={security.eyebrow} heading={security.heading} lede={security.subheading} onInk />

        <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-px overflow-hidden rounded-2xl border border-ink-line bg-ink-line">
          {security.items.map((item) => (
            <li key={item.requirement} className="flex gap-3 bg-ink px-6 pt-6 pb-7">
              <Check aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-[#8FC8FF]" strokeWidth={2.5} />
              <div className="flex flex-col gap-2">
                <h3 className="font-heading text-[1.05rem] tracking-[-0.01em] text-white">{item.requirement}</h3>
                <p className="label-mono text-[#8FC8FF]">{item.source}</p>
                <p className="text-ink-muted leading-relaxed">{item.practice}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="grid gap-3 max-w-[760px]">
          <p className="text-lg text-ink-muted leading-relaxed">{security.beyond}</p>
          <p className="flex flex-wrap gap-x-6 gap-y-2">
            <a href={SHOPIFY_SECURITY_URL} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
              {security.shopifyLink} ↗
            </a>
            <LocalizedLink to="/privacy-policy" className={LINK_CLASS}>
              {security.privacyLink}
            </LocalizedLink>
          </p>
        </div>
      </div>
    </section>
  );
}
