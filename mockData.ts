import { 
  WasteRecord, 
  WaterRecord, 
  EnergyRecord, 
  EnvironmentalProject, 
  LegislationItem, 
  EnvironmentalTarget 
} from '../types';

export const initialWasteRecords: WasteRecord[] = [
  {
    id: 'wst-01',
    type: 'Papelão e Embalagens Onduladas',
    category: 'Reciclável',
    quantity: 1.15,
    unitMeasurement: 'ton',
    facilityUnit: 'Matriz São Paulo',
    date: '2026-06-18',
    origin: 'Setor de Logística e Expedição',
    destination: 'Cooperativa ReciclaMais Brasil',
    responsible: 'Eng. Mariana Silva',
    status: 'Destinado'
  },
  {
    id: 'wst-02',
    type: 'Sucata Plástica (PEAD / PET)',
    category: 'Reciclável',
    quantity: 0.85,
    unitMeasurement: 'ton',
    facilityUnit: 'Unidade Campinas',
    date: '2026-06-15',
    origin: 'Linha de Envase e Injeção',
    destination: 'Polímeros Sustentáveis Ltda',
    responsible: 'Lucas Santos',
    status: 'Destinado'
  },
  {
    id: 'wst-03',
    type: 'Resíduo Orgânico de Refeitório',
    category: 'Orgânico',
    quantity: 0.45,
    unitMeasurement: 'ton',
    facilityUnit: 'Matriz São Paulo',
    date: '2026-06-14',
    origin: 'Refeitório Central',
    destination: 'Compostagem Urbana Circular',
    responsible: 'Beatriz Lima',
    status: 'Destinado'
  },
  {
    id: 'wst-04',
    type: 'Óleo Lubrificante Usado e Filtros',
    category: 'Perigoso (Classe I)',
    quantity: 180,
    unitMeasurement: 'kg',
    facilityUnit: 'CD Curitiba',
    date: '2026-06-10',
    origin: 'Oficina de Manutenção de Frotas',
    destination: 'Rerrefino Ecológico S.A.',
    responsible: 'Carlos Eduardo',
    status: 'Destinado'
  },
  {
    id: 'wst-05',
    type: 'Lâmpadas Fluorescentes Descartadas',
    category: 'Perigoso (Classe I)',
    quantity: 45,
    unitMeasurement: 'kg',
    facilityUnit: 'Matriz São Paulo',
    date: '2026-06-08',
    origin: 'Instalações Prediais',
    destination: 'Descontaminação de Mercúrio Tech',
    responsible: 'Eng. Mariana Silva',
    status: 'Armazenado'
  },
  {
    id: 'wst-06',
    type: 'Rejeitos de Varrição e Sanitários',
    category: 'Não Reciclável (Classe II)',
    quantity: 0.35,
    unitMeasurement: 'ton',
    facilityUnit: 'Unidade Campinas',
    date: '2026-06-05',
    origin: 'Áreas Comuns e Vestiários',
    destination: 'Aterro Sanitário Industrial Licenciado',
    responsible: 'Lucas Santos',
    status: 'Destinado'
  },
  {
    id: 'wst-07',
    type: 'Sucata Metálica (Alumínio/Aço)',
    category: 'Reciclável',
    quantity: 0.62,
    unitMeasurement: 'ton',
    facilityUnit: 'CD Curitiba',
    date: '2026-06-02',
    origin: 'Estamparia e Manutenção',
    destination: 'Siderurgia Verde S.A.',
    responsible: 'Carlos Eduardo',
    status: 'Destinado'
  }
];

