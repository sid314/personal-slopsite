import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { makeLorenzSketch } from '../data/lorenz';

function InkPlate({running}: {running: boolean}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const model = useRef<ReturnType<typeof makeLorenzSketch> | null>(null);
  useEffect(() => {
    const pen = canvas.current?.getContext('2d');
    if (!pen) return;
    const ink = model.current ??= makeLorenzSketch();
    function paint(p: CanvasRenderingContext2D) {
      p.setTransform(2,0,0,2,0,0); p.clearRect(0,0,400,240); ink.draw(p);
    }
    paint(pen);
    if (!running) return;
    let id: number, last: number | undefined, elapsed=0;
    function tick(now: number) {
      elapsed += last === undefined ? 0 : Math.min(now-last,50); last=now;
      while (elapsed>=10) { ink.step(); elapsed-=10; }
      paint(pen!); id=requestAnimationFrame(tick);
    }
    id=requestAnimationFrame(tick);
    return ()=>cancelAnimationFrame(id);
  },[running]);
  return <canvas ref={canvas} width={800} height={480} role="img" aria-label="Lorenz attractor drawn in blue ink with a red trace winding around its two lobes" className="w-full min-h-28 flex-1 basis-0 object-contain" />;
}

const button = 'border-2 border-black bg-white px-2 py-1 uppercase shadow-[2px_2px_0_black] hover:bg-comic-yellow';
export default function Sketchbook() {
  const frame=useRef<HTMLElement>(null);
  const visible=useInView(frame), reduced=useReducedMotion();
  const [hold,setHold]=useState(false);
  return <figure ref={frame} className="sketchbook-paper flex grow flex-col justify-between gap-2 bg-paper p-4 pl-8 text-ink">
    <div><span className="inline-block -rotate-2 border-2 border-black bg-comic-yellow px-2 py-1 font-black uppercase italic leading-none shadow-[3px_3px_0_black]">From the engineer’s sketchbook…</span></div>
    <InkPlate running={visible && !reduced && !hold} />
    <figcaption className="flex flex-wrap items-end justify-between gap-2 border-t-2 border-black pt-2 font-mono text-xs font-bold">
      <span><b className="block uppercase">Fig. 01 / Lorenz attractor</b>σ 10 · ρ 28 · β 8/3</span>
      {!reduced && <button type="button" className={button} onClick={()=>setHold(h=>!h)}>{hold?'Resume ink':'Hold ink'}</button>}
    </figcaption>
  </figure>;
}
