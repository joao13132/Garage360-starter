

import React, { useEffect, useState, useMemo } from 'react';

import {
  Activity, ArrowUpRight, Bell, BookOpen, CarFront, CircleHelp,
  Gauge, Home, Layers3, Menu, Search, Settings2, ShieldCheck,
  Wrench, X, Zap
} from 'lucide-react';

import GaragePage from './GaragePage.jsx';

const modules = [
  { id: 'garage', title: 'Minha garagem', desc: 'Cadastre e consulte seus veículos.', icon: CarFront, tag: 'VEÍCULOS' },
  { id: 'compat', title: 'Compatibilidade', desc: 'Confira motores, peças e aplicações.', icon: Layers3, tag: 'PEÇAS' },
  { id: 'diagnostics', title: 'Diagnóstico', desc: 'Entenda sintomas e códigos de falha.', icon: Activity, tag: 'OBD2' },
  { id: 'tuning', title: 'Preparação', desc: 'Planeje modificações com segurança.', icon: Gauge, tag: 'PERFORMANCE' },
  { id: 'workshop', title: 'Oficina em casa', desc: 'Guias, ferramentas e procedimentos.', icon: Wrench, tag: 'APRENDA' },
  { id: 'library', title: 'Biblioteca técnica', desc: 'Especificações, diagramas e manuais.', icon: BookOpen, tag: 'DOCUMENTAÇÃO' },
];

const sampleCars = [
  { name: 'Mitsubishi Lancer', detail: 'Exemplo de veículo • versão a confirmar', type: 'Sedã' },
  { name: 'Volkswagen Golf', detail: 'Exemplo de veículo • versão a confirmar', type: 'Hatch' },
  { name: 'Honda Civic', detail: 'Exemplo de veículo • versão a confirmar', type: 'Sedã' },
];

