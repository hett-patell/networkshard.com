type ResearchAdvisory = {
  id: `CVE-${number}-${number}`;
  published: `${number}-${number}-${number}`;
  score: `${number}/10`;
  title: string;
  vendor: string;
  impact: string;
  credits: string;
  href: `https://${string}`;
  related: { slug: string; topic: string };
};

export const advisories: ResearchAdvisory[] = [
  {
    id: 'CVE-2026-52793',
    published: '2026-08-18',
    score: '8.1/10',
    title: 'API Authentication Bypasses 2FA',
    vendor: 'Froxlor',
    impact: 'Accounts with two-factor authentication enabled still had API access that required only a key and secret.',
    credits: 'Reporters: @hett-patell and @SKaif009',
    href: 'https://github.com/froxlor/froxlor/security/advisories/GHSA-f9rx-7wf7-jr36',
    related: { slug: 'business-logic-broken', topic: 'verification codes and account state' },
  },
  {
    id: 'CVE-2026-41234',
    published: '2026-06-04',
    score: '7.6/10',
    title: 'BIND Zone File Injection via TXT Record',
    vendor: 'Froxlor',
    impact: 'A customer with DNS editing rights could alter other records in a generated zone file or take the zone offline.',
    credits: 'Reporter: @hett-patell · Finder: @SKaif009',
    href: 'https://github.com/froxlor/froxlor/security/advisories/GHSA-37m5-m4q3-fc6x',
    related: { slug: 'subdomain-takeover', topic: 'DNS verification' },
  },
  {
    id: 'CVE-2026-35478',
    published: '2026-04-08',
    score: '8.3/10',
    title: 'Arbitrary API Token Creation',
    vendor: 'InvenTree',
    impact: 'A signed-in user could create an API token for another account, including an administrator’s.',
    credits: 'Reporters: @nglong05, @DAVIDAROCA27 and @hett-patell',
    href: 'https://github.com/inventree/InvenTree/security/advisories/GHSA-qh5j-c28q-c4rg',
    related: { slug: 'why-idors-are-everywhere', topic: 'object authorization' },
  },
];

export const recognition = [
  {
    date: '2026-05',
    title: 'NASA · Letter of Recognition',
    detail: 'Listed in NASA\'s Bugcrowd Vulnerability Disclosure Program Hall of Fame; NASA acknowledged my report with a Letter of Recognition.',
    href: '/NASA-LOR.pdf',
    source: 'Letter (PDF)',
  },
  {
    date: '2025-10',
    title: 'CERT-In · Hall of Fame',
    detail: 'Joint listing for Shah Kaif and Het Patel.',
    href: '/images/blog/from-dorks-to-defense/1_oT6i9Y-R4OfGCkdW_3e4Sw.webp',
    source: 'October screenshot',
  },
  {
    date: '2025-09',
    title: 'CERT-In · Hall of Fame',
    detail: 'Joint listing for Het Patel and Kaif Shah.',
    href: '/images/blog/from-dorks-to-defense/1_3vdr2a9sNeUeRmFGYdS9bw.webp',
    source: 'September screenshot',
  },
  {
    date: '2025',
    title: 'Zyte · Hall of Fame',
    detail: 'Listed as a security researcher in the Responsible Disclosure Program.',
    href: 'https://www.zyte.com/terms-policies/responsible-disclosure-program/',
    source: 'Zyte listing',
  },
];
