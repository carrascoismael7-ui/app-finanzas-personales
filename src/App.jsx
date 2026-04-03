import React, { useState, useEffect, useMemo } from 'react';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip
} from 'recharts';
import { 
  Plus, Minus, DollarSign, TrendingUp, TrendingDown, Wallet, 
  Calendar, User, FileText, LogOut, Menu, X, Gift, Percent, 
  ShoppingBag, Home, Car, Utensils, Activity, Zap, Coffee,
  ChevronRight, Filter, Download, Search
} from 'lucide-react';

// --- CONSTANTES ---
const CONCEPTOS_INGRESO = [
  { nombre: 'Diezmo', icono: Percent, color: 'from-blue-400 to-blue-600' },
  { nombre: 'Ofrenda', icono: Gift, color: 'from-purple-400 to-purple-600' },
  { nombre: 'Ofrenda Especial', icono: Gift, color: 'from-pink-400 to-pink-600' },
  { nombre: 'Primicias', icono: Zap, color: 'from-yellow-400 to-orange-500' },
  { nombre: 'Otro', icono: DollarSign, color: 'from-gray-400 to-gray-600' }
];

const CATEGORIAS_GASTO = [
  { nombre: 'Vivienda', icono: Home, color: 'from-blue-400 to-blue-600' },
  { nombre: 'Alimentos', icono: Utensils, color: 'from-green-400 to-green-600' },
  { nombre: 'Transporte', icono: Car, color: 'from-yellow-400 to-orange-500' },
  { nombre: 'Salud', icono: Activity, color: 'from-red-400 to-red-600' },
  { nombre: 'Servicios', icono: Zap, color: 'from-purple-400 to-purple-600' },
  { nombre: 'Compras', icono: ShoppingBag, color: 'from-pink-400 to-pink-600' },
  { nombre: 'Café/Comidas', icono: Coffee, color: 'from-amber-400 to-amber-600' },
  { nombre: 'Otros', icono: ShoppingBag, color: 'from-gray-400 to-gray-600' }
];

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#f59e0b', '#6b7280'];

// --- COMPONENTES ---

// 1. LOGIN MEJORADO
const LoginScreen = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      onLogin({ email, name: email.split('@')[0] });
      setLoading(false);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"></div>
      
      <div className="bg-white/95 backdrop-blur-xl p-10 rounded-3xl shadow-2xl w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <div className="bg-gradient-to-br from-indigo-600 to-purple-600 w-24 h-24 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl transform hover:scale-105 transition-transform">
            <Wallet className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
            Mayordomía Fiel
          </h1>
          <p className="text-gray-600">Gestión inteligente de finanzas</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-gray-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition-all"
                placeholder="tu@email.com"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Contraseña</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-4 rounded-xl border-2 border-gray-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition-all"
              placeholder="••••••••"
            />
          </div>
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-xl font-bold text-lg hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex justify-center items-center"
          >
            {loading ? (
              <span className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></span>
            ) : 'Ingresar al Sistema'}
          </button>
        </form>
      </div>
    </div>
  );
};

