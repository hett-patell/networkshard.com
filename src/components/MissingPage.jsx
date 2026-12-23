import PaperCrumple from './bits/PaperCrumple';
import { useMotion } from './bits/useMotion';

export default function MissingPage() {
  const moving = useMotion();
  const src = '/missing-page.svg';
  return <div className="grid place-items-center" style={{height:340}}>
    {moving ? <PaperCrumple src={src} alt="404: Page not found" width={216} height={258}
      sceneHeight={340} rotation={-6} dragRadius={75} detail={48} />
      : <img src={src} alt="404: Page not found" width="216" height="258" />}
  </div>;
}
