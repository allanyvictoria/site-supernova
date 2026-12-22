import React, { useState } from "react";
import { projects, categoryToInterest } from "../data/projects";
import { projectHref } from "../utils";
import {
  Settings,
  Package,
  Smartphone,
  ChartNoAxesCombined,
  Workflow,
  CalendarDays,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { ProjectPreview } from "./ProjectPreviews";
const categories = ["Todos", "Web", "Sistemas", "Automação"];
export function Status({ p }) {
  return (
    <span className={"project-tag" + (p.status === "demo" ? " demo-tag" : "")}>
      <i />
      {p.status === "real" ? "PROJETO PUBLICADO" : "EXEMPLO DE SOLUÇÃO"}
    </span>
  );
}
export function Tags({ p }) {
  return (
    <div className="project-skills">
      {p.tags.map((t) => (
        <span key={t}>{t}</span>
      ))}
    </div>
  );
}
export function Projects() {
  const [filter, setFilter] = useState("Todos");
  const shown = projects.filter(
    (p) => filter === "Todos" || p.category === filter,
  );
  return (
    <section id="projetos" className="projects dark section">
      <div className="shell">
        <div className="section-heading reveal">
          <div>
            <span className="eyebrow">NOSSO TRABALHO</span>
            <h2>
              Ideias que ganham
              <br />
              <span className="gradient-text">forma.</span>
            </h2>
          </div>
          <p>
            Conheça projetos desenvolvidos pela Supernova e
            explore soluções que podemos construir para diferentes negócios.
          </p>
        </div>
        <div className="portfolio-toolbar reveal">
          <div className="portfolio-filters" aria-label="Filtrar projetos">
            {categories.map((c) => (
              <button
                key={c}
                aria-pressed={filter === c}
                className={filter === c ? "selected" : ""}
                onClick={() => setFilter(c)}
              >
                {c}
              </button>
            ))}
          </div>
          <span className="portfolio-count" aria-live="polite">
            {shown.length} {shown.length === 1 ? "solução" : "soluções"}
          </span>
        </div>
        {shown
          .filter((p) => p.status === "real")
          .map((p) => (
            <article className="project-card project-featured" key={p.slug}>
              <div className="project-info">
                <Status p={p} />
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <Tags p={p} />
                <a className="button ghost" href={projectHref(p.slug)}>
                  Conhecer projeto
                </a>
              </div>
              <ProjectPreview variant={p.visual} />
            </article>
          ))}
        <div className="example-grid">
          {shown
            .filter((p) => p.status === "demo")
            .map((p) => (
              <article className="example-card" key={p.slug}>
                <ProjectPreview variant={p.visual} />
                <div className="example-info">
                  <Status p={p} />
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                  <Tags p={p} />
                  <a className="example-link" href={projectHref(p.slug)}>
                    Explorar exemplo <span>+</span>
                  </a>
                </div>
              </article>
            ))}
        </div>
      </div>
    </section>
  );
}
export function ProjectDetail({ project: p }) {
  return (
    <main id="inicio" className="detail-page">
      <section className="detail-hero dark">
        <div className="shell detail-hero-layout">
          <div>
            <a className="detail-back" href="../index.html#projetos">
              Projetos / {p.title}
            </a>
            <br />
            <Status p={p} />
            <h1>
              {p.title}
              <span className="gradient-text">.</span>
            </h1>
            <p>{p.detail}</p>
            <Tags p={p} />

            {p.liveUrl && (
            <a
                className="button primary"
                style={{ marginRight: "12px" }}
                href={p.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
            >
                Acessar site ↗
            </a>
            )}
            <a
              className="button primary"
              href={
                "../index.html?interesse=" +
                encodeURIComponent(categoryToInterest[p.category]) +
                "#contato"
              }
            >
              Tenho interesse
            </a>
          </div>
          <div className="detail-preview">
            <ProjectPreview variant={p.visual} />
          </div>
        </div>
      </section>
      <section className="light section">
        <div className="shell">
          <span className="eyebrow">A PROPOSTA</span>
          <h2>{p.headline}</h2>
          <div className="detail-features">
            {p.features.map(([title, text]) => {
                const icons = {
                "Pedidos pelo WhatsApp": <FaWhatsapp />,
                Gerenciamento: <Settings />,
                "Catálogo de produtos": <Package />,
                "Experiência mobile": <Smartphone />,
                Relatórios: <ChartNoAxesCombined />,
                Automação: <Workflow />,
                Agenda: <CalendarDays />,
                };

                return (
                <article key={title}>
                    <div className="service-icon feature-icon" aria-hidden="true">
                    {icons[title] || <Settings />}
                    </div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                </article>
                );
            })}
          </div>
          <div className="detail-note">
            {p.status === 'real'
                ? 'Projeto desenvolvido e publicado pela Supernova.'
                : 'Esta é uma demonstração conceitual de uma possível solução, não um projeto entregue ou um sistema em produção. O escopo, a identidade e as funcionalidades são definidos conforme as necessidades do cliente.'}
          </div>
        </div>
      </section>
      <section className="dark detail-cta">
        <div className="shell">
          <h2>
            Tem uma ideia para{" "}
            <span className="gradient-text">seu negócio?</span>
          </h2>
          <p>Vamos pensar juntos em uma solução.</p>
          <a
            className="button primary"
            href={
              "../index.html?interesse=" +
              encodeURIComponent(categoryToInterest[p.category]) +
              "#contato"
            }
          >
            Converse com a Supernova
          </a>
        </div>
      </section>
    </main>
  );
}
