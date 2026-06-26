import React, { useState } from 'react';

function App() {
  // --- AUTHENTICATION STATE ---
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authView, setAuthView] = useState('login'); // 'login' or 'register'
  const [authForm, setAuthForm] = useState({ name: '', email: '', password: '' });
  const [authError, setAuthError] = useState('');

  // --- PORTAL INTERACTIVE STATE ---
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('education');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [feedbackType, setFeedbackType] = useState('सुझाव');
  const [feedbackText, setFeedbackText] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Tab Data for Core Pillars
  const tabData = {
    education: {
      title: 'आधुनिक शिक्षा (Modern Education)',
      desc: 'सूर्यपुरा में अब स्मार्ट क्लासरूम और 24/7 डिजिटल लाइब्रेरी की सुविधा है। हमारा लक्ष्य हर बच्चे को कोडिंग और विज्ञान की आधुनिक शिक्षा देना है।',
      image: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&q=80&w=800',
      stats: '100% साक्षरता लक्ष्य'
    },
    agriculture: {
      title: 'उन्नत किसान (Smart Agriculture)',
      desc: 'ड्रोन तकनीक, सॉइल टेस्टिंग लैब और सीधा ई-मंडी (e-Mandi) संपर्क। किसान अब अपनी फसल का सही दाम सीधा मोबाइल से प्राप्त कर रहे हैं।',
      image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&q=80&w=800',
      stats: '200+ किसान जुड़े'
    },
    infrastructure: {
      title: 'पक्की सड़क व बिजली (Infrastructure)',
      desc: 'गांव के हर कोने में सोलर स्ट्रीट लाइट, पक्की सड़कें और 24 घंटे स्वच्छ पेयजल की आपूर्ति सुनिश्चित की गई है।',
      image: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&q=80&w=800',
      stats: '100% विद्युतीकरण'
    }
  };

  // --- AUTH HANDLERS ---
  const handleAuthSubmit = (e) => {
    e.preventDefault();
    setAuthError('');

    if (authView === 'register') {
      if (!authForm.name || !authForm.email || !authForm.password) {
        setAuthError('कृपया सभी विवरण भरें। (Please fill all details)');
        return;
      }
      // Simulate successful registration and switch to login
      alert('पंजीकरण सफल! कृपया लॉगिन करें। (Registration Successful! Please Login)');
      setAuthView('login');
    } else {
      if (!authForm.email || !authForm.password) {
        setAuthError('कृपया ईमेल और पासवर्ड दर्ज करें।');
        return;
      }
      // Simulate successful login
      setIsLoggedIn(true);
    }
  };

  const handleInputChange = (e) => {
    setAuthForm({ ...authForm, [e.target.name]: e.target.value });
  };

  // --- NAVIGATION SMOOTH SCROLL ACCELERATOR ---
  const handleTabNavigation = (tabKey) => {
    setActiveTab(tabKey);
    setMobileMenuOpen(false);
    // Automatically focus and scroll viewport to the details card
    const targetElement = document.getElementById('initiatives');
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (feedbackText.trim() === '') return;
    setFormSubmitted(true);
    setTimeout(() => {
      setFeedbackText('');
      setFormSubmitted(false);
    }, 4000);
  };

  // --- CONDITION 1: RENDER LOGIN / REGISTER CARD GATEWAY ---
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-light px-4 py-12 relative overflow-hidden">
        {/* Background Decorative Blobs */}
        <div className="absolute w-96 h-96 rounded-full bg-green-200/40 -top-20 -left-20 blur-3xl"></div>
        <div className="absolute w-96 h-96 rounded-full bg-amber-200/30 -bottom-20 -right-20 blur-3xl"></div>

        <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden border border-gray-100 z-10">
          <div className="bg-gradient-to-br from-brand-green to-emerald-800 p-8 text-white text-center">
            <h2 className="text-3xl font-black tracking-tight">सूर्यपुरा पोर्टल</h2>
            <p className="text-green-100 text-xs font-medium tracking-widest uppercase mt-1">Suryapura Development Gateway</p>
          </div>

          <form onSubmit={handleAuthSubmit} className="p-8 space-y-5">
            {authError && (
              <div className="p-3 bg-red-50 text-red-600 text-xs font-bold rounded-xl border border-red-100">
                ⚠️ {authError}
              </div>
            )}

            {authView === 'register' && (
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">पूरा नाम (Full Name)</label>
                <input 
                  type="text" 
                  name="name"
                  value={authForm.name}
                  onChange={handleInputChange}
                  placeholder="Rakesh Kumar" 
                  className="w-full p-3.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green transition-all"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">ईमेल पता (Email Address)</label>
              <input 
                type="email" 
                name="email"
                value={authForm.email}
                onChange={handleInputChange}
                placeholder="name@example.com" 
                className="w-full p-3.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">पासवर्ड (Password)</label>
              <input 
                type="password" 
                name="password"
                value={authForm.password}
                onChange={handleInputChange}
                placeholder="••••••••" 
                className="w-full p-3.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green transition-all"
              />
            </div>

            <button 
              type="submit" 
              className="w-full bg-brand-green text-white p-4 rounded-xl font-bold text-sm hover:bg-green-700 transition-colors shadow-md shadow-green-700/10 mt-2"
            >
              {authView === 'login' ? 'प्रवेश करें (Login)' : 'खाता बनाएं (Register)'}
            </button>

            <div className="text-center pt-2">
              <button 
                type="button"
                onClick={() => {
                  setAuthView(authView === 'login' ? 'register' : 'login');
                  setAuthError('');
                }}
                className="text-xs text-gray-500 hover:text-brand-green font-bold underline transition-colors"
              >
                {authView === 'login' ? 'नया खाता बनाएं? Register Here' : 'पहले से खाता है? Login Here'}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // --- CONDITION 2: MAIN HOMEPAGE RENDER (ACCESSIBLE ONLY ON SUCCESSFUL LOGIN) ---
  return (
    <div className="min-h-screen bg-neutral-50 font-sans antialiased text-brand-dark flex flex-col justify-between">
      
      <div>
        {/* RESPONSIVE NAVIGATION WITH CLICK ANCHOR ACCELERATION */}
        <nav className="bg-white shadow-sm sticky top-0 z-50 border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-20 items-center">
              
              <div className="text-2xl font-black text-brand-green tracking-tight cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
                 सूर्यपुरा<span className="text-brand-gold">.</span>
              </div>

              {/* Fixed Desktop Navigation Click Handlers */}
              <div className="hidden md:flex space-x-8 font-semibold text-sm">
                <button onClick={() => handleTabNavigation('education')} className={`${activeTab === 'education' ? 'text-brand-green border-b-2 border-brand-green' : 'text-gray-500 hover:text-brand-green'} transition-all pb-1 cursor-pointer`}>शिक्षा</button>
                <button onClick={() => handleTabNavigation('agriculture')} className={`${activeTab === 'agriculture' ? 'text-brand-green border-b-2 border-brand-green' : 'text-gray-500 hover:text-brand-green'} transition-all pb-1 cursor-pointer`}>किसान (Agriculture)</button>
                <button onClick={() => handleTabNavigation('infrastructure')} className={`${activeTab === 'infrastructure' ? 'text-brand-green border-b-2 border-brand-green' : 'text-gray-500 hover:text-brand-green'} transition-all pb-1 cursor-pointer`}>सड़क (Infrastructure)</button>
                <a href="#social-hub" className="text-gray-500 hover:text-brand-green transition-colors flex items-center">सोशल मीडिया</a>
                <a href="#grievance-desk" className="text-gray-500 hover:text-brand-green transition-colors flex items-center">शिकायत प्रकोष्ठ</a>
              </div>

              <div className="hidden md:flex items-center gap-4">
                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="bg-brand-green text-white px-6 py-2.5 rounded-full font-bold text-sm hover:bg-green-700 transition-all shadow-md transform active:scale-95 cursor-pointer"
                >
                  डिजिटल पहचान
                </button>
                <button 
                  onClick={() => setIsLoggedIn(false)}
                  className="text-xs text-red-600 font-bold hover:underline cursor-pointer"
                >
                  Log Out
                </button>
              </div>

              <div className="md:hidden flex items-center">
                <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-gray-600 focus:outline-none p-2">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {mobileMenuOpen ? (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    ) : (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                    )}
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden bg-white px-4 pt-2 pb-6 space-y-3 border-t border-gray-100 shadow-inner">
              <button onClick={() => handleTabNavigation('education')} className="block w-full text-left py-2 font-medium text-gray-700">शिक्षा मॉडल</button>
              <button onClick={() => handleTabNavigation('agriculture')} className="block w-full text-left py-2 font-medium text-gray-700">कृषि सुधार</button>
              <button onClick={() => handleTabNavigation('infrastructure')} className="block w-full text-left py-2 font-medium text-gray-700">सड़क एवं विकास</button>
              <a href="#social-hub" onClick={() => setMobileMenuOpen(false)} className="block py-2 font-medium text-gray-700">सोशल अपडेट्स</a>
              <a href="#grievance-desk" onClick={() => setMobileMenuOpen(false)} className="block py-2 font-medium text-gray-700">शिकायत व सुझाव</a>
              <div className="pt-2 flex flex-col gap-2">
                <button onClick={() => { setIsModalOpen(true); setMobileMenuOpen(false); }} className="w-full bg-brand-green text-white py-3 rounded-xl font-bold text-center block">डिजिटल पहचान पत्र</button>
                <button onClick={() => setIsLoggedIn(false)} className="w-full text-center bg-red-50 text-red-600 py-2 rounded-xl text-xs font-bold">Log Out</button>
              </div>
            </div>
          )}
        </nav>

        {/* PREMIUM HERO BANNER SECTION */}
        <section className="relative w-full min-h-[80vh] flex items-center bg-brand-light overflow-hidden py-12 md:py-0">
          <div className="absolute inset-0 z-0">
            <img src="https://images.unsplash.com/photo-1595841696677-6489ff3f8cd1?auto=format&fit=crop&q=80&w=2000" alt="Rural context" className="w-full h-full object-cover opacity-10" />
            <div className="absolute inset-0 bg-gradient-to-r from-brand-light via-brand-light/95 to-transparent"></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
                <span className="inline-flex py-1.5 px-4 rounded-full bg-green-100 text-brand-green font-bold text-xs uppercase tracking-wider border border-green-200">
                  मॉडल विलेज डेशबोर्ड • Live Demo
                </span>
                <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-brand-dark leading-tight">
                  सूर्यपुरा ग्राम <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-green to-emerald-500">विकास क्रांति</span>
                </h1>
                <p className="text-base sm:text-lg text-gray-600 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                  एक आत्मनिर्भर गांव की परिकल्पना। आधुनिक शिक्षा ढांचा, स्मार्ट खेतीबाड़ी उपकरण, और एकीकृत डिजिटल निवासी पहचान पत्र।
                </p>
                <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
                  <button onClick={() => handleTabNavigation('education')} className="bg-brand-green text-center text-white px-8 py-4 rounded-full font-bold text-base hover:bg-green-700 hover:shadow-lg transition-all transform hover:-translate-y-0.5 shadow-md cursor-pointer">
                    परियोजनाएं देखें
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 flex justify-center">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-white bg-white max-w-sm transform lg:rotate-2 hover:rotate-0 transition-transform duration-500">
                  <img src="https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&q=80&w=800" alt="Development Ambassador" className="w-full h-80 object-cover" />
                  <div className="p-6 bg-gradient-to-t from-gray-900 to-gray-800 text-white">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-extrabold text-xl tracking-wide">श्री राम सिंह</p>
                        <p className="text-green-400 text-xs font-semibold uppercase tracking-wider mt-0.5">प्रधान एवं विकास दूत</p>
                      </div>
                      <span className="bg-brand-gold/20 text-brand-gold px-3 py-1 rounded-md text-xs font-bold border border-brand-gold/30">Visionary Leader</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* INTERACTIVE TABS MAIN CARD ANCHOR */}
        <section id="initiatives" className="py-24 bg-white scroll-mt-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark mb-3">विकास के मुख्य आधार स्तंभ</h2>
              <p className="text-gray-500 font-medium">पारंपरिक ग्रामीण मूल्यों और आधुनिकतम तकनीक का उत्कृष्ट संगम</p>
              <div className="w-16 h-1.5 bg-brand-green mx-auto mt-4 rounded-full"></div>
            </div>

            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {Object.keys(tabData).map((key) => (
                <button
                  key={key}
                  onClick={() => handleTabNavigation(key)}
                  className={`px-6 py-3 rounded-full font-bold text-sm transition-all flex items-center gap-2 cursor-pointer ${
                    activeTab === key 
                    ? 'bg-brand-green text-white shadow-lg shadow-green-700/20 transform -translate-y-0.5' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <span>{key === 'education' ? '📚' : key === 'agriculture' ? '🌾' : '🛣️'}</span>
                  {key === 'education' ? 'शिक्षा' : key === 'agriculture' ? 'कृषि (Agriculture)' : 'इंफ्रास्ट्रक्चर (Infrastructure)'}
                </button>
              ))}
            </div>

            <div className="bg-brand-light p-6 sm:p-10 lg:p-16 rounded-3xl border border-green-100/50 flex flex-col lg:flex-row items-center gap-12">
              <div className="w-full lg:w-1/2 space-y-6">
                <h3 className="text-2xl sm:text-3xl font-black text-brand-dark">{tabData[activeTab].title}</h3>
                <p className="text-gray-600 text-base sm:text-lg leading-relaxed">{tabData[activeTab].desc}</p>
                <div className="inline-flex items-center gap-2 bg-white px-4 py-2.5 rounded-xl border border-gray-200/60 shadow-sm text-sm font-extrabold text-brand-green">
                  <span className="w-2 h-2 rounded-full bg-brand-gold animate-ping"></span>
                  {tabData[activeTab].stats}
                </div>
              </div>
              <div className="w-full lg:w-1/2">
                <img src={tabData[activeTab].image} alt={tabData[activeTab].title} className="rounded-2xl shadow-xl w-full h-64 sm:h-80 object-cover border-4 border-white" />
              </div>
            </div>
          </div>
        </section>

        {/* SOCIAL MEDIA POSTS */}
        <section id="social-hub" className="py-24 bg-gray-100/60 border-t border-b border-gray-200/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark mb-3">सोशल मीडिया संदेश बोर्ड</h2>
              <p className="text-gray-500 font-medium">डिजिटल ग्राम संवाद — जन जन तक सीधी पहुंच</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-200/60 flex flex-col justify-between">
                <div>
                  <div className="p-4 flex items-center justify-between border-b border-gray-100">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-brand-green/10 flex items-center justify-center font-bold text-brand-green">सूर्य</div>
                      <div>
                        <p className="font-bold text-sm text-gray-800">सूर्यपुरा ग्राम विकास पंचायत</p>
                        <p className="text-xs text-gray-400">@SuryapuraGram • 2 घंटे पहले</p>
                      </div>
                    </div>
                    <span className="text-blue-500 text-xs font-bold">💙 Verified</span>
                  </div>
                  <div className="p-5 space-y-3">
                    <p className="text-sm text-gray-700 font-medium">🌾 आज हमारे विकास दूत श्री राम सिंह जी के नेतृत्व में नए डिजिटल सॉइल हेल्थ कार्ड का वितरण संपन्न हुआ। तकनीकी प्रगति ही हमारी असली ताकत है!</p>
                  </div>
                  <img src="https://images.unsplash.com/photo-1592417817098-8f3d6eb18865?auto=format&fit=crop&q=80&w=600" alt="Farmer meet" className="w-full h-48 object-cover" />
                </div>
                <div className="p-4 bg-gray-50 flex justify-between text-xs font-bold text-gray-500 border-t border-gray-100">
                  <span>👍 1.2K Likes</span><span>🔄 340 Shares</span>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-200/60 flex flex-col justify-between">
                <div>
                  <div className="p-4 flex items-center justify-between border-b border-gray-100">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-brand-green/10 flex items-center justify-center font-bold text-brand-green">सूर्य</div>
                      <div>
                        <p className="font-bold text-sm text-gray-800">सूर्यपुरा ग्राम विकास पंचायत</p>
                        <p className="text-xs text-gray-400">@SuryapuraGram • Yesterday</p>
                      </div>
                    </div>
                    <span className="text-blue-500 text-xs font-bold">💙 Verified</span>
                  </div>
                  <div className="p-5 space-y-3">
                    <p className="text-sm text-gray-700 font-medium">📚 गर्व का क्षण! पंचायत प्राथमिक विद्यालय में पहली कोडिंग और कंप्यूटर लैब की शुरुआत। गांव के बच्चे अब ग्लोबल स्किल्स सीखेंगे।</p>
                  </div>
                  <img src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=600" alt="Children learning" className="w-full h-48 object-cover" />
                </div>
                <div className="p-4 bg-gray-50 flex justify-between text-xs font-bold text-gray-500 border-t border-gray-100">
                  <span>👍 2.8K Likes</span><span>🔄 612 Shares</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SUGGESTION & GRIEVANCE FORM */}
        <section id="grievance-desk" className="py-24 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-gray-100">
              <div className="text-center mb-8">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-dark">डिजिटल शिकायत एवं सुझाव प्रकोष्ठ</h3>
                <p className="text-sm text-gray-500 mt-1">आपकी आवाज़, सीधे पंचायत तक।</p>
              </div>
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">श्रेणी चयन (Select Category)</label>
                  <div className="grid grid-cols-2 gap-4">
                    <button type="button" onClick={() => setFeedbackType('सुझाव')} className={`p-3 rounded-xl font-bold text-sm border transition-all cursor-pointer ${feedbackType === 'सुझाव' ? 'bg-green-50 text-brand-green border-brand-green' : 'bg-white text-gray-600 border-gray-200'}`}>💡 रचनात्मक सुझाव</button>
                    <button type="button" onClick={() => setFeedbackType('शिकायत')} className={`p-3 rounded-xl font-bold text-sm border transition-all cursor-pointer ${feedbackType === 'शिकायत' ? 'bg-red-50 text-red-600 border-red-500' : 'bg-white text-gray-600 border-gray-200'}`}>⚠️ जन शिकायत</button>
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-bold text-gray-700 mb-2">विवरण दर्ज करें (Details)</label>
                  <textarea id="message" rows="4" value={feedbackText} onChange={(e) => setFeedbackText(e.target.value)} placeholder={feedbackType === 'सुझाव' ? 'गांव के विकास के लिए अपना विचार लिखें...' : 'सड़क, पानी, या बिजली की समस्या के बारे में लिखें...'} className="w-full p-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green text-sm transition-all"></textarea>
                </div>
                <button type="submit" className="w-full bg-brand-dark text-white p-4 rounded-xl font-bold text-base hover:bg-gray-800 transition-colors shadow-md cursor-pointer">सुरक्षित रूप से सबमिट करें</button>
              </form>
              {formSubmitted && (
                <div className="mt-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-brand-green font-bold text-sm text-center animate-bounce">🎉 धन्यवाद! आपकी {feedbackType} डिजिटल सर्वर पर सुरक्षित रूप से दर्ज कर ली गई है।</div>
              )}
            </div>
          </div>
        </section>
      </div>

      {/* --- BRAND FOOTER SECTION --- */}
      <footer className="bg-brand-dark text-gray-400 text-sm py-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="text-white font-bold text-lg mb-3">सूर्यपुरा ग्राम पंचायत</h4>
              <p className="text-xs leading-relaxed max-w-sm">तकनीकी समावेशन के माध्यम से ग्रामीण क्षेत्रों का सशक्तिकरण। एक आदर्श आत्मनिर्भर स्मार्ट ग्राम मॉडल।</p>
            </div>
            <div>
              <h4 className="text-white font-bold text-sm mb-3">महत्वपूर्ण लिंक्स</h4>
              <ul className="space-y-2 text-xs">
                <li><button onClick={() => handleTabNavigation('education')} className="hover:text-white transition-colors cursor-pointer">शिक्षा पोर्टल</button></li>
                <li><button onClick={() => handleTabNavigation('agriculture')} className="hover:text-white transition-colors cursor-pointer">किसान कल्याण योजना</button></li>
                <li><button onClick={() => handleTabNavigation('infrastructure')} className="hover:text-white transition-colors cursor-pointer">बुनियादी ढांचा रिपोर्ट</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold text-sm mb-3">आपातकालीन संपर्क</h4>
              <p className="text-xs">📍 ग्राम सचिवालय, मुख्य मार्ग सूर्यपुरा</p>
              <p className="text-xs mt-1">📞 हेल्पडेस्क: +91 1800-XXX-XXXX</p>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-6 text-center text-xs flex flex-col sm:flex-row justify-between items-center gap-4">
            <p>© 2026 सूर्यपुरा ग्राम विकास परिषद। सभी अधिकार सुरक्षित।</p>
            <p className="text-gray-600">Designed with Premium Intent & Complete Interactivity</p>
          </div>
        </div>
      </footer>

      {/* DIGITAL RESIDENT CARD MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl relative border border-gray-100">
            <button onClick={() => setIsModalOpen(false)} className="absolute top-4 right-4 bg-black/10 hover:bg-black/20 text-gray-800 rounded-full p-2 transition-colors z-10">✕</button>
            <div className="bg-gradient-to-br from-brand-green to-emerald-700 p-6 text-white text-center">
              <h3 className="text-2xl font-black tracking-wide">ई-ग्राम पहचान</h3>
              <p className="text-green-100 text-xs font-semibold tracking-wider uppercase mt-0.5">Suryapura Identity Node</p>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-20 h-20 bg-gray-100 rounded-full border-2 border-brand-green shadow-sm overflow-hidden flex-shrink-0">
                  <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200" alt="Resident" className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Village Resident</p>
                  <p className="text-lg font-black text-gray-800">राकेश कुमार</p>
                  <p className="text-xs text-brand-green font-bold bg-green-50 px-2 py-0.5 rounded border border-green-100 inline-block mt-1">ID: SP-2026-984</p>
                </div>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="w-full bg-brand-dark text-white py-3 rounded-xl font-bold text-sm hover:bg-gray-800 transition-colors">सुरक्षित बंद करें</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;