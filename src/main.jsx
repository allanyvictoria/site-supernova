import React,{useState,useLayoutEffect} from 'react';
import {createRoot} from 'react-dom/client';
import {Header,Footer,useReveal} from './components/Layout';
import {Hero} from './components/Hero';
import {About,Services,Process,Team} from './components/Sections';
import {Projects,ProjectDetail} from './components/Projects';
import {Contact} from './components/Contact';
import {Faq} from './components/Faq';
import {projects,services} from './data/projects';
import {isProjectPage} from './utils';
import './style.css';
function Home(){const initial=new URLSearchParams(window.location.search).get('interesse');const [interest,setInterest]=useState(services.includes(initial)?initial:'');return <main id="inicio"><Hero/><About/><Services onInterest={setInterest}/><Projects/><Process/><Team/><Faq/><Contact interest={interest} onInterest={setInterest}/></main>}
function App(){
 useReveal();
 useLayoutEffect(()=>{if(location.hash){const target=document.getElementById(location.hash.slice(1));if(target)target.scrollIntoView({behavior:'instant'});}},[]);
 const slug=window.location.pathname.split('/').pop()?.replace(/\.html$/,'');const project=projects.find(p=>p.slug===slug);
 return <><a className="skip" href="#inicio">Pular para o conteúdo</a><Header/>{isProjectPage&&project?<ProjectDetail project={project}/>:<Home/>}<Footer/></>;
}
createRoot(document.getElementById('root')).render(<App/>);