// 2. TARJETA ESTADÍSTICA MEJORADA
const StatCard = ({ title, amount, icon: Icon, gradient, subtitle, trend }) => {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100">
      <div className="flex justify-between items-start mb-4">
        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-lg`}>
          <Icon className="w-7 h-7 text-white" />
        </div>
        {trend !== undefined && (
          <div className={`flex items-center gap-1 px-3 py-1 rounded-full text-sm font-semibold ${
            trend >= 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
          }`}>
            {trend >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
            {trend > 0 ? '+' : ''}{trend}%
          </div>
        )}
      </div>
      <p className="text-gray-500 text-sm font-semibold mb-1">{title}</p>
      <h3 className="text-3xl font-bold text-gray-900 mb-1">${amount.toLocaleString('es-AR')}</h3>
      {subtitle && <p className="text-xs text-gray-400">{subtitle}</p>}
    </div>
  );
};

// 3. FORMULARIO MEJORADO
const TransactionForm = ({ type, onClose, onAdd }) => {
  const [amount, setAmount] = useState('');
  const [personName, setPersonName] = useState('');
  const [selectedConcept, setSelectedConcept] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [note, setNote] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount || (type === 'income' && !selectedConcept) || (type === 'expense' && !selectedCategory)) return;

    const transaction = {
      id: Date.now(),
      type,
      amount: parseFloat(amount),
      date,
      note,
      createdAt: new Date().toISOString()
    };

    if (type === 'income') {
      transaction.personName = personName || 'Anónimo';
      transaction.concept = selectedConcept.nombre;
    } else {
      transaction.category = selectedCategory.nombre;
      transaction.description = description || selectedCategory.nombre;
    }

    onAdd(transaction);
    onClose();
  };

  const items = type === 'income' ? CONCEPTOS_INGRESO : CATEGORIAS_GASTO;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className={`${type === 'income' ? 'bg-gradient-to-r from-emerald-500 to-teal-600' : 'bg-gradient-to-r from-rose-500 to-pink-600'} p-8 text-white relative`}>
          <button onClick={onClose} className="absolute top-4 right-4 p-2 hover:bg-white/20 rounded-full transition-colors">
            <X className="w-6 h-6" />
          </button>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
              {type === 'income' ? <Plus className="w-8 h-8" /> : <Minus className="w-8 h-8" />}
            </div>
            <div>
              <h2 className="text-3xl font-bold">{type === 'income' ? 'Nuevo Ingreso' : 'Nuevo Gasto'}</h2>
              <p className="text-white/80 mt-1">Completa los detalles de la transacción</p>
            </div>
          </div>
        </div>
        
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          {/* MONTO */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-3">Monto *</label>
            <div className="relative">
              <span className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 text-2xl font-bold">$</span>
              <input 
                type="number" 
                step="0.01"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full pl-14 pr-6 py-5 rounded-2xl border-2 border-gray-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition-all text-2xl font-bold"
                placeholder="0.00"
                autoFocus
              />
            </div>
          </div>

          {type === 'income' ? (
            <>
              {/* NOMBRE */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-3">
                  Nombre de la persona <span className="text-gray-400 font-normal">(opcional)</span>
                </label>
                <div className="relative">
                  <User className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input 
                    type="text" 
                    value={personName}
                    onChange={(e) => setPersonName(e.target.value)}
                    className="w-full pl-14 pr-5 py-4 rounded-2xl border-2 border-gray-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition-all"
                    placeholder="Ej: María González"
                  />
                </div>
              </div>

              {/* CONCEPTO */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-3">Concepto *</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {CONCEPTOS_INGRESO.map((concept) => {
                    const Icon = concept.icono;
                    const isSelected = selectedConcept?.nombre === concept.nombre;
                    return (
                      <button
                        key={concept.nombre}
                        type="button"
                        onClick={() => setSelectedConcept(concept)}
                        className={`p-4 rounded-2xl font-bold transition-all transform hover:scale-105 ${
                          isSelected
                            ? `bg-gradient-to-br ${concept.color} text-white shadow-xl scale-105`
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        <Icon className="w-6 h-6 mx-auto mb-2" />
                        <span className="text-sm">{concept.nombre}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          ) : (
            <>
              {/* CATEGORÍA */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-3">Categoría *</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {CATEGORIAS_GASTO.map((cat) => {
                    const Icon = cat.icono;
                    const isSelected = selectedCategory?.nombre === cat.nombre;
                    return (
                      <button
                        key={cat.nombre}
                        type="button"
                        onClick={() => setSelectedCategory(cat)}
                        className={`p-4 rounded-2xl font-bold transition-all transform hover:scale-105 ${
                          isSelected
                            ? `bg-gradient-to-br ${cat.color} text-white shadow-xl scale-105`
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        <Icon className="w-6 h-6 mx-auto mb-2" />
                        <span className="text-xs">{cat.nombre}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* DESCRIPCIÓN */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-3">
                  Descripción <span className="text-gray-400 font-normal">(opcional)</span>
                </label>
                <div className="relative">
                  <FileText className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input 
                    type="text" 
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full pl-14 pr-5 py-4 rounded-2xl border-2 border-gray-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition-all"
                    placeholder="Ej: Compra de materiales, Pago de servicios..."
                  />
                </div>
              </div>
            </>
          )}

          {/* FECHA */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-3">Fecha *</label>
            <div className="relative">
              <Calendar className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input 
                type="date" 
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full pl-14 pr-5 py-4 rounded-2xl border-2 border-gray-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition-all"
              />
            </div>
          </div>

          {/* NOTA */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-3">Nota adicional</label>
            <textarea 
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows="3"
              className="w-full px-5 py-4 rounded-2xl border-2 border-gray-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition-all resize-none"
              placeholder="Información adicional sobre esta transacción..."
            />
          </div>

          <button 
            type="submit" 
            className={`w-full py-5 rounded-2xl font-bold text-white text-lg shadow-xl hover:shadow-2xl transition-all active:scale-95 ${
              type === 'income' 
                ? 'bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700' 
                : 'bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700'
            }`}
          >
            {type === 'income' ? '💰 Registrar Ingreso' : '💸 Registrar Gasto'}
          </button>
        </form>
      </div>
    </div>
  );
};

// 4. COMPONENTE PRINCIPAL
export default function App() {
  const [user, setUser] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [view, setView] = useState('dashboard');
  const [showForm, setShowForm] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState(new Date().toISOString().slice(0, 7));
  const [searchTerm, setSearchTerm] = useState('');

  // Cargar datos
  useEffect(() => {
    const savedUser = localStorage.getItem('fin_user');
    const savedTx = localStorage.getItem('fin_transactions');
    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedTx) setTransactions(JSON.parse(savedTx));
  }, []);

  // Guardar transacciones
  useEffect(() => {
    if (user) {
      localStorage.setItem('fin_transactions', JSON.stringify(transactions));
    }
  }, [transactions, user]);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('fin_user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
  };

  const addTransaction = (tx) => {
    setTransactions(prev => [tx, ...prev]);
  };

  const deleteTransaction = (id) => {
    if (window.confirm('¿Eliminar este registro?')) {
      setTransactions(prev => prev.filter(t => t.id !== id));
    }
  };

  // Filtrar transacciones
  const monthlyTransactions = useMemo(() => {
    return transactions.filter(t => t.date.startsWith(selectedMonth));
  }, [transactions, selectedMonth]);

  const filteredTransactions = useMemo(() => {
    if (!searchTerm) return monthlyTransactions;
    const term = searchTerm.toLowerCase();
    return monthlyTransactions.filter(t => {
      if (t.type === 'income') {
        return t.personName?.toLowerCase().includes(term) || 
               t.concept?.toLowerCase().includes(term);
      } else {
        return t.description?.toLowerCase().includes(term) || 
               t.category?.toLowerCase().includes(term);
      }
    });
  }, [monthlyTransactions, searchTerm]);

  // Estadísticas
  const stats = useMemo(() => {
    const income = monthlyTransactions
      .filter(t => t.type === 'income')
      .reduce((acc, curr) => acc + curr.amount, 0);
    
    const expense = monthlyTransactions
      .filter(t => t.type === 'expense')
      .reduce((acc, curr) => acc + curr.amount, 0);

    const balance = income - expense;

    const diezmos = monthlyTransactions
      .filter(t => t.type === 'income' && t.concept === 'Diezmo')
      .reduce((acc, curr) => acc + curr.amount, 0);

    const ofrendas = monthlyTransactions
      .filter(t => t.type === 'income' && t.concept.includes('Ofrenda'))
      .reduce((acc, curr) => acc + curr.amount, 0);

    return { income, expense, balance, diezmos, ofrendas };
  }, [monthlyTransactions]);

  // Datos para gráficos
  const categoryData = useMemo(() => {
    const expenses = monthlyTransactions.filter(t => t.type === 'expense');
    const grouped = expenses.reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
      return acc;
    }, {});
    
    return Object.keys(grouped).map(key => ({
      name: key,
      value: grouped[key]
    }));
  }, [monthlyTransactions]);

  if (!user) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 text-gray-900 font-sans pb-24 md:pb-0">
      
      {/* HEADER */}
      <header className="bg-white/80 backdrop-blur-xl border-b border-gray-200 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-gradient-to-br from-indigo-600 to-purple-600 p-3 rounded-2xl shadow-lg">
              <Wallet className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-2xl bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Mayordomía Fiel
              </h1>
              <p className="text-xs text-gray-500 font-medium">Panel de Control</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:block text-right">
              <p className="text-sm font-bold text-gray-900">Hola, {user.name}</p>
              <p className="text-xs text-gray-500">Administrador</p>
            </div>
            <button onClick={handleLogout} className="p-3 hover:bg-gray-100 rounded-xl text-gray-600 transition-all">
              <LogOut className="w-5 h-5" />
            </button>
            <button 
              className="sm:hidden p-3 hover:bg-gray-100 rounded-xl"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="sm:hidden border-t border-gray-100 bg-white p-4 space-y-2">
             <button onClick={() => {setView('dashboard'); setMobileMenuOpen(false)}} className="block w-full text-left p-4 hover:bg-gray-50 rounded-xl font-semibold">📊 Dashboard</button>
             <button onClick={() => {setView('history'); setMobileMenuOpen(false)}} className="block w-full text-left p-4 hover:bg-gray-50 rounded-xl font-semibold">📋 Historial</button>
             <button onClick={() => {setView('stats'); setMobileMenuOpen(false)}} className="block w-full text-left p-4 hover:bg-gray-50 rounded-xl font-semibold">📈 Estadísticas</button>
          </div>
        )}
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        
        {/* SELECTOR DE MES Y BÚSQUEDA */}
        <div className="mb-8 flex flex-col sm:flex-row gap-4 items-center justify-between bg-white p-6 rounded-3xl shadow-lg border border-gray-100">
          <div className="flex items-center gap-4 w-full sm:w-auto">
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-3 rounded-xl">
              <Calendar className="w-5 h-5 text-white" />
            </div>
            <input 
              type="month" 
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="text-xl font-bold text-gray-900 border-none outline-none bg-transparent"
            />
          </div>
          
          <div className="flex gap-3 w-full sm:w-auto">
            <div className="relative flex-1 sm:flex-none">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input 
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar..."
                className="w-full sm:w-64 pl-12 pr-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-500 outline-none transition-all"
              />
            </div>
            <div className="bg-indigo-50 px-4 py-3 rounded-xl font-semibold text-indigo-700 whitespace-nowrap">
              {filteredTransactions.length} registros
            </div>
          </div>
        </div>

        {/* DASHBOARD */}
        {view === 'dashboard' && (
          <div className="space-y-8 animate-in fade-in duration-500">
            
            {/* Tarjetas de estadísticas */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard 
                title="Balance del Mes" 
                amount={stats.balance} 
                icon={Wallet} 
                gradient={stats.balance >= 0 ? 'from-emerald-400 to-emerald-600' : 'from-rose-400 to-rose-600'}
                subtitle={stats.balance >= 0 ? 'Superávit ✓' : 'Déficit ⚠'}
              />
              <StatCard 
                title="Total Ingresos" 
                amount={stats.income} 
                icon={TrendingUp} 
                gradient="from-blue-400 to-blue-600"
                subtitle={`${monthlyTransactions.filter(t => t.type === 'income').length} ingresos`}
              />
              <StatCard 
                title="Total Gastos" 
                amount={stats.expense} 
                icon={TrendingDown} 
                gradient="from-rose-400 to-rose-600"
                subtitle={`${monthlyTransactions.filter(t => t.type === 'expense').length} gastos`}
              />
              <StatCard 
                title="Diezmos" 
                amount={stats.diezmos} 
                icon={Percent} 
                gradient="from-purple-400 to-purple-600"
                subtitle={`${stats.income > 0 ? ((stats.diezmos / stats.income) * 100).toFixed(1) : 0}% del total`}
              />
            </div>

            {/* Grid principal */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Últimos movimientos */}
              <div className="lg:col-span-2 bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                  <div>
                    <h3 className="font-bold text-2xl text-gray-900">Movimientos Recientes</h3>
                    <p className="text-sm text-gray-500 mt-1">Últimas transacciones registradas</p>
                  </div>
                  <button onClick={() => setView('history')} className="flex items-center gap-2 text-indigo-600 font-semibold hover:bg-indigo-50 px-4 py-2 rounded-xl transition-all">
                    Ver todos <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
                
                <div className="divide-y divide-gray-50 max-h-[600px] overflow-y-auto">
                  {filteredTransactions.slice(0, 8).map(tx => (
                    <div key={tx.id} className="flex items-center justify-between p-5 hover:bg-gray-50 transition-all group">
                      <div className="flex items-center gap-4">
                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-md ${
                          tx.type === 'income' 
                            ? 'bg-gradient-to-br from-emerald-400 to-emerald-600' 
                            : 'bg-gradient-to-br from-rose-400 to-rose-600'
                        }`}>
                          {tx.type === 'income' ? (
                            tx.concept === 'Diezmo' ? <Percent className="w-6 h-6 text-white" /> : <Gift className="w-6 h-6 text-white" />
                          ) : (
                            <ShoppingBag className="w-6 h-6 text-white" />
                          )}
                        </div>
                        <div>
                          {tx.type === 'income' ? (
                            <>
                              <p className="font-bold text-gray-900 text-lg">{tx.personName}</p>
                              <div className="flex items-center gap-2 mt-1">
                                <span className="inline-flex items-center px-3 py-1 rounded-lg text-xs font-bold bg-blue-100 text-blue-700">
                                  {tx.concept}
                                </span>
                                <span className="text-sm text-gray-500">{tx.date}</span>
                              </div>
                            </>
                          ) : (
                            <>
                              <p className="font-bold text-gray-900 text-lg">{tx.description || tx.category}</p>
                              <div className="flex items-center gap-2 mt-1">
                                <span className="inline-flex items-center px-3 py-1 rounded-lg text-xs font-bold bg-rose-100 text-rose-700">
                                  {tx.category}
                                </span>
                                <span className="text-sm text-gray-500">{tx.date}</span>
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`text-2xl font-bold ${
                          tx.type === 'income' ? 'text-emerald-600' : 'text-rose-600'
                        }`}>
                          {tx.type === 'income' ? '+' : '-'}${tx.amount.toLocaleString('es-AR')}
                        </p>
                        <button 
                          onClick={() => deleteTransaction(tx.id)}
                          className="text-xs text-gray-400 opacity-0 group-hover:opacity-100 hover:text-rose-500 transition-all mt-1"
                        >
                          Eliminar
                        </button>
                      </div>
                    </div>
                  ))}
                  
                  {filteredTransactions.length === 0 && (
                    <div className="text-center py-16">
                      <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Wallet className="w-12 h-12 text-gray-400" />
                      </div>
                      <p className="text-lg font-bold text-gray-900">No hay movimientos</p>
                      <p className="text-sm text-gray-500 mt-1">Comenzá registrando tu primera transacción</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Panel lateral */}
              <div className="space-y-6">
                {/* Acciones rápidas */}
                <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-6">
                  <h3 className="font-bold text-xl mb-6 text-gray-900">Acciones Rápidas</h3>
                  <div className="space-y-4">
                    <button 
                      onClick={() => setShowForm('income')}
                      className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white py-5 px-6 rounded-2xl font-bold text-lg hover:shadow-xl transition-all transform hover:-translate-y-1 flex items-center justify-center gap-3"
                    >
                      <Plus className="w-6 h-6" />
                      Registrar Ingreso
                    </button>
                    <button 
                      onClick={() => setShowForm('expense')}
                      className="w-full bg-gradient-to-r from-rose-500 to-pink-600 text-white py-5 px-6 rounded-2xl font-bold text-lg hover:shadow-xl transition-all transform hover:-translate-y-1 flex items-center justify-center gap-3"
                    >
                      <Minus className="w-6 h-6" />
                      Registrar Gasto
                    </button>
                  </div>
                </div>

                {/* Resumen */}
                <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl shadow-lg p-6 text-white">
                  <h4 className="font-bold text-xl mb-6">Resumen del Mes</h4>
                  <div className="space-y-4">
                    <div className="bg-white/20 backdrop-blur-sm p-4 rounded-2xl">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-white/80">Diezmos</span>
                        <Percent className="w-5 h-5" />
                      </div>
                      <p className="text-2xl font-bold">${stats.diezmos.toLocaleString('es-AR')}</p>
                    </div>
                    <div className="bg-white/20 backdrop-blur-sm p-4 rounded-2xl">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-white/80">Ofrendas</span>
                        <Gift className="w-5 h-5" />
                      </div>
                      <p className="text-2xl font-bold">${stats.ofrendas.toLocaleString('es-AR')}</p>
                    </div>
                    <div className="border-t border-white/30 pt-4 mt-4">
                      <div className="flex justify-between items-center">
                        <span className="font-semibold">Total Ingresos</span>
                        <span className="text-3xl font-bold">${stats.income.toLocaleString('es-AR')}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* HISTORIAL */}
        {view === 'history' && (
          <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-bold text-gray-900">Historial Completo</h2>
              <button onClick={() => setView('dashboard')} className="text-indigo-600 font-bold hover:bg-indigo-50 px-4 py-2 rounded-xl transition-all">
                ← Volver al Dashboard
              </button>
            </div>
            
            <div className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden">
              <div className="divide-y divide-gray-100">
                {filteredTransactions.map(tx => (
                  <div key={tx.id} className="flex items-center justify-between p-6 hover:bg-gray-50 transition-all">
                    <div className="flex items-center gap-5">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-md ${
                        tx.type === 'income' 
                          ? 'bg-gradient-to-br from-emerald-400 to-emerald-600' 
                          : 'bg-gradient-to-br from-rose-400 to-rose-600'
                      }`}>
                        {tx.type === 'income' ? (
                          tx.concept === 'Diezmo' ? <Percent className="w-6 h-6 text-white" /> : <Gift className="w-6 h-6 text-white" />
                        ) : (
                          <ShoppingBag className="w-6 h-6 text-white" />
                        )}
                      </div>
                      <div>
                        {tx.type === 'income' ? (
                          <>
                            <p className="font-bold text-gray-900 text-lg">{tx.personName}</p>
                            <p className="text-sm text-gray-600 mt-1">
                              {tx.concept} • {tx.date}
                            </p>
                          </>
                        ) : (
                          <>
                            <p className="font-bold text-gray-900 text-lg">{tx.description || tx.category}</p>
                            <p className="text-sm text-gray-600 mt-1">
                              {tx.category} • {tx.date}
                            </p>
                          </>
                        )}
                        {tx.note && <p className="text-sm text-gray-500 mt-2 italic">{tx.note}</p>}
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`text-2xl font-bold ${
                        tx.type === 'income' ? 'text-emerald-600' : 'text-rose-600'
                      }`}>
                        {tx.type === 'income' ? '+' : '-'}${tx.amount.toLocaleString('es-AR')}
                      </p>
                      <button 
                        onClick={() => deleteTransaction(tx.id)}
                        className="text-sm text-rose-500 hover:underline mt-2 font-semibold"
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ESTADÍSTICAS */}
        {view === 'stats' && (
          <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-bold text-gray-900">Estadísticas Detalladas</h2>
              <button onClick={() => setView('dashboard')} className="text-indigo-600 font-bold hover:bg-indigo-50 px-4 py-2 rounded-xl transition-all">
                ← Volver al Dashboard
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Gráfico de gastos */}
              <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-6">
                <h3 className="font-bold text-xl mb-6 text-gray-900">Distribución de Gastos</h3>
                {categoryData.length > 0 ? (
                  <ResponsiveContainer width="100%" height={350}>
                    <PieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={120}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {categoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <RechartsTooltip formatter={(value) => `$${value.toLocaleString('es-AR')}`} />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="text-center py-20">
                    <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <ShoppingBag className="w-10 h-10 text-gray-400" />
                    </div>
                    <p className="text-gray-500">No hay gastos registrados</p>
                  </div>
                )}
              </div>

              {/* Resumen financiero */}
              <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-6">
                <h3 className="font-bold text-xl mb-6 text-gray-900">Resumen Financiero</h3>
                <div className="space-y-4">
                  <div className="p-5 bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl border border-blue-200">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="bg-blue-500 p-3 rounded-xl">
                          <TrendingUp className="w-6 h-6 text-white" />
                        </div>
                        <span className="font-bold text-gray-700">Total Ingresos</span>
                      </div>
                      <p className="text-3xl font-bold text-blue-600">${stats.income.toLocaleString('es-AR')}</p>
                    </div>
                  </div>

                  <div className="p-5 bg-gradient-to-r from-rose-50 to-rose-100 rounded-2xl border border-rose-200">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="bg-rose-500 p-3 rounded-xl">
                          <TrendingDown className="w-6 h-6 text-white" />
                        </div>
                        <span className="font-bold text-gray-700">Total Gastos</span>
                      </div>
                      <p className="text-3xl font-bold text-rose-600">${stats.expense.toLocaleString('es-AR')}</p>
                    </div>
                  </div>

                  <div className="p-5 bg-gradient-to-r from-purple-50 to-purple-100 rounded-2xl border border-purple-200">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="bg-purple-500 p-3 rounded-xl">
                          <Percent className="w-6 h-6 text-white" />
                        </div>
                        <span className="font-bold text-gray-700">Total Diezmos</span>
                      </div>
                      <p className="text-3xl font-bold text-purple-600">${stats.diezmos.toLocaleString('es-AR')}</p>
                    </div>
                  </div>

                  <div className="p-5 bg-gradient-to-r from-pink-50 to-pink-100 rounded-2xl border border-pink-200">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="bg-pink-500 p-3 rounded-xl">
                          <Gift className="w-6 h-6 text-white" />
                        </div>
                        <span className="font-bold text-gray-700">Total Ofrendas</span>
                      </div>
                      <p className="text-3xl font-bold text-pink-600">${stats.ofrendas.toLocaleString('es-AR')}</p>
                    </div>
                  </div>

                  <div className="p-6 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl shadow-lg mt-6">
                    <div className="flex items-center justify-between text-white">
                      <div className="flex items-center gap-3">
                        <Wallet className="w-8 h-8" />
                        <span className="font-bold text-xl">Balance Final</span>
                      </div>
                      <p className="text-4xl font-bold">${stats.balance.toLocaleString('es-AR')}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Botones flotantes - Mobile */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-4 md:hidden z-40">
        <button 
          onClick={() => setShowForm('income')}
          className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white p-5 rounded-full shadow-2xl hover:shadow-3xl transition-all hover:scale-110"
        >
          <Plus className="w-7 h-7" />
        </button>
        <button 
          onClick={() => setShowForm('expense')}
          className="bg-gradient-to-r from-rose-500 to-pink-600 text-white p-5 rounded-full shadow-2xl hover:shadow-3xl transition-all hover:scale-110"
        >
          <Minus className="w-7 h-7" />
        </button>
      </div>

      {/* Modales */}
      {showForm && (
        <TransactionForm 
          type={showForm} 
          onClose={() => setShowForm(null)} 
          onAdd={addTransaction}
        />
      )}
    </div>
  );
}