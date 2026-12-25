/** Who I am: name, photo, socials, email and the Home headline. */

import { Briefcase, SealCheck, Clock, type Icon } from '@/components/slab'

export type SocialLink = {
  label: string
  href: string
  iconPath: string
}

/** A proof fact on the phone's Home: a glyph, a short value, a caption. */
export type Stat = { value: string; label: string; Icon: Icon }

export type Profile = {
  name: string
  /** First name, used in "Hi, I'm ___." on About. */
  firstName: string
  handle: string
  /** Short role line under the handle on phones. */
  role: string
  /** Square image. An SVG, WebP or PNG with a transparent background looks best. */
  avatarSrc: string
  /** Tooltip / screen-reader label on the verified tick next to your name. */
  verifiedLabel: string
  email: string
  location: string
  /** Three short proof facts shown on phones under the Home lede. */
  stats: Stat[]
  displayName: { line1: string; line2: string }
  hero: {
    body: string
    portraitSrc: string
    portraitAlt: string
  }
  socials: SocialLink[]
}

export const profile: Profile = {
  name: 'Mirexelle Vincent Piol',
  firstName: 'Xel',
  handle: '@MIREXELLE',
  role: 'Data Analytics · Data Science · Full Stack',
  avatarSrc: '/avatar.png',
  verifiedLabel: 'Information Technology student',
  email: 'm.mirexellevincentc.piol@gmail.com',
  location: 'Philippines (GMT+8)',
  stats: [
    { value: 'Python', label: 'Main language', Icon: Briefcase },
    { value: 'SQL', label: 'Data work', Icon: SealCheck },
    { value: 'GMT+8', label: 'Philippines', Icon: Clock },
  ],
  // The intro types this line, then flies it into the Home headline.
  // Keep it short: two halves, 5-8 words total.
  displayName: { line1: 'Turning raw data', line2: 'into working tools.' },
  hero: {
    body: 'IT student working part-time across data analytics, data science and full-stack development.',
    portraitSrc: '/avatar.png',
    portraitAlt: 'Portrait of Mirexelle Vincent Piol',
  },
  socials: [
    { label: 'GitHub profile', href: 'https://github.com/MIREXELLE', iconPath: '/icons/ai/github.svg' },
    { label: 'LinkedIn profile', href: 'https://www.linkedin.com/in/mirexelle-vincent-piol-377b6a34b/', iconPath: '/icons/linkedin.svg' },
    { label: 'Facebook profile', href: 'https://www.facebook.com/vincent.piol.75', iconPath: '/icons/facebook.svg' },
  ],
}
