import React from 'react';

const NavItem = ({ icon, label, isActive, onClick, href }) => {
  const content = (
    <>
      <span className={`material-symbols-outlined ${isActive ? 'weight-fill' : ''}`}>{icon}</span>
      <span className="text-[10px] font-bold uppercase tracking-[0.1em]">{label}</span>
    </>
  );

  const baseClass = `flex flex-col items-center justify-center cursor-pointer transition-transform decoration-none ${
    isActive ? 'text-blue-500 translate-y-[-2px]' : 'text-slate-500 hover:text-blue-400'
  }`;

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={baseClass}>
        {content}
      </a>
    );
  }

  return (
    <div className={baseClass} onClick={onClick}>
      {content}
    </div>
  );
};

const BottomNavBar = ({ setPath, activeTab }) => {
  const navigate = (path) => {
    if (path.includes('#')) {
      const [pathname] = path.split('#');
      window.history.pushState({}, '', path);
      // Passa solo il pathname per evitare che il router di App.js fallisca
      setPath(pathname);
      // Forza l'evento popstate per far scattare lo scroll in Finale.js
      window.dispatchEvent(new Event('popstate'));
    } else {
      window.history.pushState({}, '', path);
      setPath(path);
    }
  };

  const navItems = [
    { id: 'home', icon: 'dashboard', label: 'HOME', path: '/finale' },
    { id: 'programma', icon: 'calendar_month', label: 'ORARI', path: '/programmazione' },
    { id: 'mappa', icon: 'map', label: 'MAPPA', path: '/mappa' },
    { id: 'luoghi', icon: 'place', label: 'LUOGHI', path: '/mappa-luoghi' },
    { id: 'prove', icon: 'emoji_events', label: 'PROVE', path: '/finale#prove' },
    { id: 'tesoro', icon: 'explore', label: 'TESORO', href: 'https://gare-oct.run.place/caccia-al-tesoro-tolfa' },
  ];

  return (
    <>
      <nav className="fixed bottom-8 w-full z-50 flex justify-around items-center h-20 px-2 pb-safe bg-slate-950/80 backdrop-blur-md rounded-t-3xl shadow-[0_-10px_20px_rgba(0,0,0,0.5)]">
        {navItems.map((item) => (
          <NavItem
            key={item.id}
            icon={item.icon}
            label={item.label}
            isActive={activeTab === item.id}
            href={item.href}
            onClick={item.path ? () => navigate(item.path) : item.onClick}
          />
        ))}
      </nav>

    </>
  );
};

export default BottomNavBar;