export const initialWaterRecords: WaterRecord[] = [
  {
    id: 'wtr-01',
    date: '2026-06',
    monthName: 'Junho',
    facilityUnit: 'Matriz São Paulo',
    consumptionM3: 65.2,
    source: 'Rede Pública',
    previousPeriodM3: 71.0,
    costBRL: 815.0,
    targetM3: 65.0,
    alertStatus: 'Normal'
  },
  {
    id: 'wtr-02',
    date: '2026-06',
    monthName: 'Junho',
    facilityUnit: 'Unidade Campinas',
    consumptionM3: 43.8,
    source: 'Reuso / Chuva',
    previousPeriodM3: 48.2,
    costBRL: 547.5,
    targetM3: 45.0,
    alertStatus: 'Normal'
  },
  {
    id: 'wtr-03',
    date: '2026-06',
    monthName: 'Junho',
    facilityUnit: 'CD Curitiba',
    consumptionM3: 19.5,
    source: 'Rede Pública',
    previousPeriodM3: 21.0,
    costBRL: 243.75,
    targetM3: 20.0,
    alertStatus: 'Normal'
  }
];

export const initialEnergyRecords: EnergyRecord[] = [
  {
    id: 'nrg-01',
    date: '2026-06',
    monthName: 'Junho',
    facilityUnit: 'Matriz São Paulo',
    consumptionKWh: 11800,
    source: 'Solar Fotovoltaica',
    previousPeriodKWh: 11400,
    costBRL: 8260.0,
    targetKWh: 11500,
    efficiencyRating: 'A+'
  },
  {
    id: 'nrg-02',
    date: '2026-06',
    monthName: 'Junho',
    facilityUnit: 'Unidade Campinas',
    consumptionKWh: 8950,
    source: 'Rede Elétrica (Grid)',
    previousPeriodKWh: 8700,
    costBRL: 6265.0,
    targetKWh: 9000,
    efficiencyRating: 'A'
  },
  {
    id: 'nrg-03',
    date: '2026-06',
    monthName: 'Junho',
    facilityUnit: 'CD Curitiba',
    consumptionKWh: 3900,
    source: 'Mercado Livre',
    previousPeriodKWh: 3800,
    costBRL: 2730.0,
    targetKWh: 4000,
    efficiencyRating: 'A+'
  }
];

export const monthlyEvolutionData = [
  { month: 'Jan', agua: 142.0, energia: 25.8, residuos: 2.95, co2: 21.4, score: 76 },
  { month: 'Fev', agua: 138.2, energia: 25.1, residuos: 2.82, co2: 20.8, score: 78 },
  { month: 'Mar', agua: 134.0, energia: 24.9, residuos: 2.68, co2: 19.9, score: 79 },
  { month: 'Abr', agua: 131.5, energia: 24.2, residuos: 2.58, co2: 19.3, score: 80 },
  { month: 'Mai', agua: 129.8, energia: 23.9, residuos: 2.51, co2: 18.9, score: 81 },
  { month: 'Jun', agua: 128.5, energia: 24.65, residuos: 2.45, co2: 18.6, score: 82 },
];

export const waterMonthlyDetailed = [
  { month: 'Jan', total: 142.0, matriz: 72.0, campinas: 48.0, curitiba: 22.0, meta: 135.0 },
  { month: 'Fev', total: 138.2, matriz: 70.0, campinas: 47.0, curitiba: 21.2, meta: 135.0 },
  { month: 'Mar', total: 134.0, matriz: 68.5, campinas: 45.0, curitiba: 20.5, meta: 130.0 },
  { month: 'Abr', total: 131.5, matriz: 67.0, campinas: 44.5, curitiba: 20.0, meta: 130.0 },
  { month: 'Mai', total: 129.8, matriz: 66.0, campinas: 44.0, curitiba: 19.8, meta: 125.0 },
  { month: 'Jun', total: 128.5, matriz: 65.2, campinas: 43.8, curitiba: 19.5, meta: 125.0 },
];

