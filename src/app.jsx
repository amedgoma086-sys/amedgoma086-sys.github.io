import React, { useState } from 'react';

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [activeReport, setActiveReport] = useState(null); // المتغير الجديد لتشغيل التقارير

  // ==========================================
  // 1. شاشة تسجيل الدخول
  // ==========================================
  if (!isLoggedIn) {
    return (
      <div className="login-wrapper" dir="rtl">
        <div className="login-box fade-in">
          <div className="brand-logo">إنجاز <span>ERP</span></div>
          <p className="brand-slogan">نظام الإدارة المتكامل</p>
          
          <form onSubmit={(e) => { e.preventDefault(); setIsLoggedIn(true); }}>
            <div className="input-group">
              <label><i className="fas fa-user-tie"></i> اسم المستخدم</label>
              <input type="text" placeholder="أدخل اسم المستخدم..." required />
            </div>
            <div className="input-group">
              <label><i className="fas fa-lock"></i> كلمة المرور</label>
              <input type="password" placeholder="أدخل كلمة المرور..." required />
            </div>
            <button type="submit" className="btn-login">دخول آمن للسيستم</button>
          </form>
          <div className="login-footer">Protected by Engaz Security | 2026</div>
        </div>
      </div>
    );
  }

  // ==========================================
  // 2. الواجهة الرئيسية للبرنامج
  // ==========================================
  return (
    <div className="app-container" dir="rtl">
      
      {/* --- القائمة الجانبية --- */}
      <aside className="sidebar">
        <div className="sidebar-header">إنجاز <span>ERP</span></div>
        <nav className="sidebar-nav">
          <button className={activeTab === 'dashboard' ? 'active' : ''} onClick={() => setActiveTab('dashboard')}><i className="fas fa-chart-pie"></i> لوحة التحكم</button>
          <button className={activeTab === 'sales' ? 'active' : ''} onClick={() => setActiveTab('sales')}><i className="fas fa-shopping-cart"></i> المبيعات</button>
          <button className={activeTab === 'purchases' ? 'active' : ''} onClick={() => setActiveTab('purchases')}><i className="fas fa-truck-loading"></i> المشتريات</button>
          <button className={activeTab === 'inventory' ? 'active' : ''} onClick={() => setActiveTab('inventory')}><i className="fas fa-boxes"></i> المخزن</button>
          <button className={activeTab === 'entities' ? 'active' : ''} onClick={() => setActiveTab('entities')}><i className="fas fa-users"></i> العملاء والموردين</button>
          <button className={activeTab === 'treasury' ? 'active' : ''} onClick={() => setActiveTab('treasury')}><i className="fas fa-vault"></i> الخزينة</button>
          <button className={activeTab === 'reports' ? 'active' : ''} onClick={() => {setActiveTab('reports'); setActiveReport(null);}}><i className="fas fa-file-invoice"></i> التقارير</button>
          <button className={activeTab === 'settings' ? 'active' : ''} onClick={() => setActiveTab('settings')}><i className="fas fa-cog"></i> الإعدادات</button>
          
          <button className="btn-logout" onClick={() => setIsLoggedIn(false)}><i className="fas fa-power-off"></i> تسجيل الخروج</button>
        </nav>
      </aside>

      {/* --- المحتوى الرئيسي --- */}
      <main className="main-content">
        <header className="top-header">
          <h2>{activeTab === 'dashboard' ? 'الرئيسية' : activeTab === 'reports' ? 'التقارير والتحليلات' : activeTab.toUpperCase()}</h2>
          <div className="user-profile">
            <span>أدمن النظام</span>
            <i className="fas fa-user-circle"></i>
          </div>
        </header>

        <section className="content-scroll-area">
          
          {/* 1. لوحة التحكم */}
          {activeTab === 'dashboard' && (
            <div className="tab-content fade-in">
              <div className="cards-grid">
                <div className="stat-card border-blue"><p>إجمالي المبيعات</p><h3>125,000 ج.م</h3></div>
                <div className="stat-card border-green"><p>رصيد الخزينة</p><h3>45,500 ج.م</h3></div>
                <div className="stat-card border-orange"><p>إجمالي المشتريات</p><h3>80,000 ج.م</h3></div>
                <div className="stat-card border-red"><p>فواتير آجلة</p><h3>12,300 ج.م</h3></div>
              </div>
              <div className="panel shadow">
                <h3 className="panel-title"><i className="fas fa-bolt"></i> آخر الحركات اليومية</h3>
                <table className="data-table">
                  <thead><tr><th>الوقت</th><th>البيان</th><th>القيمة</th><th>الحالة</th></tr></thead>
                  <tbody>
                    <tr><td>10:30 ص</td><td>مبيعات نقدية - فاتورة #1021</td><td>2,500 ج.م</td><td><span className="badge success">مكتمل</span></td></tr>
                    <tr><td>09:15 ص</td><td>شراء بضاعة - مورد شركة الأمل</td><td>15,000 ج.م</td><td><span className="badge warning">آجل</span></td></tr>
                    <tr><td>08:00 ص</td><td>مصروفات تشغيل - كهرباء</td><td>500 ج.م</td><td><span className="badge danger">مسدد</span></td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 2. المبيعات */}
          {activeTab === 'sales' && (
            <div className="tab-content fade-in">
              <div className="panel shadow">
                <div className="flex-between mb-20">
                  <button className="btn-primary">+ فاتورة مبيعات جديدة</button>
                  <input type="text" className="search-input" placeholder="بحث برقم الفاتورة أو العميل..." />
                </div>
                <table className="data-table">
                  <thead><tr><th>رقم الفاتورة</th><th>التاريخ</th><th>اسم العميل</th><th>الإجمالي</th><th>السداد</th><th>إجراء</th></tr></thead>
                  <tbody>
                    {[1,2,3,4,5].map(i => (
                      <tr key={i}><td>#SAL-100{i}</td><td>2026-05-11</td><td>عميل نقدي {i}</td><td>{i * 1250} ج.م</td><td><span className="badge success">نقدي</span></td><td><button className="btn-icon"><i className="fas fa-eye"></i></button></td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 3. المشتريات */}
          {activeTab === 'purchases' && (
            <div className="tab-content fade-in">
              <div className="panel shadow">
                <div className="flex-between mb-20">
                  <button className="btn-primary">+ فاتورة مشتريات</button>
                  <input type="text" className="search-input" placeholder="بحث في المشتريات..." />
                </div>
                <table className="data-table">
                  <thead><tr><th>رقم الفاتورة</th><th>التاريخ</th><th>المورد</th><th>الإجمالي</th><th>الخزينة</th></tr></thead>
                  <tbody>
                    <tr><td>#PUR-501</td><td>2026-05-10</td><td>شركة النور للإلكترونيات</td><td>45,000 ج.م</td><td><span className="badge warning">جزئي</span></td></tr>
                    <tr><td>#PUR-502</td><td>2026-05-09</td><td>مؤسسة الحمد</td><td>12,000 ج.م</td><td><span className="badge success">مدفوع</span></td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 4. المخزن */}
          {activeTab === 'inventory' && (
            <div className="tab-content fade-in">
              <div className="panel shadow">
                <div className="flex-between mb-20">
                  <button className="btn-primary">+ إضافة صنف جديد</button>
                  <input type="text" className="search-input" placeholder="بحث باسم الصنف أو الباركود..." />
                </div>
                <table className="data-table">
                  <thead><tr><th>الكود</th><th>اسم الصنف</th><th>التصنيف</th><th>الكمية</th><th>سعر البيع</th><th>الحالة</th></tr></thead>
                  <tbody>
                    <tr><td>10101</td><td>لاب توب ديل 7510</td><td>أجهزة</td><td>5</td><td>15,000 ج.م</td><td><span className="badge danger">نواقص</span></td></tr>
                    <tr><td>10102</td><td>شاشة سامسونج 24 بوصة</td><td>شاشات</td><td>24</td><td>3,500 ج.م</td><td><span className="badge success">متوفر</span></td></tr>
                    <tr><td>10103</td><td>ماوس لوجيتك لاسلكي</td><td>إكسسوارات</td><td>50</td><td>450 ج.م</td><td><span className="badge success">متوفر</span></td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 5. العملاء والموردين */}
          {activeTab === 'entities' && (
            <div className="tab-content fade-in">
              <div className="panel shadow">
                <div className="flex-between mb-20">
                  <button className="btn-primary">+ إضافة جهة اتصال</button>
                </div>
                <table className="data-table">
                  <thead><tr><th>الاسم</th><th>النوع</th><th>رقم الهاتف</th><th>الرصيد الافتتاحي</th><th>الرصيد الحالي</th></tr></thead>
                  <tbody>
                    <tr><td>أحمد الجندي</td><td>عميل</td><td>01122334455</td><td>0 ج.م</td><td><strong className="text-danger">1,500 ج.م عليه</strong></td></tr>
                    <tr><td>شركة التوحيد</td><td>مورد</td><td>01099887766</td><td>0 ج.م</td><td><strong className="text-success">5,000 ج.م لنا</strong></td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 6. الخزينة */}
          {activeTab === 'treasury' && (
            <div className="tab-content fade-in">
               <div className="cards-grid mb-20">
                <div className="stat-card border-green"><p>الخزينة الرئيسية (كاش)</p><h3>30,000 ج.م</h3></div>
                <div className="stat-card border-blue"><p>البنك (فيزا/تحويل)</p><h3>15,500 ج.م</h3></div>
              </div>
              <div className="panel shadow">
                <h3 className="panel-title">سجل النقدية</h3>
                <table className="data-table">
                  <thead><tr><th>التاريخ</th><th>النوع</th><th>البيان</th><th>وارد</th><th>منصرف</th></tr></thead>
                  <tbody>
                    <tr><td>2026-05-11</td><td>إيراد</td><td>مبيعات نقدية</td><td>2,500 ج.م</td><td>-</td></tr>
                    <tr><td>2026-05-11</td><td>مصروف</td><td>بوفيه ونظافة</td><td>-</td><td>150 ج.م</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 7. التقارير (بالتحديث الجديد) */}
          {activeTab === 'reports' && (
            <div className="tab-content fade-in">
              {!activeReport ? (
                // قائمة التقارير
                <div className="cards-grid">
                  <div className="panel shadow text-center cursor-pointer hover-up" onClick={() => setActiveReport('profit')}>
                    <i className="fas fa-chart-bar fa-3x text-blue mb-10"></i>
                    <h3>تقرير الأرباح والخسائر</h3>
                  </div>
                  <div className="panel shadow text-center cursor-pointer hover-up" onClick={() => setActiveReport('inventory')}>
                    <i className="fas fa-boxes fa-3x text-orange mb-10"></i>
                    <h3>جرد المخزن وحركة الأصناف</h3>
                  </div>
                  <div className="panel shadow text-center cursor-pointer hover-up" onClick={() => setActiveReport('statement')}>
                    <i className="fas fa-users fa-3x text-green mb-10"></i>
                    <h3>كشف حساب عميل/مورد</h3>
                  </div>
                </div>
              ) : (
                // تفاصيل التقرير
                <div className="report-detail fade-in">
                  <button className="btn-secondary mb-20" onClick={() => setActiveReport(null)}>
                    <i className="fas fa-arrow-right"></i> رجوع لقائمة التقارير
                  </button>

                  {/* تقرير الأرباح */}
                  {activeReport === 'profit' && (
                    <div className="panel shadow">
                      <h3 className="panel-title text-blue"><i className="fas fa-chart-bar"></i> تقرير الأرباح والخسائر (الشهر الحالي)</h3>
                      <div className="cards-grid mb-20">
                        <div className="stat-card border-blue"><p>إجمالي الإيرادات</p><h3>125,000 ج.م</h3></div>
                        <div className="stat-card border-red"><p>إجمالي المصروفات</p><h3>20,000 ج.م</h3></div>
                        <div className="stat-card border-green"><p>صافي الربح</p><h3>105,000 ج.م</h3></div>
                      </div>
                      <table className="data-table">
                        <thead><tr><th>البند</th><th>القيمة</th><th>ملاحظات</th></tr></thead>
                        <tbody>
                          <tr><td>مبيعات فترة مايو</td><td>125,000 ج.م</td><td>-</td></tr>
                          <tr><td>مشتريات بضاعة</td><td>15,000 ج.م</td><td>-</td></tr>
                          <tr><td>إيجار وكهرباء</td><td>5,000 ج.م</td><td>مصروفات تشغيل</td></tr>
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* تقرير الجرد */}
                  {activeReport === 'inventory' && (
                    <div className="panel shadow">
                      <h3 className="panel-title text-orange"><i className="fas fa-boxes"></i> جرد المخزن وحركة الأصناف</h3>
                      <table className="data-table">
                        <thead><tr><th>اسم الصنف</th><th>الرصيد السابق</th><th>الوارد</th><th>المنصرف</th><th>الرصيد الحالي</th></tr></thead>
                        <tbody>
                          <tr><td>لاب توب ديل 7510</td><td>10</td><td>5</td><td>10</td><td><strong>5</strong></td></tr>
                          <tr><td>شاشة سامسونج 24</td><td>30</td><td>0</td><td>6</td><td><strong>24</strong></td></tr>
                          <tr><td>ماوس لوجيتك</td><td>60</td><td>20</td><td>30</td><td><strong>50</strong></td></tr>
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* كشف الحساب */}
                  {activeReport === 'statement' && (
                    <div className="panel shadow">
                      <div className="flex-between mb-20">
                        <h3 className="panel-title text-green"><i className="fas fa-users"></i> كشف حساب تفصيلي</h3>
                        <select className="search-input" style={{width: '250px'}}>
                          <option>أحمد الجندي (عميل)</option>
                          <option>شركة التوحيد (مورد)</option>
                        </select>
                      </div>
                      <table className="data-table">
                        <thead><tr><th>التاريخ</th><th>البيان</th><th>مدين (عليه)</th><th>دائن (له)</th><th>الرصيد</th></tr></thead>
                        <tbody>
                          <tr><td>2026-05-01</td><td>رصيد افتتاحي</td><td>0</td><td>0</td><td>0</td></tr>
                          <tr><td>2026-05-05</td><td>فاتورة مبيعات #1010</td><td>2,500</td><td>0</td><td>2,500 مدين</td></tr>
                          <tr><td>2026-05-10</td><td>دفعة نقدية (سداد)</td><td>0</td><td>1,000</td><td>1,500 مدين</td></tr>
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* 8. الإعدادات */}
          {activeTab === 'settings' && (
            <div className="tab-content fade-in">
              <div className="panel shadow">
                <h3 className="panel-title">إعدادات النظام الأساسية</h3>
                <div className="settings-grid">
                  <div className="input-group">
                    <label>اسم الشركة / المحل</label>
                    <input type="text" defaultValue="إنجاز للبرمجيات والتجارة" className="search-input" />
                  </div>
                  <div className="input-group">
                    <label>نسبة الضريبة الافتراضية (%)</label>
                    <input type="number" defaultValue="14" className="search-input" />
                  </div>
                </div>
                <button className="btn-primary mt-20">حفظ الإعدادات</button>
              </div>
            </div>
          )}

        </section>
      </main>
    </div>
  );
};

export default App;