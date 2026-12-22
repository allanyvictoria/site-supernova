import React from 'react';
const items=[
 ['Como funciona o desenvolvimento de um projeto?', 'Começamos entendendo o problema e os objetivos do seu negócio. A partir disso, definimos escopo, etapas e o que será necessário desenvolver.'],
 ['Quanto custa e quanto tempo leva?', 'O valor e o prazo dependem da complexidade, das funcionalidades e do nível de personalização. Conversamos sobre esses pontos antes de definir uma proposta.'],
 ['Posso solicitar uma solução que não aparece no portfólio?', 'Sim. Os exemplos apresentados são possibilidades. Podemos avaliar sua ideia e discutir a viabilidade de uma solução específica.'],
 ['É possível evoluir o sistema depois da entrega?', 'Podemos planejar uma base que permita novas funcionalidades e melhorias. A manutenção e as próximas etapas devem ser combinadas no escopo do projeto.']
];
export function Faq(){return <section className="faq light section" id="duvidas"><div className="shell faq-layout"><div className="reveal"><span className="eyebrow">DÚVIDAS FREQUENTES</span><h2>Vamos falar<br/><span className="accent">sobre seu projeto.</span></h2></div><div className="faq-items reveal">{items.map(([q,a])=><details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div></div></section>}
