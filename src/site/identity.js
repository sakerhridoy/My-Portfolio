const SAKER_DEFAULTS = {
  heroTitle: 'Saker Ahmed Hridoy',
  heroSubtitle: 'Full-Stack Web Developer',
  siteName: 'SakerHridoy',
  tabTitle: 'SakerHridoy - webDeveloper',
};

const SAKER = {
  ...SAKER_DEFAULTS,
  roleLabel: 'Frontend Developer',
  aboutBody:
    'crafting modern, clean & visually immersive digital experiences. I love animation-rich interfaces, smooth UX, and premium dark UI.',
  aboutExtra:
    'My goal is to master full-stack development, AI-integrated web apps, and build real-world scalable solutions. I always push my limits to produce visually stunning and functional products.',
  githubUser: 'sakerhridoy',
  useBundledContent: true,
  stats: [
    { count: '1+', title: 'Years Experience' },
    { count: '20+', title: 'Projects' },
    { count: '2+', title: 'Clients' },
  ],
  socials: {
    facebook: 'https://www.facebook.com/sakerhridoy/',
    github: 'https://github.com/sakerhridoy',
    linkedin: 'https://www.linkedin.com/in/sakerhridoy/',
    instagram: 'https://www.instagram.com/imsakerhridoy/',
    twitter: 'https://x.com/imsakerhridoy',
  },
  services: null,
};

function pick(settingsValue, presetValue) {
  const value = String(settingsValue || '').trim();
  return value || presetValue || '';
}

export function githubUserFrom(value) {
  const raw = String(value || '').trim();
  if (!raw) return '';
  const match = raw.match(/github\.com\/([^/?#]+)/i);
  if (match) return match[1];
  if (/^[A-Za-z0-9-]+$/.test(raw)) return raw;
  return '';
}

export function buildIdentity({ slug, settings, userProfile }) {
  const preset = SAKER;
  const socials = {};
  for (const key of ['facebook', 'github', 'linkedin', 'instagram', 'twitter']) {
    const fromSettings = String(settings?.socials?.[key] || '').trim();
    socials[key] = fromSettings || preset.socials[key] || '';
  }

  const heroTitle = userProfile?.name || pick(settings?.heroTitle, preset.heroTitle);
  const siteName = userProfile?.siteTitle || settings?.siteTitle || pick(settings?.siteName, preset.siteName);
  const roleLabel = userProfile?.profession || settings?.profession || preset.roleLabel;
  const heroSubtitle = userProfile?.profession || settings?.profession || pick(settings?.heroSubtitle, preset.heroSubtitle);
  const defaultTab = userProfile?.name
    ? (userProfile.profession ? `${userProfile.name} - ${userProfile.profession}` : userProfile.name)
    : preset.tabTitle;
  const tabTitle = userProfile?.siteTitle || settings?.siteTitle || defaultTab;
  const favicon = userProfile?.siteFavicon || settings?.favicon?.url || '';
  const logoUrl = userProfile?.logoUrl || settings?.logo?.url || settings?.logoUrl || '';

  return {
    slug,
    heroTitle,
    heroSubtitle,
    aboutShort: String(settings?.aboutShort || '').trim(),
    contactSubtitle: String(settings?.contactSubtitle || '').trim(),
    roleLabel,
    aboutBody: preset.aboutBody,
    aboutExtra: preset.aboutExtra,
    siteName,
    tabTitle,
    footerText:
      String(settings?.footerText || '').trim() ||
      `© ${new Date().getFullYear()} ${heroTitle || siteName}. All Rights Reserved.`,
    email: userProfile?.email || settings?.email || '',
    phone: settings?.phone || '',
    resumeUrl: settings?.resumeUrl || '',
    aboutCards: settings?.aboutCards || [],

    socialLinks: settings?.socialLinks || [],
    profileImage: settings?.profileImage?.url || '',
    favicon,
    logoUrl,
    profession: userProfile?.profession || '',
    socials,
    githubUser: githubUserFrom(socials.github) || preset.githubUser || '',
    useBundledContent: preset.useBundledContent,
    stats: preset.stats,
    services: preset.services,
  };
}