export const energyMonthlyDetailed = [
  { month: 'Jan', total: 25800, matriz: 12500, campinas: 9400, curitiba: 3900, solar: 5200, grid: 20600, custo: 18060 },
  { month: 'Fev', total: 25100, matriz: 12200, campinas: 9100, curitiba: 3800, solar: 5800, grid: 19300, custo: 17570 },
  { month: 'Mar', total: 24900, matriz: 12000, campinas: 9000, curitiba: 3900, solar: 6100, grid: 18800, custo: 17430 },
  { month: 'Abr', total: 24200, matriz: 11600, campinas: 8800, curitiba: 3800, solar: 6500, grid: 17700, custo: 16940 },
  { month: 'Mai', total: 23900, matriz: 11400, campinas: 8700, curitiba: 3800, solar: 6800, grid: 17100, custo: 16730 },
  { month: 'Jun', total: 24650, matriz: 11800, campinas: 8950, curitiba: 3900, solar: 7200, grid: 17450, custo: 17255 },
];

export const wasteCategoryDistribution = [
  { name: 'Papel e Papelão', value: 42, color: '#168447' },
  { name: 'Plásticos (PET/PEAD)', value: 28, color: '#0B5D35' },
  { name: 'Orgânico', value: 16, color: '#4ADE80' },
  { name: 'Metais / Sucata', value: 9, color: '#059669' },
  { name: 'Classe I (Perigosos)', value: 5, color: '#D97706' },
];

export const co2EmissionsBreakdown = [
  { name: 'Escopo 1 (Combustíveis & Frota)', value: 32, tons: 5.95, color: '#0B5D35' },
  { name: 'Escopo 2 (Eletricidade Adquirida)', value: 48, tons: 8.93, color: '#168447' },
  { name: 'Escopo 3 (Cadeia de Suprimentos & Logística)', value: 20, tons: 3.72, color: '#34D399' },
];

export const environmentalTargets: EnvironmentalTarget[] = [
  {
    id: 'tar-1',
    title: 'Redução no Consumo de Água',
    indicator: 'Consumo Global m³/mês',
    currentValue: 128.5,
    targetValue: 120.0,
    unit: 'm³',
    progressPercent: 88,
    deadlineYear: 2026,
    status: 'Excelente'
  },
  {
    id: 'tar-2',
    title: 'Autogeração Solar e Energia Limpa',
    indicator: '% Matriz Renovável In-loco',
    currentValue: 29.2,
    targetValue: 35.0,
    unit: '%',
    progressPercent: 83,
    deadlineYear: 2026,
    status: 'No Prazo'
  },
  {
    id: 'tar-3',
    title: 'Índice de Aterro Zero (Desvio de Resíduos)',
    indicator: '% Resíduos Valorizados/Reciclados',
    currentValue: 91.4,
    targetValue: 95.0,
    unit: '%',
    progressPercent: 96,
    deadlineYear: 2026,
    status: 'Excelente'
  },
  {
    id: 'tar-4',
    title: 'Descarbonização e Redução de CO₂',
    indicator: 'Emissões Totais tCO₂e/mês',
    currentValue: 18.6,
    targetValue: 15.0,
    unit: 'tCO₂e',
    progressPercent: 78,
    deadlineYear: 2027,
    status: 'No Prazo'
  }
];

