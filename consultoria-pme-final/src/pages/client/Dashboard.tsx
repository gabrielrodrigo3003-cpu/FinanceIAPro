import { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { db } from '../../services/firebase/config';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, DollarSign, Target, AlertCircle, LogOut, Award } from 'lucide-react';
import { formatCurrency, formatPercent } from '../../utils/formatters';
import { PROFESSIONALIZATION_LEVELS } from '../../utils/constants';
import { Assessment, FinancialIndicators, Client } from '../../types';

export default function ClientDashboard() {
  const { user, signOut } = useAuth();
  const [clientData, setClientData] = useState<Client | null>(null);
  const [assessment, setAssessment] = useState<Assessment | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadClientData();
  }, [user]);

  const loadClientData = async () => {
    if (!user) return;
    try {
      const clientQuery = query(collection(db, 'clients'), where('userId', '==', user.uid));
      const clientSnapshot = await getDocs(clientQuery);
      if (!clientSnapshot.empty) {
        const client = { id: clientSnapshot.docs[0].id, ...clientSnapshot.docs[0].data() } as Client;
        setClientData(client);

        const assessmentQuery = query(collection(db, 'assessments'), where('clientId', '==', client.id));
        const assessmentSnapshot = await getDocs(assessmentQuery);
        if (!assessmentSnapshot.empty) {
          setAssessment({ id: assessmentSnapshot.docs[0].id, ...assessmentSnapshot.docs[0].data() } as Assessment);
        }
      }
    } catch (error) {
      console.error('Error loading client data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!clientData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <AlertCircle className="mx-auto mb-4 text-yellow-600" size={48} />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Aguardando Configuração</h2>
          <p className="text-gray-600 mb-4">Seu consultor ainda não configurou seu perfil.</p>
          <button onClick={signOut} className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            Sair
          </button>
        </div>
      </div>
    );
  }

  const indicators = assessment?.indicators;
  const levelInfo = PROFESSIONALIZATION_LEVELS[clientData.professionalizationLevel];

  const indicatorCards = indicators ? [
    { label: 'Margem Líquida', value: formatPercent(indicators.netMargin), icon: TrendingUp, color: 'blue' },
    { label: 'ROE', value: formatPercent(indicators.roe), icon: TrendingUp, color: 'green' },
    { label: 'ROA', value: formatPercent(indicators.roa), icon: TrendingUp, color: 'purple' },
    { label: 'EBITDA', value: formatCurrency(indicators.ebitda), icon: DollarSign, color: 'indigo' },
    { label: 'Liquidez Corrente', value: indicators.currentRatio.toFixed(2), icon: Target, color: 'cyan' },
    { label: 'Endividamento', value: formatPercent(indicators.debtRatio), icon: AlertCircle, color: 'red' }
  ] : [];

  const profitabilityData = indicators ? [
    { name: 'Margem Líquida', value: indicators.netMargin },
    { name: 'Margem Operacional', value: indicators.operatingMargin },
    { name: 'ROE', value: indicators.roe },
    { name: 'ROA', value: indicators.roa }
  ] : [];

  const liquidityData = indicators ? [
    { name: 'Liquidez Corrente', value: indicators.currentRatio },
    { name: 'Liquidez Seca', value: indicators.quickRatio }
  ] : [];

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-xl font-bold text-gray-900">{clientData.companyName}</h1>
            <p className="text-sm text-gray-600">Dashboard Financeiro</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm text-gray-600">{clientData.contactName}</p>
              <p className="text-xs text-gray-500">{user?.email}</p>
            </div>
            <button onClick={signOut} className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg">
              <LogOut size={18} />
              Sair
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl p-6 text-white mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2">Nível de Profissionalização</h2>
              <p className="text-blue-100">{levelInfo.description}</p>
            </div>
            <div className="text-center">
              <Award size={64} className="mx-auto mb-2" />
              <div className="text-4xl font-bold">{levelInfo.label}</div>
              <div className="text-blue-200 text-sm mt-1">Score: {clientData.assessmentScore.toFixed(1)}%</div>
            </div>
          </div>
        </div>

        {indicators && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {indicatorCards.map((card, idx) => (
                <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border">
                  <div className="flex items-center justify-between mb-2">
                    <card.icon className={`text-${card.color}-600`} size={24} />
                    <span className="text-2xl font-bold text-gray-900">{card.value}</span>
                  </div>
                  <p className="text-gray-600 text-sm">{card.label}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <div className="bg-white p-6 rounded-xl shadow-sm border">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Indicadores de Rentabilidade</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={profitabilityData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
                    <YAxis />
                    <Tooltip formatter={(value: number) => `${value.toFixed(2)}%`} />
                    <Bar dataKey="value" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Indicadores de Liquidez</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={liquidityData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip formatter={(value: number) => value.toFixed(2)} />
                    <Bar dataKey="value" fill="#10b981" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-xl shadow-sm border">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Indicadores Operacionais</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                    <span className="text-gray-700 font-medium">Capital de Giro</span>
                    <span className="text-lg font-bold text-gray-900">{formatCurrency(indicators.workingCapital)}</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                    <span className="text-gray-700 font-medium">PMRV (dias)</span>
                    <span className="text-lg font-bold text-gray-900">{indicators.pmrv.toFixed(0)}</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                    <span className="text-gray-700 font-medium">PMPF (dias)</span>
                    <span className="text-lg font-bold text-gray-900">{indicators.pmpf.toFixed(0)}</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                    <span className="text-gray-700 font-medium">Ponto de Equilíbrio</span>
                    <span className="text-lg font-bold text-gray-900">{formatCurrency(indicators.breakEven)}</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                    <span className="text-gray-700 font-medium">Ticket Médio</span>
                    <span className="text-lg font-bold text-gray-900">{formatCurrency(indicators.averageTicket)}</span>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Insights e Recomendações</h3>
                <div className="space-y-4">
                  {indicators.netMargin > 10 && (
                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-start gap-3">
                        <TrendingUp className="text-green-600 mt-1" size={20} />
                        <div>
                          <p className="font-semibold text-green-900">Excelente Margem de Lucro</p>
                          <p className="text-sm text-green-700">Sua margem líquida de {formatPercent(indicators.netMargin)} está acima da média do setor.</p>
                        </div>
                      </div>
                    </div>
                  )}
                  {indicators.currentRatio < 1 && (
                    <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="text-red-600 mt-1" size={20} />
                        <div>
                          <p className="font-semibold text-red-900">Atenção: Liquidez Baixa</p>
                          <p className="text-sm text-red-700">Liquidez corrente de {indicators.currentRatio.toFixed(2)} indica dificuldade em pagar obrigações de curto prazo.</p>
                        </div>
                      </div>
                    </div>
                  )}
                  {indicators.debtRatio > 50 && (
                    <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="text-yellow-600 mt-1" size={20} />
                        <div>
                          <p className="font-semibold text-yellow-900">Endividamento Elevado</p>
                          <p className="text-sm text-yellow-700">Índice de {formatPercent(indicators.debtRatio)} requer atenção. Considere reduzir dívidas.</p>
                        </div>
                      </div>
                    </div>
                  )}
                  {indicators.pmrv > 45 && (
                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <div className="flex items-start gap-3">
                        <Target className="text-blue-600 mt-1" size={20} />
                        <div>
                          <p className="font-semibold text-blue-900">Melhore o Recebimento</p>
                          <p className="text-sm text-blue-700">PMRV de {indicators.pmrv.toFixed(0)} dias é alto. Revise políticas de crédito.</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </>
        )}

        {!indicators && (
          <div className="bg-white p-12 rounded-xl shadow-sm border text-center">
            <AlertCircle className="mx-auto mb-4 text-gray-400" size={64} />
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Dados Financeiros Pendentes</h3>
            <p className="text-gray-600">Seu consultor ainda não inseriu seus dados financeiros. Entre em contato para agendar uma análise.</p>
          </div>
        )}
      </div>
    </div>
  );
}
