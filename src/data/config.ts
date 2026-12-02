// Site-wide settings. Launch blockers are marked LAUNCH.

export const SITE_URL = 'https://junglecode.jp';
// LAUNCH: hello@junglecode.jp does not exist. Until a real public address is chosen, no email address is
// shown anywhere and visitors use the contact form (Formspree delivers it to the addresses set up there).
// Put the address here as a string to show it on the contact section, footer, privacy page and form error.
export const EMAIL: string | null = null;
export const FORM_ENDPOINT = 'https://formspree.io/f/moveqnkd';

// LAUNCH: paste the real scheduling link (Cal.com, Calendly or cal.diy). Until then the
// booking link opens an email with a prepared subject, so nothing on the page is a dead end.
export const BOOKING_URL: string | null = null;

export const bookingHref = (subject: string) =>
  BOOKING_URL ?? (EMAIL ? `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}` : '#contact');

export const PEOPLE = {
  jet: { name: 'Jet Villegas', city: 'Tokyo', tz: 'Asia/Tokyo', linkedin: 'https://www.linkedin.com/in/jetvillegas/' },
  aditya: { name: 'Aditya Pandya', city: 'New York', tz: 'America/New_York', linkedin: 'https://www.linkedin.com/in/adityapandya/' },
} as const;

export { NOTES_ENABLED, BOOKING_ENABLED } from './features';

// Draft notes are shown in development and in preview builds (SHOW_DRAFTS=1), never in production.
export const SHOW_DRAFTS = import.meta.env.DEV || import.meta.env.SHOW_DRAFTS === '1' || process.env.SHOW_DRAFTS === '1';
