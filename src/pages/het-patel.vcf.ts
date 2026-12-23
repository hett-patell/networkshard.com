import { SITE, SOCIAL } from '../lib/site';

export function GET() {
  const contact = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'N:Patel;Het;;;',
    `FN:${SITE.author}`,
    'TITLE:Cybersecurity Engineer',
    `EMAIL;TYPE=INTERNET:${SITE.email}`,
    `URL:${SITE.url}`,
    `URL:${SOCIAL.linkedin}`,
    `URL:${SOCIAL.github}`,
    'END:VCARD',
    '',
  ].join('\r\n');
  return new Response(contact, { headers: { 'Content-Type': 'text/vcard; charset=utf-8' } });
}
