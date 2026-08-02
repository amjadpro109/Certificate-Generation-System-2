import React, { useState, useEffect } from 'react';

type Language = 'en' | 'ar';

const translations = {
  en: {
    title: "CMS Platform",
    dashboard: "Dashboard",
    templates: "Templates",
    forms: "Form Builder",
    certificates: "Certificates",
    organizations: "Organizations",
    verify: "Verify Certificate",
    settings: "Settings",
    languageLabel: "العربية",
    welcome: "Welcome back, Admin",
    backendStatus: "Backend Status",
    connected: "Connected",
    disconnected: "Disconnected",
    checking: "Checking connection...",
    totalCertificates: "Total Certificates Issued",
    activeTemplates: "Active Templates",
    activeOrgs: "Registered Organizations",
    recentSubmissions: "Recent Form Submissions",
    recipient: "Recipient",
    date: "Date",
    status: "Status",
    pending: "Pending",
    approved: "Approved",
    rejected: "Rejected",
    issueNew: "Issue Certificate",
    overview: "Platform Overview",
    syncSheets: "Sync Google Sheets",
    importExcel: "Import Excel",
    quickActions: "Quick Actions",
    certTemplate: "Certificate Template",
    systemLog: "Audit Log Status",
    healthy: "Healthy",
  },
  ar: {
    title: "منصة إدارة الشهادات",
    dashboard: "لوحة التحكم",
    templates: "قوالب الشهادات",
    forms: "منشئ النماذج",
    certificates: "الشهادات المصدرة",
    organizations: "المؤسسات والشركاء",
    verify: "التحقق من الشهادات",
    settings: "إعدادات النظام",
    languageLabel: "English",
    welcome: "مرحباً بك مجدداً، مدير النظام",
    backendStatus: "حالة الخادم الخلفي",
    connected: "متصل وبخير",
    disconnected: "غير متصل بالخادم",
    checking: "جاري التحقق من الاتصال...",
    totalCertificates: "إجمالي الشهادات المصدرة",
    activeTemplates: "القوالب النشطة",
    activeOrgs: "المؤسسات المسجلة",
    recentSubmissions: "طلبات النماذج الأخيرة",
    recipient: "المستلم",
    date: "تاريخ التقديم",
    status: "الحالة",
    pending: "قيد المراجعة",
    approved: "مقبول ومصدر",
    rejected: "مرفوض",
    issueNew: "إصدار شهادة جديدة",
    overview: "نظرة عامة على المنصة",
    syncSheets: "مزامنة جداول Google",
    importExcel: "استيراد ملف Excel",
    quickActions: "إجراءات سريعة",
    certTemplate: "قالب شهادة شكر",
    systemLog: "حالة سجل التدقيق",
    healthy: "سليم",
  }
};

