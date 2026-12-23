import StickerPeel from './bits/StickerPeel';
import { useMotion } from './bits/useMotion';

export default function HomeSticker() {
  const moving = useMotion();
  return <div className="relative grid h-32 place-items-center overflow-clip" aria-hidden="true">
    <img src="/network-sticker.svg" width="132" height="65" className="-rotate-6" alt="" />
    {moving && <StickerPeel imageSrc="/network-sticker.svg" width={132} rotate={-6} finish="holo" intro={false} />}
  </div>;
}
