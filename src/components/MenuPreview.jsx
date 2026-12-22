
import React from "react";

export function MenuPreview() {
  return (
    <div
      className="project-visual"
      aria-label="Demonstração ilustrativa de uma interface de cardápio digital"
    >
      <div className="project-orbit"></div>

      <div className="desktop-mock">
        <div className="desktop-browser">
            <span></span>
            <span></span>
            <span></span>
            <div>Café e Grill</div>
        </div>

        <img
            className="menu-screenshot menu-screenshot-desktop"
            src="/assets/projetos/cardapio/painel.png"
            alt="Página inicial do site Café e Grill"
        />
    </div>

      <div className="phone-mock">
            <div className="phone-inner">
                <img
                className="menu-screenshot menu-screenshot-mobile"
                src="/assets/projetos/cardapio/mobile.jpeg"
                alt="Página inicial do site Café e Grill em um celular"
                />
            </div>
        </div>

      <span className="mock-caption">
       SITE EM FUNCIONAMENTO
      </span>
    </div>
  );
}