export default function App() {
  const [lang, setLang] = useState<Language>('ar');
  const [backendConnected, setBackendConnected] = useState<'connected' | 'disconnected' | 'checking'>('checking');
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  const t = translations[lang];
  const isRtl = lang === 'ar';

  useEffect(() => {
    // Check backend health status
    const checkHealth = async () => {
      try {
        const response = await fetch('http://localhost:8000/health');
        if (response.ok) {
          const data = await response.json();
          if (data.status === 'ok') {
            setBackendConnected('connected');
          } else {
            setBackendConnected('disconnected');
          }
        } else {
          setBackendConnected('disconnected');
        }
      } catch (err) {
        setBackendConnected('disconnected');
      }
    };

    checkHealth();
    // Poll every 10 seconds
    const interval = setInterval(checkHealth, 10000);
    return () => clearInterval(interval);
  }, []);

  const toggleLanguage = () => {
    setLang(lang === 'en' ? 'ar' : 'en');
  };

  return (
    <div 
      className={`min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans`}
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      {/* Background Gradient Orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl -z-10 pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl -z-10 pointer-events-none"></div>

      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="w-64 bg-slate-900/60 backdrop-blur-xl border-slate-800/80 border-r border-l p-6 flex flex-col justify-between hidden md:flex">
          <div>
            {/* Logo area */}
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <span className="font-bold text-lg bg-gradient-to-r from-slate-100 to-slate-300 bg-clip-text text-transparent">
                {t.title}
              </span>
            </div>

            {/* Nav Menu */}
            <nav className="space-y-1.5">
              {[
                { id: 'dashboard', label: t.dashboard, icon: 'M4 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2v-4zM14 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2v-4z' },
                { id: 'templates', label: t.templates, icon: 'M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z' },
                { id: 'forms', label: t.forms, icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
                { id: 'certificates', label: t.certificates, icon: 'M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222' },
                { id: 'organizations', label: t.organizations, icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4' },
                { id: 'verify', label: t.verify, icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-sm font-medium ${
                    activeTab === item.id 
                      ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/10' 
                      : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50'
                  }`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon} />
                  </svg>
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Sidebar Footer */}
          <div className="space-y-4">
            {/* Backend Health Badge */}
            <div className="bg-slate-950/40 p-4 rounded-xl border border-slate-800/80">
              <div className="text-xs text-slate-500 mb-1.5">{t.backendStatus}</div>
              <div className="flex items-center gap-2">
                <span className={`relative flex h-2.5 w-2.5`}>
                  <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                    backendConnected === 'connected' ? 'bg-emerald-400' : backendConnected === 'checking' ? 'bg-amber-400' : 'bg-rose-400'
                  }`}></span>
                  <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                    backendConnected === 'connected' ? 'bg-emerald-500' : backendConnected === 'checking' ? 'bg-amber-500' : 'bg-rose-500'
                  }`}></span>
                </span>
                <span className="text-xs font-semibold">
                  {backendConnected === 'connected' ? t.connected : backendConnected === 'checking' ? t.checking : t.disconnected}
                </span>
              </div>
            </div>

            {/* Language toggle */}
            <button
              onClick={toggleLanguage}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-800/50 border border-slate-700/50 hover:bg-slate-700/50 hover:border-slate-600/50 text-slate-300 hover:text-white rounded-xl text-xs transition-all duration-200 font-semibold"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 002 2h2a2.5 2.5 0 002.5-2.5V10a2 2 0 00-2-2h-1a2 2 0 00-2-2v-1a2 2 0 00-2-2 2.5 2.5 0 00-2.5 2.5v.5" />
              </svg>
              {t.languageLabel}
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
          {/* Topbar */}
          <header className="h-20 bg-slate-900/30 backdrop-blur-xl border-slate-900 border-b p-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button className="md:hidden text-slate-400 hover:text-white">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <h1 className="text-xl font-bold bg-gradient-to-r from-slate-50 to-slate-200 bg-clip-text text-transparent">
                {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
              </h1>
            </div>

            {/* Action Group */}
            <div className="flex items-center gap-4">
              <button 
                onClick={toggleLanguage}
                className="md:hidden px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs rounded-lg font-semibold"
              >
                {t.languageLabel}
              </button>

              {/* Connected user badge */}
              <div className="flex items-center gap-3 bg-slate-900/80 border border-slate-800/80 px-4 py-2 rounded-xl">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-400 font-semibold flex items-center justify-center text-sm">
                  AD
                </div>
                <div className="text-left hidden sm:block">
                  <div className="text-xs font-semibold text-slate-200">{t.welcome}</div>
                  <div className="text-[10px] text-indigo-400 font-medium">super_admin</div>
                </div>
              </div>
            </div>
          </header>

          {/* Dashboard Content Container */}
          <div className="p-6 md:p-8 space-y-8 flex-1 max-w-7xl w-full mx-auto">
            {/* Overview cards */}
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { label: t.totalCertificates, value: "1,248", icon: "M12 14l9-5-9-5-9 5 9 5z", gradient: "from-indigo-600 to-indigo-700 shadow-indigo-500/5" },
                { label: t.activeTemplates, value: "12", icon: "M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5z", gradient: "from-violet-600 to-violet-700 shadow-violet-500/5" },
                { label: t.activeOrgs, value: "4", icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16", gradient: "from-fuchsia-600 to-fuchsia-700 shadow-fuchsia-500/5" },
              ].map((card, i) => (
                <div 
                  key={i} 
                  className="bg-slate-900/40 backdrop-blur-xl border border-slate-800/80 rounded-2xl p-6 flex items-center justify-between hover:border-slate-700/60 hover:-translate-y-0.5 transition-all duration-300 group"
                >
                  <div className="space-y-2">
                    <span className="text-xs text-slate-500 font-medium block">{card.label}</span>
                    <span className="text-3xl font-extrabold tracking-tight text-white block">{card.value}</span>
                  </div>
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.gradient} flex items-center justify-center text-white transition-all duration-300 group-hover:scale-110 shadow-lg`}>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={card.icon} />
                    </svg>
                  </div>
                </div>
              ))}
            </section>

            {/* Main Board Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Table of Submissions */}
              <div className="lg:col-span-2 bg-slate-900/20 backdrop-blur-xl border border-slate-900 rounded-2xl p-6 space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-slate-200">{t.recentSubmissions}</h3>
                  <button className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold transition-colors duration-150">
                    {lang === 'ar' ? 'عرض الكل ←' : 'View All →'}
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left rtl:text-right text-slate-400">
                    <thead className="text-xs text-slate-500 uppercase border-b border-slate-800">
                      <tr>
                        <th className="py-3 px-4">{t.recipient}</th>
                        <th className="py-3 px-4">{t.certTemplate}</th>
                        <th className="py-3 px-4">{t.date}</th>
                        <th className="py-3 px-4">{t.status}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/40">
                      {[
                        { name: "Amjad Al-Ghamdi", email: "amjad@example.com", template: "Appreciation Certificate", date: "2026-08-01", status: "approved" },
                        { name: "Sarah Smith", email: "sarah@example.com", template: "Python Workshop Certificate", date: "2026-07-30", status: "pending" },
                        { name: "John Doe", email: "john@example.com", template: "SQL Basics Course", date: "2026-07-28", status: "rejected" },
                        { name: "Fatima Al-Harbi", email: "fatima@example.com", template: "Appreciation Certificate", date: "2026-07-25", status: "approved" },
                      ].map((sub, i) => (
                        <tr key={i} className="hover:bg-slate-900/30 transition-colors duration-150">
                          <td className="py-4 px-4 font-semibold text-slate-300">
                            <div>{sub.name}</div>
                            <div className="text-[10px] text-slate-500 font-normal">{sub.email}</div>
                          </td>
                          <td className="py-4 px-4 text-xs">{sub.template}</td>
                          <td className="py-4 px-4 text-xs font-mono text-slate-500">{sub.date}</td>
                          <td className="py-4 px-4">
                            <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wide ${
                              sub.status === 'approved' 
                                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                                : sub.status === 'pending'
                                ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                                : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                            }`}>
                              {sub.status === 'approved' ? t.approved : sub.status === 'pending' ? t.pending : t.rejected}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Sidebar Quick Action & Integrations status */}
              <div className="space-y-6">
                {/* Quick actions box */}
                <div className="bg-slate-900/20 backdrop-blur-xl border border-slate-900 rounded-2xl p-6 space-y-4">
                  <h3 className="text-base font-bold text-slate-200">{t.quickActions}</h3>
                  <div className="space-y-3">
                    <button className="w-full flex items-center justify-between p-4 bg-indigo-600 hover:bg-indigo-700 transition-all duration-200 rounded-xl font-semibold shadow-lg shadow-indigo-600/10 text-sm">
                      <span>{t.issueNew}</span>
                      <svg className="w-5 h-5 rtl:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </button>
                    <button className="w-full flex items-center justify-between p-4 bg-slate-900/50 hover:bg-slate-800/80 border border-slate-800 hover:border-slate-700/60 transition-all duration-200 rounded-xl font-medium text-slate-300 hover:text-white text-sm">
                      <span>{t.syncSheets}</span>
                      <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </button>
                    <button className="w-full flex items-center justify-between p-4 bg-slate-900/50 hover:bg-slate-800/80 border border-slate-800 hover:border-slate-700/60 transition-all duration-200 rounded-xl font-medium text-slate-300 hover:text-white text-sm">
                      <span>{t.importExcel}</span>
                      <svg className="w-5 h-5 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Audit log & safety status */}
                <div className="bg-slate-900/20 backdrop-blur-xl border border-slate-900 rounded-2xl p-6 space-y-4">
                  <h3 className="text-base font-bold text-slate-200">{t.systemLog}</h3>
                  <div className="flex items-center justify-between p-3.5 bg-slate-900/50 border border-slate-800 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                      <span className="text-xs text-slate-400">Database Connection</span>
                    </div>
                    <span className="text-xs font-semibold text-emerald-400">{t.healthy}</span>
                  </div>
                  <div className="flex items-center justify-between p-3.5 bg-slate-900/50 border border-slate-800 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                      <span className="text-xs text-slate-400">Storage Backend (Local)</span>
                    </div>
                    <span className="text-xs font-semibold text-emerald-400">{t.healthy}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
