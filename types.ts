export type PageType = 
  | 'home' 
  | 'solutions' 
  | 'dashboard' 
  | 'waste' 
  | 'water' 
  | 'energy' 
  | 'projects' 
  | 'reports' 
  | 'legislation' 
  | 'about' 
  | 'contact' 
  | 'login';

export type DashboardSection = 
  | 'overview' 
  | 'water' 
  | 'energy' 
  | 'waste' 
  | 'emissions' 
  | 'projects' 
  | 'indicators' 
  | 'reports' 
  | 'legislation' 
  | 'settings';

export type ReportType = 'geral' | 'residuos' | 'agua' | 'energia' | 'emissoes';

export interface WasteRecord {
  id: string;
  type: string; // e.g. Papelão, Plástico PET, Resíduo Orgânico, Lâmpadas Fluorescentes
  category: 'Reciclável' | 'Orgânico' | 'Perigoso (Classe I)' | 'Não Reciclável (Classe II)';
  quantity: number;
  unitMeasurement: 'kg' | 'ton';
  facilityUnit: string; // e.g. Matriz São Paulo, Unidade Campinas, CD Curitiba
  date: string;
  origin: string; // e.g. Produção, Refeitório, Escritório, Manutenção
  destination: string; // e.g. Cooperativa Verde, Coprocessamento, Compostagem
  responsible: string;
  status: 'Destinado' | 'Armazenado' | 'Em Trânsito';
}

export interface WaterRecord {
  id: string;
  date: string; // e.g. 2026-06
  monthName: string;
  facilityUnit: string;
  consumptionM3: number;
  source: 'Rede Pública' | 'Reuso / Chuva' | 'Poço Artesiano';
  previousPeriodM3: number;
  costBRL: number;
  targetM3: number;
  alertStatus: 'Normal' | 'Atenção' | 'Consumo Elevado';
}

export interface EnergyRecord {
  id: string;
  date: string;
  monthName: string;
  facilityUnit: string;
  consumptionKWh: number;
  source: 'Rede Elétrica (Grid)' | 'Solar Fotovoltaica' | 'Mercado Livre';
  previousPeriodKWh: number;
  costBRL: number;
  targetKWh: number;
  efficiencyRating: 'A+' | 'A' | 'B' | 'C';
}

export interface EnvironmentalProject {
  id: string;
  name: string;
  category: 'Reflorestamento' | 'Reciclagem' | 'Educação Ambiental' | 'Redução de Emissões' | 'Recuperação de Áreas' | 'Conservação de Recursos';
  description: string;
  responsible: string;
  startDate: string;
  endDate: string;
  status: 'Planejado' | 'Em andamento' | 'Concluído';
  progress: number; // 0 - 100
  environmentalImpact: string; // e.g. -45 ton CO2/ano, 1.200 mudas plantadas
  budgetBRL?: number;
}

export interface LegislationItem {
  id: string;
  category: string;
  title: string;
  code: string;
  issuingBody: string;
  scope?: 'Federal' | 'Estadual' | 'Municipal';
  summary: string;
  requirement: string;
  status: 'Conforme' | 'Em Renovação' | 'Atenção';
  deadline: string;
}

export interface EnvironmentalTarget {
  id: string;
  title: string;
  indicator: string;
  currentValue: number;
  targetValue: number;
  unit: string;
  progressPercent: number;
  deadlineYear: number;
  status: 'No Prazo' | 'Excelente' | 'Atenção';
}

export interface ContactMessage {
  name: string;
  company: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}