export const initialProjects: EnvironmentalProject[] = [
  {
    id: 'proj-01',
    name: 'Reflorestamento de Mata Ciliar e Corredor Ecológico',
    category: 'Reflorestamento',
    description: 'Plantio de 2.500 mudas nativas da Mata Atlântica para proteção de nascentes na região do entorno da unidade de produção.',
    responsible: 'Dra. Gabriela Antunes',
    startDate: '2026-01-15',
    endDate: '2026-11-30',
    status: 'Em andamento',
    progress: 68,
    environmentalImpact: '1.700 mudas plantadas | Absorção estimada de 28 tCO₂/ano',
    budgetBRL: 85000
  },
  {
    id: 'proj-02',
    name: 'Programa Aterro Zero e Logística Reversa de Embalagens',
    category: 'Reciclagem',
    description: 'Implementação de segregação inteligente nas linhas de produção e parceria com cooperativas certificadas para 100% de reaproveitamento.',
    responsible: 'Lucas Santos',
    startDate: '2026-02-01',
    endDate: '2026-08-31',
    status: 'Em andamento',
    progress: 92,
    environmentalImpact: 'Desvio de 18,4 toneladas de resíduos de aterros industriais',
    budgetBRL: 42000
  },
  {
    id: 'proj-03',
    name: 'Eficiência Hídrica e Captação de Água Pluvial',
    category: 'Conservação de Recursos',
    description: 'Instalação de cisterna modular de 50.000 litros para reuso em sanitários, irrigação de áreas verdes e limpeza industrial.',
    responsible: 'Eng. Mariana Silva',
    startDate: '2026-03-10',
    endDate: '2026-09-15',
    status: 'Em andamento',
    progress: 75,
    environmentalImpact: 'Economia de 35 m³/mês de água potável da concessionária',
    budgetBRL: 63000
  },
  {
    id: 'proj-04',
    name: 'Migração para Energia Solar Fotovoltaica na Matriz',
    category: 'Redução de Emissões',
    description: 'Instalação de 180 módulos solares na cobertura do galpão de expedição da Matriz São Paulo.',
    responsible: 'Carlos Eduardo',
    startDate: '2025-10-01',
    endDate: '2026-04-30',
    status: 'Concluído',
    progress: 100,
    environmentalImpact: 'Geração limpa de 7.200 kWh/mês e redução de 4,2 tCO₂/mês',
    budgetBRL: 195000
  },
  {
    id: 'proj-05',
    name: 'Capacitação em ESG e Educação Ambiental Corporativa',
    category: 'Educação Ambiental',
    description: 'Workshops mensais e gamificação para 420 colaboradores sobre consumo consciente, triagem de resíduos e carbono neutro.',
    responsible: 'Beatriz Lima',
    startDate: '2026-01-10',
    endDate: '2026-12-15',
    status: 'Em andamento',
    progress: 54,
    environmentalImpact: '320 colaboradores capacitados | Redução de 22% de resíduos de refeitório',
    budgetBRL: 25000
  },
  {
    id: 'proj-06',
    name: 'Restauração e Conservação de Solo Degradado',
    category: 'Recuperação de Áreas',
    description: 'Aplicação de técnicas de bioengenharia de solos e contenção de encostas na faixa limítrofe do Centro de Distribuição.',
    responsible: 'Dra. Gabriela Antunes',
    startDate: '2026-07-01',
    endDate: '2027-02-28',
    status: 'Planejado',
    progress: 15,
    environmentalImpact: 'Prevenção de assoreamento em 1,4 km de curso d’água',
    budgetBRL: 48000
  }
];

