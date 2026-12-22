import React, {useEffect, useRef} from 'react';
import { asset } from '../utils';
export function Hero(){
 const canvas = useRef(null), hero = useRef(null), art = useRef(null);
 useEffect(()=>{
  const el=canvas.current, ctx=el.getContext('2d'); if(!ctx)return;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches; let w,h,stars=[],frame=null,visible=true;
  function paint(t=0){ctx.clearRect(0,0,w,h);for(const s of stars){const a=.27+.5*(.5+.5*Math.sin(t*.001*s.speed+s.phase));ctx.beginPath();ctx.fillStyle=`rgba(210,201,255,${a})`;ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fill()}}
  function draw(t){paint(t);if(!reduce&&visible)frame=requestAnimationFrame(draw);}
  function resize(){w=el.clientWidth;h=el.clientHeight;const dpr=Math.min(devicePixelRatio||1,2);el.width=w*dpr;el.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);stars=Array.from({length:Math.min(165,Math.floor(w*h/5200))},()=>({x:Math.random()*w,y:Math.random()*h,r:.4+Math.random()*1.1,phase:Math.random()*6.28,speed:.2+Math.random()*.6}));paint();}
  const observer=new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(frame)cancelAnimationFrame(frame);frame=null;if(visible)draw(performance.now());},{threshold:.02});
  resize();observer.observe(hero.current);addEventListener('resize',resize);
  function move(e){if(!reduce&&matchMedia('(pointer:fine)').matches)art.current.style.transform=`translate(${(e.clientX-innerWidth/2)*.025}px,${(e.clientY-innerHeight/2)*.025}px)`;}
  function leave(){art.current.style.transform='';}
  const node=hero.current;node.addEventListener('pointermove',move);node.addEventListener('pointerleave',leave);
  return()=>{if(frame)cancelAnimationFrame(frame);observer.disconnect();removeEventListener('resize',resize);node.removeEventListener('pointermove',move);node.removeEventListener('pointerleave',leave);}
 },[]);
 return <section ref={hero} className="hero dark" aria-labelledby="hero-title">
 <canvas ref={canvas} aria-hidden="true" className="starfield"/><div className="hero-aurora"/><div className="hero-grid" aria-hidden="true"/>
 <div className="hero-inner shell"><div className="hero-text"><div className="eyebrow hero-eyebrow"><span/> DESENVOLVIMENTO DIGITAL</div><h1 id="hero-title">Ideias em<br/>constante<br/><span>expansão.</span></h1><p>Transformamos desafios reais em experiências digitais que simplificam, conectam e impulsionam negócios.</p><div className="hero-buttons"><a className="button primary" href="#servicos">Conheça nossas soluções</a><a className="button ghost" href="#projetos">Explore os projetos</a></div></div>
 <div className="hero-art" ref={art} aria-hidden="true"><div className="orbit-system"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit orbit-three"/><div className="core-glow"/><div className="hero-mark"><img src={asset('mark.png')} alt=""/></div><div className="satellite s-one"/><div className="satellite s-two"/><div className="satellite s-three"/></div><div className="coordinates"><span>IDEIA</span><i/><span>TECNOLOGIA</span><i/><span>IMPACTO</span></div></div></div>
 <div className="bottom-hero shell"><span>Uma nova perspectiva para o digital.</span><a href="#sobre" className="scroll-indicator" aria-label="Ir para a próxima seção"><span>Role para explorar</span><span className="mouse"><i/></span></a></div>
 </section>;
}
