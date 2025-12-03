import { FinancialData, FinancialIndicators } from '../types';

export function calculateIndicators(data: FinancialData): FinancialIndicators {
  const netProfit = data.revenue - data.fixedExpenses - data.variableExpenses;
  const totalExpenses = data.fixedExpenses + data.variableExpenses;
  const equity = data.assets - data.liabilities;
  const currentAssets = data.accountsReceivable + data.inventory + data.cashFlow;
  const currentLiabilities = data.accountsPayable;

  return {
    netProfit,
    netMargin: data.revenue > 0 ? (netProfit / data.revenue) * 100 : 0,
    operatingMargin: data.revenue > 0 ? ((data.revenue - totalExpenses) / data.revenue) * 100 : 0,
    roe: equity > 0 ? ((netProfit * 12) / equity) * 100 : 0,
    roa: data.assets > 0 ? ((netProfit * 12) / data.assets) * 100 : 0,
    ebitda: netProfit + data.depreciation + data.amortization,
    currentRatio: currentLiabilities > 0 ? currentAssets / currentLiabilities : 0,
    quickRatio: currentLiabilities > 0 ? (currentAssets - data.inventory) / currentLiabilities : 0,
    debtRatio: data.assets > 0 ? (data.liabilities / data.assets) * 100 : 0,
    debtComposition: data.liabilities > 0 ? (currentLiabilities / data.liabilities) * 100 : 0,
    workingCapital: currentAssets - currentLiabilities,
    pmrv: data.revenue > 0 ? (data.accountsReceivable / data.revenue) * 30 : 0,
    pmpf: totalExpenses > 0 ? (data.accountsPayable / totalExpenses) * 30 : 0,
    breakEven: data.variableExpenses < data.revenue ? data.fixedExpenses / (1 - (data.variableExpenses / data.revenue)) : 0,
    averageTicket: data.numberOfSales > 0 ? data.revenue / data.numberOfSales : 0
  };
}

export function calculateAssessmentScore(questionnaire: any): number {
  const values = Object.values(questionnaire) as number[];
  const sum = values.reduce((a, b) => a + b, 0);
  return (sum / (values.length * 4)) * 100;
}

export function getProfessionalizationLevel(score: number): 1 | 2 | 3 {
  if (score <= 40) return 1;
  if (score <= 70) return 2;
  return 3;
}
