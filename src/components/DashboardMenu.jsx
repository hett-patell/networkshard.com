import FlowingMenu from './bits/FlowingMenu';
import { useMotion } from './bits/useMotion';

const items = [
  { text: 'ShardLure', link: '/shardlure', image: '/images/shardlure-dashboard.webp' },
  { text: 'SSH telemetry', link: '/ssh-attacks', image: '/images/ssh-attacks-dashboard.webp' },
  { text: '48-hour honeypot', link: '/honeypot/index.html', image: '/images/honeypot-dashboard.webp' }
];

export default function DashboardMenu() {
  const moving = useMotion();
  return <div className="my-6">
    {moving ? <FlowingMenu items={items} ariaLabel="Explore dashboards" showIndex showArrow align="left"
      style={{height:'clamp(162px, 32vw, 240px)'}} intro={false} speed={38} imageShape="rounded"
      bgColor="transparent" textColor="var(--foreground)" borderColor="var(--border)"
      marqueeBgColor="#136659" marqueeTextColor="#fff9eb" /> :
      <nav aria-label="Explore dashboards">{items.map(item => <a key={item.link} href={item.link} className="flex items-center gap-4 py-2">
        <img width="88" src={item.image} alt="" />{item.text} ↗
      </a>)}</nav>}
  </div>;
}
