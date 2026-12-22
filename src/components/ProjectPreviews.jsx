import React from "react";
import { MenuPreview } from "./MenuPreview";
function WindowFrame({ children, title, variant }) {
  return (
    <div className={"demo-visual demo-" + variant} aria-hidden="true">
      <div className="demo-window">
        <div className="demo-titlebar">
          <div className="window-dots">
            <i />
            <i />
            <i />
          </div>
          <span>{title}</span>
          <span className="demo-title-end">Supernova</span>
        </div>
        {children}
      </div>
      <span className="demo-caption">INTERFACE ILUSTRATIVA</span>
    </div>
  );
}
function Management() {
  const rows = [
    ["Camiseta básica", "18", "Em estoque"],
    ["Caneca térmica", "6", "Estoque baixo"],
    ["Mochila urbana", "24", "Em estoque"],
  ];
  return (
    <WindowFrame variant="management" title="Painel de gestão">
      <div className="admin-ui">
        <aside>
          <b>gestão.</b>
          <i className="selected">Visão geral</i>
          <i>Produtos</i>
          <i>Vendas</i>
          <i>Relatórios</i>
        </aside>
        <div className="admin-main">
          <div className="ui-top">
            <h4>Visão geral</h4>
            <span>Este mês</span>
          </div>
          <div className="mock-stats">
            <div>
              <small>Vendas</small>
              <b>128</b>
              <i>+12%</i>
            </div>
            <div>
              <small>Produtos</small>
              <b>64</b>
              <i>Ativos</i>
            </div>
            <div>
              <small>Estoque</small>
              <b>32</b>
              <i>Movimentos</i>
            </div>
          </div>
          <div className="mock-chart">
            <span>Movimentações</span>
            <div className="mock-bars">
              {[30, 55, 42, 66, 52, 83, 70, 92, 68, 95, 84, 100].map(
                (bar, i) => (
                  <i key={i} style={{ height: bar + "%" }} />
                ),
              )}
            </div>
            <div className="mock-axis">
              <span>Seg</span>
              <span>Qua</span>
              <span>Sex</span>
              <span>Dom</span>
            </div>
          </div>
          <div className="inventory">
            <b>Produtos recentes</b>
            {rows.map(([name, qty, status]) => (
              <div key={name}>
                <span>{name}</span>
                <span>{qty}</span>
                <span className={status === "Estoque baixo" ? "warn" : "stock"}>
                  {status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </WindowFrame>
  );
}
function Automation() {
  return (
    <WindowFrame variant="automation" title="Fluxos automatizados">
      <div className="workflow-ui">
        <div className="ui-top">
          <h4>Relatório diário</h4>
          <span className="good">Fluxo ativo</span>
        </div>
        <div className="workflow-canvas">
          <div className="flow-node">
            <div className="flow-icon">▤</div>
            <div>
              <b>Receber dados</b>
              <small>Planilha ou formulário</small>
            </div>
            <em>✓</em>
          </div>
          <div className="flow-connector" />
          <div className="flow-node">
            <div className="flow-icon">◇</div>
            <div>
              <b>Validar registros</b>
              <small>Regras de negócio</small>
            </div>
            <em>✓</em>
          </div>
          <div className="flow-connector" />
          <div className="flow-node">
            <div className="flow-icon">▥</div>
            <div>
              <b>Gerar relatório</b>
              <small>Consolidar informações</small>
            </div>
            <em>✓</em>
          </div>
          <div className="flow-connector" />
          <div className="flow-node">
            <div className="flow-icon">↗</div>
            <div>
              <b>Concluir processo</b>
              <small>Notificar responsável</small>
            </div>
            <em>✓</em>
          </div>
        </div>
        <div className="workflow-footer">
          <span>
            <i /> Execução concluída
          </span>
          <span>Exemplo de fluxo</span>
        </div>
      </div>
    </WindowFrame>
  );
}
function Schedule() {
  const days = ["SEG", "TER", "QUA", "QUI", "SEX"];
  const dates = [14, 15, 16, 17, 18];
  return (
    <WindowFrame variant="schedule" title="Agenda de atendimentos">
      <div className="schedule-ui">
        <div className="ui-top">
          <h4>Agenda semanal</h4>
          <span>14–18 dez</span>
        </div>
        <div className="calendar">
          <div className="calendar-time">
            <i />
            <span>09h</span>
            <span>10h</span>
            <span>11h</span>
            <span>12h</span>
            <span>13h</span>
          </div>
          {days.map((day, i) => (
            <div className="calendar-day" key={day}>
              <div className={"calendar-header " + (i === 2 ? "today" : "")}>
                <small>{day}</small>
                <b>{dates[i]}</b>
              </div>
              <div className="calendar-slots">
                {Array.from({ length: 5 }, (_, k) => (
                  <div key={k}>
                    {((i * 3 + k) % 4 === 0 || (i === 2 && k === 1)) && (
                      <div className={"appointment a" + ((i + k) % 3)}>
                        <b>{k % 2 ? "Serviço" : "Atendimento"}</b>
                        <small>{9 + k}:00</small>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="schedule-footer">
          <i /> Próximo atendimento <b>10:00 • Cliente</b>
        </div>
      </div>
    </WindowFrame>
  );
}
function Catalog() {
  return (
    <WindowFrame variant="catalog" title="Vitrine de produtos">
      <div className="catalog-ui">
        <div className="catalog-nav">
          <b>forma.</b>
          <span>Produtos&nbsp;&nbsp; Coleções&nbsp;&nbsp; Sobre</span>
        </div>
        <div className="catalog-hero">
          <div>
            <small>COLEÇÃO DIGITAL</small>
            <h4>
              Seu estilo.
              <br />
              Seu espaço.
            </h4>
            <span>Conheça os produtos</span>
          </div>
          <div className="catalog-shape">
            <div />
            <i />
          </div>
        </div>
        <div className="catalog-products">
          {[
            ["Bolsa urbana", "bag"],
            ["Relógio casual", "watch"],
            ["Fones sem fio", "headphone"],
          ].map(([name, type]) => (
            <div key={name}>
              <div className={"product-illustration " + type}>
                <i />
                <b />
              </div>
              <span>{name}</span>
            </div>
          ))}
        </div>
      </div>
    </WindowFrame>
  );
}
export function ProjectPreview({ variant }) {
  switch (variant) {
    case "menu":
      return <MenuPreview />;
    case "management":
      return <Management />;
    case "automation":
      return <Automation />;
    case "schedule":
      return <Schedule />;
    case "catalog":
      return <Catalog />;
    default:
      return null;
  }
}
