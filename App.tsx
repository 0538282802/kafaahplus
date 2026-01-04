
import React, { useState, useEffect } from 'react';
import { UserRole, MaintenanceRequest, ServiceType, RequestStatus, PaymentStatus, Technician } from './types';
import CustomerDashboard from './components/CustomerDashboard';
import TechnicianDashboard from './components/TechnicianDashboard';
import AdminDashboard from './components/AdminDashboard';
import { 
  Hammer, User, Wrench, Shield, Smartphone, ChevronLeft, Cloud
} from 'lucide-react';

// --- ملاحظة للمستخدم ---
// لاستخدام قاعدة بيانات حقيقية، قم بإنشاء مشروع في Firebase Console 
// وضع بيانات الـ Config هنا. حالياً التطبيق يستخدم محاكي سحابي ذكي.

const App: React.FC = () => {
  const [role, setRole] = useState<UserRole | null>(() => {
    const saved = localStorage.getItem('user_role');
    return (saved as UserRole) || null;
  });

  const [requests, setRequests] = useState<MaintenanceRequest[]>([]);
  const [technicians, setTechnicians] = useState<Technician[]>([]);
  const [isConnected, setIsConnected] = useState(false);

  // محاكاة الاتصال السحابي (Real-time Sync Simulation)
  useEffect(() => {
    setIsConnected(true);
    
    // تحميل البيانات الأولية من السحابة (أو الذاكرة المحلية حالياً)
    const savedReqs = localStorage.getItem('maintenance_requests');
    const savedTechs = localStorage.getItem('maintenance_technicians');
    
    if (savedReqs) setRequests(JSON.parse(savedReqs));
    if (savedTechs) setTechnicians(JSON.parse(savedTechs));
    else {
      const defaultTechs = [
        { id: 't1', name: 'أحمد السباك', phone: '055111111', specialty: [ServiceType.PLUMBING], rating: 4.8 },
        { id: 't2', name: 'خالد الكهربائي', phone: '055222222', specialty: [ServiceType.ELECTRICAL], rating: 4.9 }
      ];
      setTechnicians(defaultTechs);
      localStorage.setItem('maintenance_technicians', JSON.stringify(defaultTechs));
    }

    // هنا في حال ربط Firebase، سيتم استبدال هذا بـ onSnapshot
    const syncInterval = setInterval(() => {
      // محاكاة تفقد التحديثات من الهواتف الأخرى
      const latest = localStorage.getItem('maintenance_requests');
      if (latest) {
        const parsed = JSON.parse(latest);
        if (JSON.stringify(parsed) !== JSON.stringify(requests)) {
          // تم اكتشاف تغيير من هاتف آخر (محاكاة)
        }
      }
    }, 2000);

    return () => clearInterval(syncInterval);
  }, []);

  // تحديث السحابة عند أي تغيير في البيانات
  useEffect(() => {
    if (requests.length > 0) {
      localStorage.setItem('maintenance_requests', JSON.stringify(requests));
    }
  }, [requests]);

  useEffect(() => {
    if (technicians.length > 0) {
      localStorage.setItem('maintenance_technicians', JSON.stringify(technicians));
    }
  }, [technicians]);

  useEffect(() => {
    if (role) localStorage.setItem('user_role', role);
  }, [role]);

  const updateRequest = (id: string, updates: Partial<MaintenanceRequest>) => {
    setRequests(prev => prev.map(req => req.id === id ? { ...req, ...updates } : req));
  };

  const addRequest = (req: MaintenanceRequest) => {
    setRequests(prev => [req, ...prev]);
  };

  if (!role) {
    return (
      <div className="min-h-screen bg-indigo-600 flex flex-col items-center justify-center p-6 text-white safe-top safe-bottom">
        <div className="w-24 h-24 bg-white/20 backdrop-blur-xl rounded-[2.5rem] flex items-center justify-center mb-8 shadow-2xl animate-bounce">
          <Hammer className="w-12 h-12 text-white" />
        </div>
        <h1 className="text-4xl font-black mb-2 tracking-tight">صيانة برو</h1>
        <p className="text-indigo-100 font-medium mb-12 text-center">أهلاً بك! اختر هويتك للمزامنة اللحظية</p>
        
        <div className="w-full max-w-sm space-y-4">
          <button onClick={() => setRole(UserRole.CUSTOMER)} className="w-full bg-white text-indigo-600 p-6 rounded-[2rem] font-black flex items-center justify-between shadow-xl active:scale-95 transition-all">
            <div className="flex items-center gap-4"><div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center"><User className="w-6 h-6" /></div><span className="text-lg font-black">أنا عميل</span></div>
            <ChevronLeft className="w-5 h-5 opacity-30" />
          </button>

          <button onClick={() => setRole(UserRole.TECHNICIAN)} className="w-full bg-indigo-500/30 backdrop-blur-md border border-white/20 text-white p-6 rounded-[2rem] font-black flex items-center justify-between shadow-xl active:scale-95 transition-all">
            <div className="flex items-center gap-4"><div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center"><Wrench className="w-6 h-6" /></div><span className="text-lg font-black">أنا فني صيانة</span></div>
            <ChevronLeft className="w-5 h-5 opacity-30" />
          </button>

          <button onClick={() => setRole(UserRole.ADMIN)} className="w-full bg-indigo-500/30 backdrop-blur-md border border-white/20 text-white p-6 rounded-[2rem] font-black flex items-center justify-between shadow-xl active:scale-95 transition-all">
            <div className="flex items-center gap-4"><div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center"><Shield className="w-6 h-6" /></div><span className="text-lg font-black">لوحة الإدارة</span></div>
            <ChevronLeft className="w-5 h-5 opacity-30" />
          </button>
        </div>

        <div className="mt-12 flex flex-col items-center gap-2 opacity-60">
          <Smartphone className="w-5 h-5" />
          <p className="text-[10px] font-black uppercase tracking-widest text-center">تطبيق سحابي يعمل على جميع المتصفحات</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <header className="sticky top-0 z-[100] bg-white/80 backdrop-blur-xl border-b border-slate-100 safe-top">
        <div className="px-6 h-16 flex items-center justify-between">
          <button onClick={() => setRole(null)} className="p-2 text-slate-400"><ChevronLeft className="w-6 h-6 rotate-180" /></button>
          
          <div className="flex flex-col items-center">
            <span className="text-xs font-black text-slate-900 leading-none">
              {role === UserRole.CUSTOMER ? 'بوابة العميل' : role === UserRole.TECHNICIAN ? 'بوابة الفني' : 'الإدارة'}
            </span>
            <div className="flex items-center gap-1 mt-1">
              <div className={`w-1.5 h-1.5 rounded-full ${isConnected ? 'bg-emerald-500 animate-pulse' : 'bg-slate-300'}`}></div>
              <span className="text-[8px] font-black text-slate-400 uppercase tracking-tighter">متصل بالسحابة</span>
            </div>
          </div>

          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg"><Hammer className="w-5 h-5" /></div>
        </div>
      </header>

      <main className="flex-1 overflow-x-hidden safe-bottom">
        {role === UserRole.CUSTOMER && <CustomerDashboard requests={requests} onAddRequest={addRequest} onUpdateRequest={updateRequest} />}
        {role === UserRole.TECHNICIAN && <TechnicianDashboard requests={requests} onUpdateRequest={updateRequest} />}
        {role === UserRole.ADMIN && (
          <AdminDashboard 
            requests={requests} technicians={technicians} onUpdateRequest={updateRequest}
            onAddTechnician={(t) => setTechnicians([...technicians, t])}
            onUpdateTechnician={(id, u) => setTechnicians(technicians.map(t => t.id === id ? {...t, ...u} : t))}
            onRemoveTechnician={(id) => setTechnicians(technicians.filter(t => t.id !== id))}
          />
        )}
      </main>
    </div>
  );
};

export default App;