export const legislationData: LegislationItem[] = [
  {
    id: 'leg-01',
    category: 'Licenciamento Ambiental',
    title: 'Renovação da Licença de Operação (LO) - Matriz SP',
    code: 'CETESB / LO-2026/0412',
    issuingBody: 'CETESB / Estadual',
    summary: 'Requisitos de condicionantes operacionais, controle de efluentes, plano de gerenciamento de riscos e relatórios periódicos.',
    requirement: 'Envio trimestral de laudos de monitoramento hidrológico e emissões.',
    status: 'Conforme',
    deadline: '15/04/2027'
  },
  {
    id: 'leg-02',
    category: 'Resíduos Sólidos',
    title: 'Plano de Gerenciamento de Resíduos Sólidos (PGRS) e MTR Digital',
    code: 'Lei Federal 12.305 (PNRS)',
    issuingBody: 'SINIR / Federal',
    summary: 'Emissão eletrônica de Manifesto de Transporte de Resíduos (MTR) e envio do Relatório Anual de Destinação Final.',
    requirement: '100% de rastreabilidade de cargas destinadas a reciclagem e coprocessamento.',
    status: 'Conforme',
    deadline: '31/12/2026'
  },
  {
    id: 'leg-03',
    category: 'Recursos Hídricos',
    title: 'Outorga de Captação Subterrânea e Lançamento de Efluentes',
    code: 'DAEE / Portaria 1.214',
    issuingBody: 'DAEE / ANA',
    summary: 'Monitoramento contínuo de vazão, teste de potabilidade trimestral e laudos laboratoriais de conformidade de efluentes tratados.',
    requirement: 'Medição diária de vazão por telemetria e renovação de laudos bacteriológicos.',
    status: 'Em Renovação',
    deadline: '30/09/2026'
  },
  {
    id: 'leg-04',
    category: 'Emissões Atmosféricas',
    title: 'Inventário Corporativo de Emissões GEE (Protocolo GHG)',
    code: 'Resolução CONAMA 491/2018',
    issuingBody: 'CONAMA / MMA',
    summary: 'Auditoria de fontes de combustão estacionária, frota veicular e consumo de energia elétrica para relatório anual de carbono.',
    requirement: 'Inventário anual de gases de efeito estufa para auditoria de terceira parte.',
    status: 'Conforme',
    deadline: '31/10/2026'
  },
  {
    id: 'leg-05',
    category: 'Áreas Protegidas e Vegetação',
    title: 'Cadastro Ambiental Rural (CAR) e Preservação Permanente (APP)',
    code: 'Lei 12.651 (Código Florestal)',
    issuingBody: 'SICAR / Federal',
    summary: 'Manutenção das faixas de servidão ecológica, reflorestamento de bordas e demarcação georreferenciada.',
    requirement: 'Manutenção da cerca de isolamento da Área de Preservação Permanente.',
    status: 'Conforme',
    deadline: '20/01/2027'
  },
  {
    id: 'leg-06',
    category: 'Obrigações e Cadastros',
    title: 'Relatório de Atividades Potencialmente Poluidoras (CTF/IBAMA)',
    code: 'RAPP / IBAMA',
    issuingBody: 'IBAMA / Federal',
    summary: 'Preenchimento do relatório anual cadastral no Sistema Nacional de Informações Ambientais com comprovantes de taxas pagas.',
    requirement: 'Certificado de Regularidade CTF/APP ativo e quitação trimestral TCFA.',
    status: 'Conforme',
    deadline: '31/03/2027'
  }
];

