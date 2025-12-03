export const PROFESSIONALIZATION_LEVELS = {
  1: { label: 'Incipiente', color: 'red', description: 'Controles básicos ou inexistentes' },
  2: { label: 'Moderada', color: 'yellow', description: 'Alguns processos, mas inconsistentes' },
  3: { label: 'Profissional', color: 'green', description: 'Processos estruturados e sistemáticos' }
};

export const ASSESSMENT_DIMENSIONS = [
  { key: 'financialControl', label: 'Controle Financeiro' },
  { key: 'cashFlow', label: 'Fluxo de Caixa' },
  { key: 'costs', label: 'Gestão de Custos' },
  { key: 'pricing', label: 'Precificação' },
  { key: 'separation', label: 'Separação PF/PJ' },
  { key: 'credit', label: 'Gestão de Crédito' },
  { key: 'planning', label: 'Planejamento' }
];

export const CASH_FLOW_CATEGORIES = {
  in: ['Vendas à vista', 'Recebimentos a prazo', 'Empréstimos', 'Outras entradas'],
  out: ['Fornecedores', 'Folha', 'Impostos', 'Despesas operacionais', 'Amortização', 'Juros', 'Outras saídas']
};
