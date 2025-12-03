import { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { db } from '../../services/firebase/config';
import { collection, query, where, getDocs, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore';
import { BarChart3, Users, TrendingUp, AlertCircle, Plus, LogOut, FileText, Target, DollarSign } from 'lucide-react';
import { formatCurrency, formatPercent } from '../../utils/formatters';
import { calculateIndicators, calculateAssessmentScore, getProfessionalizationLevel } from '../../utils/calculations';
import { Client, Assessment, FinancialData } from '../../types';

export default function ConsultantDashboard() {
  const { user, signOut } = useAuth();
  const [clients, setClients] = useState<Client[]>([]);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [showClientForm, setShowClientForm] = useState(false);
  const [showAssessmentForm, setShowAssessmentForm] = useState(false);
  const [showFinancialForm, setShowFinancialForm] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadClients();
  }, [user]);

  const loadClients = async () => {
    if (!user) return;
    try {
      const q = query(collection(db, 'clients'), where('consultantId', '==', user.uid));
      const snapshot = await getDocs(q);
      const clientsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data(), createdAt: doc.data().createdAt?.toDate(), updatedAt: doc.data().updatedAt?.toDate() })) as Client[];
      setClients(clientsData);
    } catch (error) {
      console.error('Error loading clients:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddClient = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    try {
      await addDoc(collection(db, 'clients'), {
        consultantId: user?.uid,
        companyName: formData.get('companyName'),
        cnpj: formData.get('cnpj'),
        sector: formData.get('sector'),
        size: formData.get('size'),
        contactName: formData.get('contactName'),
        contactEmail: formData.get('contactEmail'),
        contactPhone: formData.get('contactPhone'),
        professionalizationLevel: 1,
        assessmentScore: 0,
        createdAt: new Date(),
        updatedAt: new Date()
      });
      setShowClientForm(false);
      loadClients();
    } catch (error) {
      console.error('Error adding client:', error);
    }
  };

  const handleSaveAssessment = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedClient) return;
    const formData = new FormData(e.currentTarget);
    const questionnaire = {
      financialControl: Number(formData.get('financialControl')),
      cashFlow: Number(formData.get('cashFlow')),
      costs: Number(formData.get('costs')),
      pricing: Number(formData.get('pricing')),
      separation: Number(formData.get('separation')),
      credit: Number(formData.get('credit')),
      planning: Number(formData.get('planning'))
    };
    const totalScore = calculateAssessmentScore(questionnaire);
    const level = getProfessionalizationLevel(totalScore);

    try {
      await addDoc(collection(db, 'assessments'), {
        clientId: selectedClient.id,
        projectId: 'default',
        questionnaire,
        totalScore,
        professionalizationLevel: level,
        financialData: {},
        indicators: {},
        createdAt: new Date()
      });
      await updateDoc(doc(db, 'clients', selectedClient.id), {
        assessmentScore: totalScore,
        professionalizationLevel: level,
        updatedAt: new Date()
      });
      setShowAssessmentForm(false);
      loadClients();
    } catch (error) {
      console.error('Error saving assessment:', error);
    }
  };

  const handleSaveFinancialData = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedClient) return;
    const formData = new FormData(e.currentTarget);
    const financialData: FinancialData = {
      revenue: Number(formData.get('revenue')),
      fixedExpenses: Number(formData.get('fixedExpenses')),
      variableExpenses: Number(formData.get('variableExpenses')),
      assets: Number(formData.get('assets')),
      liabilities: Number(formData.get('liabilities')),
      cashFlow: Number(formData.get('cashFlow')),
      accountsReceivable: Number(formData.get('accountsReceivable')),
      accountsPayable: Number(formData.get('accountsPayable')),
      inventory: Number(formData.get('inventory')),
      depreciation: Number(formData.get('depreciation')),
      amortization: Number(formData.get('amortization')),
      numberOfSales: Number(formData.get('numberOfSales'))
    };
    const indicators = calculateIndicators(financialData);

    try {
      const q = query(collection(db, 'assessments'), where('clientId', '==', selectedClient.id));
      const snapshot = await getDocs(q);
      if (!snapshot.empty) {
        await updateDoc(doc(db, 'assessments', snapshot.docs[0].id), {
          financialData,
          indicators
        });
      }
      setShowFinancialForm(false);
      alert('Dados financeiros salvos com sucesso!');
    } catch (error) {
      console.error('Error saving financial data:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <BarChart3 className="text-blue-600" size={32} />
            <div>
              <h1 className="text-xl font-bold text-gray-900">Consultoria PME Pro</h1>
              <p className="text-sm text-gray-600">Painel do Consultor</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">{user?.email}</span>
            <button onClick={signOut} className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
              <LogOut size={18} />
              Sair
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <Users className="text-blue-600" size={24} />
              <span className="text-3xl font-bold text-gray-900">{clients.length}</span>
            </div>
            <p className="text-gray-600 text-sm">Clientes Ativos</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <TrendingUp className="text-green-600" size={24} />
              <span className="text-3xl font-bold text-gray-900">{clients.filter(c => c.professionalizationLevel === 3).length}</span>
            </div>
            <p className="text-gray-600 text-sm">Nível Profissional</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <AlertCircle className="text-yellow-600" size={24} />
              <span className="text-3xl font-bold text-gray-900">{clients.filter(c => c.professionalizationLevel === 1).length}</span>
            </div>
            <p className="text-gray-600 text-sm">Necessitam Atenção</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Clientes</h2>
            <button onClick={() => setShowClientForm(true)} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Plus size={20} />
              Novo Cliente
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Empresa</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Setor</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Nível</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Score</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Ações</th>
                </tr>
              </thead>
              <tbody>
                {clients.map(client => (
                  <tr key={client.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div>
                        <p className="font-medium text-gray-900">{client.companyName}</p>
                        <p className="text-sm text-gray-600">{client.contactName}</p>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-700">{client.sector}</td>
                    <td className="py-3 px-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        client.professionalizationLevel === 3 ? 'bg-green-100 text-green-800' :
                        client.professionalizationLevel === 2 ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        Nível {client.professionalizationLevel}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-700">{client.assessmentScore.toFixed(1)}%</td>
                    <td className="py-3 px-4">
                      <div className="flex gap-2">
                        <button onClick={() => { setSelectedClient(client); setShowAssessmentForm(true); }} className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded hover:bg-blue-200">
                          Avaliar
                        </button>
                        <button onClick={() => { setSelectedClient(client); setShowFinancialForm(true); }} className="px-3 py-1 text-sm bg-green-100 text-green-700 rounded hover:bg-green-200">
                          Financeiro
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {showClientForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <h3 className="text-2xl font-bold mb-6">Novo Cliente</h3>
            <form onSubmit={handleAddClient} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-medium mb-2">Razão Social</label>
                  <input name="companyName" required className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">CNPJ</label>
                  <input name="cnpj" required className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Setor</label>
                  <input name="sector" required className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Porte</label>
                  <select name="size" required className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500">
                    <option value="small">Pequeno</option>
                    <option value="medium">Médio</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Nome do Contato</label>
                  <input name="contactName" required className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email do Contato</label>
                  <input name="contactEmail" type="email" required className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Telefone do Contato</label>
                  <input name="contactPhone" required className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500" />
                </div>
              </div>
              <div className="flex gap-3 justify-end">
                <button type="button" onClick={() => setShowClientForm(false)} className="px-6 py-2 border rounded-lg hover:bg-gray-50">
                  Cancelar
                </button>
                <button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                  Salvar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showAssessmentForm && selectedClient && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <h3 className="text-2xl font-bold mb-6">Avaliação de Profissionalização - {selectedClient.companyName}</h3>
            <form onSubmit={handleSaveAssessment} className="space-y-4">
              {['financialControl', 'cashFlow', 'costs', 'pricing', 'separation', 'credit', 'planning'].map(dim => (
                <div key={dim}>
                  <label className="block text-sm font-medium mb-2 capitalize">{dim.replace(/([A-Z])/g, ' $1')}</label>
                  <select name={dim} required className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500">
                    <option value="0">0 - Inexistente</option>
                    <option value="1">1 - Básico</option>
                    <option value="2">2 - Intermediário</option>
                    <option value="3">3 - Avançado</option>
                    <option value="4">4 - Excelente</option>
                  </select>
                </div>
              ))}
              <div className="flex gap-3 justify-end">
                <button type="button" onClick={() => setShowAssessmentForm(false)} className="px-6 py-2 border rounded-lg hover:bg-gray-50">
                  Cancelar
                </button>
                <button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                  Salvar Avaliação
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showFinancialForm && selectedClient && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <h3 className="text-2xl font-bold mb-6">Dados Financeiros - {selectedClient.companyName}</h3>
            <form onSubmit={handleSaveFinancialData} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Receita Mensal (R$)</label>
                  <input name="revenue" type="number" step="0.01" required className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Despesas Fixas (R$)</label>
                  <input name="fixedExpenses" type="number" step="0.01" required className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Despesas Variáveis (R$)</label>
                  <input name="variableExpenses" type="number" step="0.01" required className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Ativos Totais (R$)</label>
                  <input name="assets" type="number" step="0.01" required className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Passivos Totais (R$)</label>
                  <input name="liabilities" type="number" step="0.01" required className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Fluxo de Caixa (R$)</label>
                  <input name="cashFlow" type="number" step="0.01" required className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Contas a Receber (R$)</label>
                  <input name="accountsReceivable" type="number" step="0.01" required className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Contas a Pagar (R$)</label>
                  <input name="accountsPayable" type="number" step="0.01" required className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Estoque (R$)</label>
                  <input name="inventory" type="number" step="0.01" required className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Depreciação (R$)</label>
                  <input name="depreciation" type="number" step="0.01" required className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Amortização (R$)</label>
                  <input name="amortization" type="number" step="0.01" required className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Número de Vendas</label>
                  <input name="numberOfSales" type="number" required className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500" />
                </div>
              </div>
              <div className="flex gap-3 justify-end">
                <button type="button" onClick={() => setShowFinancialForm(false)} className="px-6 py-2 border rounded-lg hover:bg-gray-50">
                  Cancelar
                </button>
                <button type="submit" className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                  Salvar Dados
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
