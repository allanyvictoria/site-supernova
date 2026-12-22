import React from "react";

import { asset } from "../utils.js";

export function About() {return (<section id="sobre" className="about light section">
 <div className="shell about-layout">
  <div className="reveal"><span className="eyebrow">QUEM SOMOS</span><h2>Construímos o que<br/>faz sentido para <span className="accent">você.</span></h2></div>
  <div className="about-copy reveal"><p>A Supernova nasceu da vontade de aplicar a tecnologia a desafios do dia a dia. Somos uma equipe que une desenvolvimento de software, design e pensamento estratégico para criar soluções digitais sob medida.</p><p>Da primeira conversa à entrega, nosso foco é entender o problema, propor caminhos viáveis e desenvolver com propósito.</p><a className="text-link" href="#processo">Conheça nosso processo</a></div>
 </div>
 <div className="shell principles reveal"><div><strong>Propósito</strong><p>Tecnologia alicerçada em necessidades reais.</p></div><div><strong>Colaboração</strong><p>Construção próxima de quem usa a solução.</p></div><div><strong>Evolução</strong><p>Produtos preparados para crescer e melhorar.</p></div></div>
</section>);}

export function Services({onInterest}) {return (<section id="servicos" className="services light section">
 <div className="shell">
  <div className="section-heading reveal"><div><span className="eyebrow">O QUE FAZEMOS</span><h2>Soluções para<br/><span className="accent">o próximo passo.</span></h2></div><p>Do site à automação, conectamos a tecnologia certa às necessidades do seu negócio.</p></div>
  <div className="service-grid">
   <article className="service reveal" style={{"--delay":"0ms"}}><div className="service-top"><span className="service-icon"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.7"><rect x="5" y="8" width="38" height="31" rx="5"/><path d="M5 17h38M11 12.5h1m4 0h1m4 0h1M17 24l-5 4 5 4m14-8 5 4-5 4m-5-9-5 10"/></svg></span><span className="service-number">DESENVOLVIMENTO</span></div><h3>Sites e aplicações web</h3><p>Sites institucionais, landing pages, sistemas e experiências responsivas desenvolvidas de acordo com o seu objetivo.</p><a href="#contato" onClick={() => onInterest("Sites e aplicações web")} className="service-link">Quero saber mais <span>+</span></a></article>
   <article className="service reveal" style={{"--delay":"100ms"}}><div className="service-top"><span className="service-icon"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.7"><rect x="7" y="8" width="34" height="32" rx="5"/><path d="M7 18h34M19 18v22M25 26h10m-10 7h7M12 13h7"/></svg></span><span className="service-number">SISTEMAS</span></div><h3>Sistemas personalizados</h3><p>Organize operações, centralize informações e acompanhe sua rotina com ferramentas pensadas para o seu negócio.</p><a href="#contato" onClick={() => onInterest("Sistemas personalizados")} className="service-link">Quero saber mais <span>+</span></a></article>
   <article className="service reveal" style={{"--delay":"200ms"}}><div className="service-top"><span className="service-icon"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.7"><rect x="16" y="4" width="16" height="16" rx="4"/><rect x="4" y="28" width="15" height="15" rx="4"/><rect x="29" y="28" width="15" height="15" rx="4"/><path d="M24 20v5m-12 3v-3h24v3"/></svg></span><span className="service-number">PRODUTIVIDADE</span></div><h3>Automação e integrações</h3><p>Reduza tarefas repetitivas e conecte processos, ferramentas e dados para uma rotina mais eficiente.</p><a href="#contato" onClick={() => onInterest("Automação e integrações")} className="service-link">Quero saber mais <span>+</span></a></article>
  </div>
 </div>
</section>);}

export function Process() {return (<section id="processo" className="process light section">
 <div className="shell">
  <div className="section-heading reveal"><div><span className="eyebrow">COMO TRABALHAMOS</span><h2>Da ideia à<br/><span className="accent">realidade.</span></h2></div><p>Um caminho transparente, com espaço para feedback e evolução a cada etapa.</p></div>
  <div className="process-list">
   <article className="process-step reveal"><div className="step-num">01</div><div><h3>Entender</h3><p>Conversamos sobre seus objetivos, desafios e prioridades.</p></div><div className="step-visual"><svg viewBox="0 0 100 70" fill="none" stroke="currentColor" strokeWidth="1.7"><rect x="8" y="10" width="64" height="38" rx="9"/><path d="M20 48v11l12-11m44-21h6c6 0 10 4 10 10v18c0 5-4 9-9 9H63m-37-34h28"/></svg></div></article>
   <article className="process-step reveal"><div className="step-num">02</div><div><h3>Planejar</h3><p>Definimos a solução, o escopo e as etapas do desenvolvimento.</p></div><div className="step-visual"><svg viewBox="0 0 100 70" fill="none" stroke="currentColor" strokeWidth="1.7"><rect x="17" y="5" width="66" height="60" rx="8"/><path d="M29 20h10m-10 14h10m-10 14h10m9-28h21M48 34h21M48 48h21"/></svg></div></article>
   <article className="process-step reveal"><div className="step-num">03</div><div><h3>Construir</h3><p>Desenvolvemos, testamos e ajustamos com base em feedback.</p></div><div className="step-visual"><svg viewBox="0 0 100 70" fill="none" stroke="currentColor" strokeWidth="1.7"><rect x="8" y="8" width="84" height="55" rx="7"/><path d="M8 19h84M36 33 24 41l12 8m28-16 12 8-12 8m-7-21-14 27"/></svg></div></article>
   <article className="process-step reveal"><div className="step-num">04</div><div><h3>Evoluir</h3><p>Entregamos uma base sólida, com possibilidades de melhoria e expansão.</p></div><div className="step-visual"><svg viewBox="0 0 100 70" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M13 57h76M19 55V40h15v15m9 0V29h15v26m9 0V12h15v43M21 30l28-13 13 1 20-14"/></svg></div></article>
  </div>
 </div>
</section>);}

export function Team() {return (<section id="equipe" className="team light section">
  <div className="shell team-layout reveal"><div><span className="eyebrow">NOSSA EQUIPE</span><h2>Pessoas por trás<br/><span className="accent">das ideias.</span></h2><p>Uma equipe unida pela tecnologia, pela curiosidade e pela vontade de construir soluções em conjunto.</p></div><div className="team-placeholder"><div className="team-mark"><img src={asset("mark.png")} alt=""/></div><div><h3>Conheça quem faz parte da Supernova</h3><p>[Adicionar nome, função, foto e apresentação dos integrantes aqui]</p></div></div></div>
</section>);}