// Mantenha "status: 'demo'" para propostas ilustrativas. Use "real" apenas
// quando o projeto pertencer à Supernova e seu estágio estiver confirmado.
export const projects = [
  {
  slug: 'cardapio-digital',
  title: 'Cardápio digital',
  category: 'Web',
  status: 'real',
  liveUrl: "https://supernova-cardapio-digital.pages.dev/",
  headline: 'Cardápio digital para negócios gastronômicos.',
  description: 'Uma plataforma para apresentar produtos, facilitar a consulta ao cardápio e aproximar clientes do estabelecimento.',
  detail: 'Projeto desenvolvido pela Supernova para o Café e Grill, com uma experiência digital responsiva que permite aos clientes explorar o cardápio e realizar pedidos.',
  tags: ['Web', 'Mobile-first', 'Gestão'],
  visual: 'menu',
  features: [
    ['Catálogo de produtos', 'Organização de pratos, bebidas, preços e informações em categorias.'],
    ['Experiência mobile', 'Navegação responsiva para diferentes tamanhos de tela.'],
    ['Pedidos pelo WhatsApp', 'Integração para encaminhar os pedidos dos clientes diretamente ao WhatsApp.'],
    ['Gerenciamento', 'Área administrativa para atualizar produtos e informações do cardápio.']
  ]
},
  {
    slug: 'gestao-comercial', title: 'Sistema de gestão comercial', category: 'Sistemas', status: 'demo',
    headline: 'Uma visão completa da operação.',
    description: 'Controle de produtos, estoque e vendas, com indicadores para acompanhar o dia a dia do negócio.',
    detail: 'Uma proposta de sistema para pequenos negócios que precisam substituir planilhas dispersas por uma plataforma única. O escopo pode ser adaptado à operação de cada cliente.',
    tags: ['Dashboard', 'Estoque', 'Relatórios'], visual: 'management',
    features: [
      ['Cadastro e estoque', 'Centralizar produtos, movimentações e alertas de estoque baixo.'],
      ['Vendas e operações', 'Registrar vendas e consultar o histórico de movimentações.'],
      ['Indicadores', 'Visualizar métricas e relatórios úteis à tomada de decisões.']
    ]
  },
  {
    slug: 'automacao-processos', title: 'Automação de processos', category: 'Automação', status: 'demo',
    headline: 'Menos tarefas repetitivas. Mais tempo para o negócio.',
    description: 'Fluxos que organizam dados, conectam ferramentas e automatizam atividades manuais.',
    detail: 'Um exemplo de solução que pode integrar uma planilha, validar registros e gerar relatórios automaticamente. A automação final depende das ferramentas e regras do processo real.',
    tags: ['Integrações', 'Fluxos', 'Relatórios'], visual: 'automation',
    features: [
      ['Entrada de dados', 'Coletar informações de planilhas, formulários ou sistemas.'],
      ['Regras e validação', 'Processar registros e sinalizar inconsistências conforme regras definidas.'],
      ['Saídas automáticas', 'Gerar relatórios, atualizar registros e preparar notificações.']
    ]
  },
  {
    slug: 'agenda-digital', title: 'Agenda e atendimento', category: 'Sistemas', status: 'demo',
    headline: 'Uma rotina de atendimento mais organizada.',
    description: 'Organização de horários, disponibilidade e clientes em um sistema de agendamento personalizado.',
    detail: 'Uma proposta voltada a negócios que atendem com hora marcada, como salões, clínicas e prestadores de serviços. As funções podem variar conforme cada segmento.',
    tags: ['Agendamento', 'Clientes', 'Disponibilidade'], visual: 'schedule',
    features: [
      ['Agenda centralizada', 'Consultar e organizar compromissos por dia, profissional ou serviço.'],
      ['Cadastro de clientes', 'Manter informações necessárias ao atendimento de forma organizada.'],
      ['Disponibilidade', 'Configurar horários e reduzir conflitos de agendamento.']
    ]
  },
  {
    slug: 'vitrine-digital', title: 'Vitrine digital', category: 'Web', status: 'demo',
    headline: 'Uma presença online que valoriza seus produtos.',
    description: 'Catálogo responsivo e personalizado para exibir produtos, gerar interesse e conectar clientes ao negócio.',
    detail: 'Um exemplo de vitrine para lojas e pequenos negócios que desejam apresentar seu catálogo online sem necessariamente começar por um e-commerce completo.',
    tags: ['Catálogo', 'Responsivo', 'Contato'], visual: 'catalog',
    features: [
      ['Catálogo navegável', 'Apresentar produtos com fotos, descrições e categorias.'],
      ['Identidade própria', 'Construir uma experiência visual coerente com a marca.'],
      ['Canal de contato', 'Direcionar clientes aos canais de atendimento definidos pelo negócio.']
    ]
  }
];
export const services = ['Sites e aplicações web', 'Sistemas personalizados', 'Automação e integrações', 'Outro projeto'];
export const categoryToInterest = {'Web': services[0], 'Sistemas': services[1], 'Automação': services[2]};
