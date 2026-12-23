import HoloCard from './bits/HoloCard';
import TearTicket from './bits/TearTicket';
import { useMotion } from './bits/useMotion';

export default function Credentials({ profile }) {
  const moving = useMotion();
  const cards = [
    { title: 'CRTA', text: 'Certified Red Team Analyst', detail: 'Cyberwarfare', color: '#115e54' },
    { title: 'TryHackMe', text: '@hettt', detail: 'Top 8%', color: '#353e58', href: profile }
  ];
  return <>
    <div className="grid gap-5 sm:grid-cols-2">
      {cards.map(({title, text, detail, color, href}) => {
        const card = <div className="flex h-full flex-col justify-between rounded-xl p-5" style={{
          position:'relative', color:'#fffaf0', textShadow:'0 1px 4px #0008',
          background:moving ? `linear-gradient(100deg,${color} 5%,${color}ed 37%,transparent)` : color
        }}>
          <strong className="text-2xl tracking-tight">{title}{href && ' ↗'}</strong>
          <div>{text}<br/><small>{detail}</small></div>
        </div>;
        const face = moving ? <HoloCard image="/foil.svg"
          alt={`${title} · ${text} · ${detail}`} preset={href ? 'cosmos' : 'shards'}
          idle={false} intensity={0.58} glare={0.35} shadow={false} tiltMax={10} hoverScale={1.02}
          style={{display:'block', width:'100%', aspectRatio:'2 / 1'}}>
          {card}
        </HoloCard> : card;
        return href ? <a key={title} href={href}>{face}</a> : <div key={title}>{face}</div>;
      })}
    </div>
    {moving && <div className="flex justify-center" style={{padding:'2.25rem 0', overflow:'clip'}}>
      <TearTicket width={440} height={142} stubSize={128} holes={8} rotate={-2} tiltMax={4}
        background="#f2ead8" color="#202723" stubBackground="#ff845c" borderColor="#9d907a"
        ariaLabel="Tear off to download Het Patel’s résumé PDF"
        onTear={() => document.getElementById('download-cv').click()}
        stub={<span className="grid h-full text-center text-base font-bold" style={{placeContent:'center'}}>Tear off<br/>PDF ↓</span>}>
        <div className="flex h-full flex-col justify-center gap-2" style={{paddingLeft:28}}>
          <small className="uppercase tracking-widest">networkshard / CV</small>
          <strong className="text-3xl tracking-tight">Het Patel</strong>
          <span>Cybersecurity Engineer</span>
        </div>
      </TearTicket>
    </div>}
  </>;
}
