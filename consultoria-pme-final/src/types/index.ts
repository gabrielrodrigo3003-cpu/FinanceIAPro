export interface Consultant {
  id: string;
  userId: string;
  name: string;
  email: string;
  phone: string;
  createdAt: Date;
}

export interface Client {
  id: string;
  consultantId: string;
  userId?: string;
  companyName: string;
  cnpj: string;
  sector: string;
  size: 'small' | 'medium';
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  professionalizationLevel: 1 | 2 | 3;
  assessmentScore: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Assessment {
  id: string;
  clientId: string;
  projectId: string;
  questionnaire: {
    financialControl: number;
    cashFlow: number;
    costs: number;
    pricing: number;
    separation: number;
    credit: number;
    planning: number;
  };
  totalScore: number;
  professionalizationLevel: 1 | 2 | 3;
  financialData: FinancialData;
  indicators: FinancialIndicators;
  createdAt: Date;
}

export interface FinancialData {
  revenue: number;
  fixedExpenses: number;
  variableExpenses: number;
  assets: number;
  liabilities: number;
  cashFlow: number;
  accountsReceivable: number;
  accountsPayable: number;
  inventory: number;
  depreciation: number;
  amortization: number;
  numberOfSales: number;
}

export interface FinancialIndicators {
  netMargin: number;
  operatingMargin: number;
  roe: number;
  roa: number;
  ebitda: number;
  currentRatio: number;
  quickRatio: number;
  debtRatio: number;
  debtComposition: number;
  workingCapital: number;
  pmrv: number;
  pmpf: number;
  breakEven: number;
  averageTicket: number;
  netProfit: number;
}

export interface Goal {
  id: string;
  clientId: string;
  month: string;
  revenueGoal: number;
  profitGoal: number;
  marginGoal: number;
  expensesLimit: number;
  cashFlowMin: number;
}

export interface CashFlowEntry {
  id: string;
  clientId: string;
  date: Date;
  type: 'in' | 'out';
  category: string;
  description: string;
  amount: number;
}

export interface ActionPlan {
  id: string;
  clientId: string;
  projectId: string;
  objective: string;
  actions: Action[];
  createdAt: Date;
}

export interface Action {
  id: string;
  description: string;
  responsible: string;
  deadline: Date;
  status: 'pending' | 'in_progress' | 'completed';
  priority: 'low' | 'medium' | 'high';
}

export interface Meeting {
  id: string;
  clientId: string;
  consultantId: string;
  projectId: string;
  date: Date;
  duration: number;
  type: string;
  agenda: string;
  minutes: string;
  decisions: string[];
}

export interface Document {
  id: string;
  clientId: string;
  projectId: string;
  name: string;
  type: string;
  fileUrl: string;
  visibility: 'consultant_only' | 'client_only' | 'both';
  uploadedAt: Date;
}

export interface Project {
  id: string;
  consultantId: string;
  clientId: string;
  name: string;
  status: 'active' | 'completed' | 'paused';
  startDate: Date;
  endDate?: Date;
}
