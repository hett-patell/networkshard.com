import { getPostSlug, type Post } from './posts';

export const editorialPicks = [
  { slug: 'one-app-ninety-one-tenants', cover: 'tenants', topic: 'Mobile' },
  { slug: 'shardlure-the-dashboard-was-lying', cover: 'dashboard', topic: 'Engineering' },
  { slug: 'netmirror-smuggled-video', cover: 'film', topic: 'App analysis' },
] as const;

export type EditorialCover = (typeof editorialPicks)[number]['cover'];

const chapterTitles: Record<string, string> = {
  'ssh-brute-force-telemetry': '30 days of failed logins on my VM',
  'ssh-honeypot-48-hours': '48 hours inside a Cowrie honeypot',
  'shardlure-five-days': 'Building ShardLure and running it for five days',
  'shardlure-the-dashboard-was-lying': 'My dashboard was lying to me',
  'deploy-your-own-ssh-honeypot': 'Running your own ShardLure honeypot',
  'ssh-honeypot-evidence': 'What My SSH Honeypot Can Actually Prove',
};

// Published posts arrive newest first. Keep the reading order tied to their dates.
export function getSshSeries(posts: Post[]) {
  return posts.flatMap((post) => {
    const slug = getPostSlug(post);
    const title = chapterTitles[slug];
    return title ? [{ slug, title, date: post.data.date }] : [];
  }).reverse();
}
