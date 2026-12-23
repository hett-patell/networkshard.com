import { useState } from 'react';
import Folder from './bits/Folder';
import { useMotion } from './bits/useMotion';

export default function ResearchFolders({ groups }) {
  const [active, select] = useState(null);
  const moving = useMotion();
  if (!moving) return null;
  return <div className="mb-8">
    <div className="folder-shelf">
      {groups.map((group, i) => <div key={group.label} className="text-center" style={{zIndex:active === i ? 1 : 0}}>
        <Folder label={group.label} size={0.53} color={group.color} items={group.items}
          open={i === active} onOpenChange={open => select(open ? i : null)}
          closeOnOutsideClick={false} draggable={false} intro={false} zoomOnClick={false}
          onItemClick={(_, index) => window.location.assign(group.items[index].href)} />
        <button className="block py-3 text-xs" style={{margin:'auto'}} aria-expanded={i === active}
          onClick={() => select(active === i ? null : i)}>{group.label}</button>
      </div>)}
    </div>
    {active !== null && <ul className="border-y border-border py-2 text-sm">
      {groups[active].items.map(item => <li key={item.href}><a className="block py-2 hover:underline" href={item.href}>
        {item.title}{item.description && <span className="text-muted-foreground"> · {item.description}</span>} ↗
      </a></li>)}
    </ul>}
  </div>;
}
