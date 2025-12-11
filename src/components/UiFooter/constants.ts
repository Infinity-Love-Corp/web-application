
export interface SocialMedia {
  id: string;
  icon: string;
  alt: string;
  linkHref: string;
  ariaLabel: string;
}

export const socialLinks: SocialMedia[] = [
  {
    id: 'Instagram-link',
    icon: '/icons/instagram.svg',
    alt: 'Instagram',
    linkHref: 'https://www.instagram.com/your-account',
    ariaLabel: 'Link to Instagram',
  },
  {
    id: 'GitHub-link',
    icon: '/icons/github.svg',
    alt: 'GitHub',
    linkHref: 'https://github.com/your-org',
    ariaLabel: 'Link to GitHub',
  },
  {
    id: 'Facebook-link',
    icon: '/icons/facebook.svg',
    alt: 'Facebook',
    linkHref: 'https://www.facebook.com/your-page',
    ariaLabel: 'Link to Facebook',
  },
  {
    id: 'Linkedin-link',
    icon: '/icons/linkedin.svg',
    alt: 'LinkedIn',
    linkHref: 'https://www.linkedin.com/company/your-company',
    ariaLabel: 'Link to LinkedIn',
  },
];