export default function App() {
  const [active, setActive] = useState('Visão geral');
  const [query, setQuery] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  const filteredModules = useMemo(() => modules.filter(m =>
    `${m.title} ${m.desc} ${m.tag}`.toLowerCase().includes(query.toLowerCase())
  ), [query]);

  const nav = [
    { label: 'Visão geral', icon: Home },
    { label: 'Minha garagem', icon: CarFront },
    { label: 'Compatibilidade', icon: Layers3 },
    { label: 'Diagnóstico', icon: Activity },
    { label: 'Preparação', icon: Gauge },
    { label: 'Oficina em casa', icon: Wrench },
    { label: 'Biblioteca técnica', icon: BookOpen },
  ];

  function openGarage() {
    setActive('Minha garagem');
    setSelected(null);
    setMobileOpen(false);
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><Wrench size={21}/></div>
          <div>
            <strong>GARAGE<span>360</span></strong>
            <small>AUTOMOTIVE INTELLIGENCE</small>
          </div>
          <button className="mobile-close" onClick={() => setMobileOpen(false)} aria-label="Fechar menu">
            <X/>
          </button>
        </div>

        <div className="workspace-label">WORKSPACE</div>

        <nav>
          {nav.map(item => {
            const Icon = item.icon;

            return (
              <button
                key={item.label}
                className={`nav-item ${active === item.label ? 'active' : ''}`}
                onClick={() => {
                  setActive(item.label);
                  setSelected(null);
                  setMobileOpen(false);
                }}
              >
                <Icon size={18}/>
                <span>{item.label}</span>
                {item.label === 'Minha garagem' && <span className="nav-count">0</span>}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <CircleHelp size={18}/>
            <div>
              <b>Central de ajuda</b>
              <small>Aprenda a usar o Garage 360</small>
            </div>
            <ArrowUpRight size={15}/>
          </div>

          <div className="profile">
            <div className="avatar">G</div>
            <div>
              <b>Visitante</b>
              <small>Conta local de demonstração</small>
            </div>
            <Settings2 size={17}/>
          </div>
        </div>
      </aside>

      {mobileOpen && (
        <button
          className="scrim"
          onClick={() => setMobileOpen(false)}
          aria-label="Fechar menu"
        />
      )}

      <main className="main">
        <header className="topbar">
          <div className="top-left">
            <button
              className="menu-button"
              onClick={() => setMobileOpen(true)}
              aria-label="Abrir menu"
            >
              <Menu/>
            </button>

            <div className="breadcrumb">
              GARAGE 360 <span>/</span> <b>{active.toUpperCase()}</b>
            </div>
          </div>

          <div className="top-actions">
            <div className="system-status"><i/> SISTEMA ONLINE</div>
            <button className="icon-button" aria-label="Notificações">
              <Bell size={18}/>
            </button>
            <div className="top-avatar">G</div>
          </div>
        </header>

        {active === 'Minha garagem' ? (
          <GaragePage/>
        ) : active === 'Visão geral' ? (
          <div className="content">
            <section className="welcome-row">
              <div>
                <div className="eyebrow"><span/> SUA CENTRAL AUTOMOTIVA</div>
                <h1>
                  Conheça seu carro.<br/>
                  <em>Domine sua máquina.</em>
                </h1>
                <p className="intro">
                  Mecânica, compatibilidade, diagnóstico e preparação em um só lugar.
                </p>
              </div>

              <div className="date-chip">
                <Zap size={15}/> GARAGE 360 • BETA
              </div>
            </section>

            <section className="hero-panel">
              <div className="hero-copy">
                <div className="hero-kicker">COMECE POR AQUI</div>
                <h2>Seu próximo projeto<br/>começa na garagem.</h2>
                <p>
                  Adicione um veículo para acessar dados técnicos, peças compatíveis,
                  manutenção e possibilidades de preparação.
                </p>

                <button className="primary-button" onClick={openGarage}>
                  <CarFront size={17}/>
                  Adicionar meu veículo
                  <ArrowUpRight size={16}/>
                </button>
              </div>

              <div className="hero-art">
                <div className="hero-orbit orbit-one"/>
                <div className="hero-orbit orbit-two"/>
                <div className="hero-car-label">
                  <span>G360 / 001</span>
                  <b>BUILT FOR ENTHUSIASTS</b>
                </div>
                <img
                  src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1100&q=85"
                  alt="Carro esportivo em destaque"
                />
              </div>
            </section>

            <section className="section-heading">
              <div>
                <div className="eyebrow">FERRAMENTAS</div>
                <h2>Explore a plataforma</h2>
              </div>

              <div className="search-box">
                <Search size={17}/>
                <input
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder="Buscar ferramenta..."
                />
              </div>
            </section>

            <section className="module-grid">
              {filteredModules.map(m => {
                const Icon = m.icon;

                return (
                  <button
                    className="module-card"
                    key={m.id}
                    onClick={() => {
                      if (m.id === 'garage') {
                        openGarage();
                      } else {
                        setActive(m.title);
                        setSelected(m.title);
                      }
                    }}
                  >
                    <div className="module-top">
                      <div className="module-icon"><Icon size={20}/></div>
                      <ArrowUpRight size={17} className="card-arrow"/>
                    </div>

                    <div className="module-tag">{m.tag}</div>
                    <h3>{m.title}</h3>
                    <p>{m.desc}</p>
                  </button>
                );
              })}

              {filteredModules.length === 0 && (
                <div className="empty-state">
                  Nenhuma ferramenta encontrada. Tente outro termo.
                </div>
              )}
            </section>

            <section className="lower-grid">
              <div className="panel recent-panel">
                <div className="panel-heading">
                  <div>
                    <div className="eyebrow">SUA COLEÇÃO</div>
                    <h2>Veículos em destaque</h2>
                  </div>

                  <button className="text-button" onClick={openGarage}>
                    Ver garagem <ArrowUpRight size={15}/>
                  </button>
                </div>

                <div className="car-list">
                  {sampleCars.map((car, i) => (
                    <div className="car-row" key={car.name}>
                      <div className={`car-thumb car-${i}`}>
                        <CarFront size={25}/>
                      </div>
                      <div className="car-info">
                        <b>{car.name}</b>
                        <small>{car.detail}</small>
                      </div>
                      <span className="type-pill">{car.type}</span>
                    </div>
                  ))}
                </div>

                <div className="disclaimer">
                  Modelos ilustrativos. Nenhuma especificação ou compatibilidade foi validada nesta versão.
                </div>
              </div>

              <div className="panel roadmap-panel">
                <div className="eyebrow">NOSSO COMPROMISSO</div>
                <h2>Informação técnica.<br/><em>Decisões melhores.</em></h2>
                <p>
                  Compatibilidades e procedimentos serão apresentados com fontes,
                  versão do veículo e nível de confiança.
                </p>
                <div className="trust-line">
                  <ShieldCheck size={18}/>
                  <span>Segurança e precisão em primeiro lugar.</span>
                </div>
              </div>
            </section>

            <footer>
              <span>© 2026 GARAGE 360</span>
              <span>FEITO PARA QUEM VIVE O AUTOMOBILISMO <b>●</b></span>
            </footer>
          </div>
        ) : (
          <div className="content">
            <div className="eyebrow">GARAGE 360 / EM DESENVOLVIMENTO</div>
            <h1>{active}<em>.</em></h1>
            <p className="intro">
              Esta área será desenvolvida nas próximas etapas da plataforma.
            </p>
            <button className="primary-button" onClick={() => setActive('Visão geral')}>
              <Home size={17}/> Voltar ao início
            </button>
          </div>
        )}
      </main>

      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelected(null)}>
              <X size={19}/>
            </button>

            <div className="module-icon large">
              <CarFront size={23}/>
            </div>

            <div className="eyebrow">PRÓXIMA ETAPA</div>
            <h2>{selected}</h2>
            <p>
              Esta área está planejada para a próxima etapa de desenvolvimento.
              Vamos conectar formulários, banco de dados e informações técnicas verificadas.
            </p>

            <button className="primary-button" onClick={() => setSelected(null)}>
              Entendi
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
