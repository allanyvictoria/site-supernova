import React,{useEffect,useState} from 'react';
import {asset,isProjectPage,rootPrefix} from '../utils';
const navLinks = [['sobre','Sobre'],['servicos','Serviços'],['projetos','Projetos'],['equipe','Equipe']];
export function Brand(){return <a className="logo" href={isProjectPage ? rootPrefix+'index.html' : '#inicio'} aria-label="Supernova, início"><img src={asset('mark.png')} alt=""/><img className="wordmark" src={asset('wordmark.png')} alt="Supernova"/></a>}
export function Header(){
 const [open,setOpen]=useState(false),[scrolled,setScrolled]=useState(false),[active,setActive]=useState('');
 useEffect(()=>{const scroll=()=>setScrolled(scrollY>16),key=e=>{if(e.key==='Escape')setOpen(false)};addEventListener('scroll',scroll,{passive:true});addEventListener('keydown',key);scroll();
 const observer=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)setActive(e.target.id)}),{rootMargin:'-25% 0px -45% 0px'});document.querySelectorAll('main>section[id]').forEach(el=>observer.observe(el));
 return()=>{removeEventListener('scroll',scroll);removeEventListener('keydown',key);observer.disconnect()}},[]);
 return <header className={'nav'+(scrolled?' scrolled':'')}><div className="nav-inner"><Brand/><button className="menu-button" aria-label={open?'Fechar menu':'Abrir menu'} aria-expanded={open} aria-controls="nav-links" onClick={()=>setOpen(v=>!v)}><span/><span/></button><nav aria-label="Menu principal" id="nav-links" className={open?'open':''}>{navLinks.map(([id,label])=><a className={active===id?'active':''} href={(isProjectPage?'../index.html':'')+'#'+id} key={id} onClick={()=>setOpen(false)}>{label}</a>)}<a className="mobile-contact" href={(isProjectPage?'../index.html':'')+'#contato'} onClick={()=>setOpen(false)}>Contato</a></nav><a className="button nav-cta" href={(isProjectPage?'../index.html':'')+'#contato'}>Vamos conversar</a></div></header>;
}
export function Footer(){return <footer className="footer dark"><div className="shell footer-inner"><Brand/><span>© {new Date().getFullYear()} Supernova.</span><a href={isProjectPage?'../index.html':'#inicio'}>{isProjectPage?'Voltar ao início':'Voltar ao topo ↑'}</a></div></footer>}
export function useReveal(){
 useEffect(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;document.documentElement.classList.add('js');const observer=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));return()=>{observer.disconnect();document.documentElement.classList.remove('js')}},[]);
}