export const solutionsData = [
  {
    id: 'residuos',
    title: 'Gestão de Resíduos',
    iconName: 'Recycle',
    tagline: 'Economia circular e controle rastreável ponta a ponta',
    description: 'Controle o ciclo completo dos resíduos, do gerenciamento à destinação final.',
    details: [
      'Inventário completo de resíduos Classe I, Classe II e Recicláveis.',
      'Geração e controle automático de MTR Digital e Certificados de Destinação Final (CDF).',
      'Métricas de índice de reciclagem e metas de Aterro Zero em tempo real.',
      'Rastreabilidade total das transportadoras e cooperativas parceiras.'
    ],
    highlightMetric: '91.4% de resíduos reciclados e valorizados',
    badge: 'Conformidade PGRS'
  },
  {
    id: 'agua',
    title: 'Gestão de Água',
    iconName: 'Droplets',
    tagline: 'Eficiência hídrica, detecção de perdas e reuso inteligente',
    description: 'Monitore o consumo, identifique desperdícios e reduza custos.',
    details: [
      'Telemetria de consumo diário e mensal por setor ou hidrômetro.',
      'Detecção preditiva de vazamentos e anomalias de pressão.',
      'Gestão de captação de água pluvial, reuso e conformidade de ETEs.',
      'Benchmarking por metro quadrado e por unidade de produto fabricado.'
    ],
    highlightMetric: '-8.4% no consumo em relação ao mês anterior',
    badge: 'Economia Hídrica'
  },
  {
    id: 'energia',
    title: 'Gestão de Energia',
    iconName: 'Zap',
    tagline: 'Descarbonização e redução de custos da matriz elétrica',
    description: 'Acompanhe o consumo energético e aumente a eficiência.',
    details: [
      'Monitoramento de consumo em kWh e custos integrados em R$.',
      'Acompanhamento de usinas solares fotovoltaicas in-loco.',
      'Gestão de faturas no Mercado Livre de Energia e contratos PPA.',
      'Cálculo automatizado do fator de emissão do Sistema Interligado Nacional (SIN).'
    ],
    highlightMetric: '7.200 kWh/mês autogerados por energia solar',
    badge: 'Eficiência Energética'
  },
  {
    id: 'projetos',
    title: 'Projetos Ambientais',
    iconName: 'Sprout',
    tagline: 'Planejamento e mensuração de impacto socioambiental',
    description: 'Planeje, registre e acompanhe suas ações e projetos ambientais.',
    details: [
      'Cronogramas, orçamentos e marcos de entrega de projetos sustentáveis.',
      'Cálculo de retorno sobre investimento socioambiental (S-ROI).',
      'Galeria de fotos de campo, evidências e relatórios de plantio.',
      'Engajamento de equipes e voluntariado corporativo integrado.'
    ],
    highlightMetric: '+500 projetos monitorados e entregues',
    badge: 'Impacto Real'
  },
  {
    id: 'relatorios',
    title: 'Relatórios e Indicadores',
    iconName: 'BarChart3',
    tagline: 'Relatórios alinhados aos padrões GRI, ESG e SASB',
    description: 'Gere relatórios personalizados e acompanhe seus resultados.',
    details: [
      'Exportação instantânea para PDF executivo e planilhas em Excel/CSV.',
      'Painéis executivos prontos para auditorias e reuniões de diretoria.',
      'Indicadores GRI (Global Reporting Initiative) pré-configurados.',
      'Histórico de auditoria completo para investidores e certificações ISO 14001.'
    ],
    highlightMetric: 'Relatórios gerados em menos de 10 segundos',
    badge: 'Padrão ESG / GRI'
  },
  {
    id: 'legislacao',
    title: 'Legislação Ambiental',
    iconName: 'Scale',
    tagline: 'Segurança jurídica, prevenção de multas e alertas de prazos',
    description: 'Fique por dentro das exigências legais e evite riscos e multas.',
    details: [
      'Matriz de requisitos legais federais, estaduais e municipais.',
      'Alertas automáticos de vencimento de licenças de operação e outorgas.',
      'Atribuição de responsáveis e planos de ação para condicionantes.',
      'Evidências digitais anexadas para fácil apresentação a órgãos fiscalizadores.'
    ],
    highlightMetric: '100% de controle das licenças e condicionantes',
    badge: 'Zero Risco de Multas'
  }
];

export const benefitsData = [
  {
    id: 'centralizacao',
    title: 'Centralização',
    description: 'Todos os seus dados ambientais organizados em um único lugar.',
    iconName: 'Layers',
    color: 'bg-emerald-50 text-emerald-700 border-emerald-200'
  },
  {
    id: 'inteligencia',
    title: 'Inteligência de dados',
    description: 'Transforme dados ambientais em informações para decisões melhores.',
    iconName: 'Cpu',
    color: 'bg-emerald-50 text-emerald-700 border-emerald-200'
  },
  {
    id: 'conformidade',
    title: 'Conformidade',
    description: 'Tenha maior controle sobre requisitos e obrigações ambientais.',
    iconName: 'ShieldCheck',
    color: 'bg-emerald-50 text-emerald-700 border-emerald-200'
  },
  {
    id: 'custos',
    title: 'Redução de custos',
    description: 'Identifique desperdícios e oportunidades de eficiência.',
    iconName: 'TrendingDown',
    color: 'bg-emerald-50 text-emerald-700 border-emerald-200'
  }
];

export const howItWorksSteps = [
  {
    number: '01',
    title: 'Cadastre',
    description: 'Cadastre sua empresa, unidades e indicadores.',
    iconName: 'Building2'
  },
  {
    number: '02',
    title: 'Monitore',
    description: 'Registre e acompanhe seus dados ambientais.',
    iconName: 'Activity'
  },
  {
    number: '03',
    title: 'Analise',
    description: 'Visualize gráficos, metas e oportunidades de melhoria.',
    iconName: 'PieChart'
  },
  {
    number: '04',
    title: 'Evolua',
    description: 'Tome decisões e acompanhe os resultados.',
    iconName: 'Award'
  }
];
