import { useState } from 'react';
import { C, PRODUTOS_INIT, TRANS_INIT, AJUSTES_INIT } from './constants';
import { statusProduto, contagemProduto } from './logic';
import { ThemeToggle } from './components/UI';
import Dashboard from './components/Dashboard';
import Estoque   from './components/Estoque';
import Locacoes  from './components/Locacoes';
import Anuario   from './components/Anuario';
import Ajustes   from './components/Ajustes';

const NAV = [
  { key: 'dashboard', label: 'Dashboard',          sub: 'Painel executivo',            icon: '◆' },
  { key: 'estoque',   label: 'Catálogo & Estoque', sub: 'Modelos e grade de tamanhos', icon: '▤' },
  { key: 'locacoes',  label: 'Vendas e Locações',  sub: 'Avulsa · Padronizada',         icon: '✎' },
  { key: 'anuario',   label: 'Anuário',            sub: 'Agenda e disponibilidade',     icon: '▦' },
  { key: 'ajustes',   label: 'Ateliê',             sub: 'Ajustes e devoluções',         icon: '✂' },
];

export default function App() {
  const [page,     setPage]     = useState('dashboard');
  const [produtos, setProdutos] = useState(PRODUTOS_INIT);
  const [trans,    setTrans]    = useState(TRANS_INIT);
  const [ajustes,  setAjustes]  = useState(AJUSTES_INIT);

  const nav = NAV.find((n) => n.key === page);
  const contagens = produtos.map((p) => contagemProduto(p, trans, ajustes));
  const disp = contagens.reduce((s, c) => s + c.disponivel, 0);
  const alug = contagens.reduce((s, c) => s + c.alugado, 0);

  return (
    <div style={{ display: 'flex', height: '100vh', background: C.bg, color: C.text, fontFamily: C.fontSans }}>

      {/* ── Sidebar ── */}
      <aside style={{
        width: 240, flexShrink: 0, background: C.sidebar, color: C.sidebarText,
        display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden',
      }}>
        {/* faixa dourada decorativa */}
        <div style={{ position: 'absolute', top: 0, left: 0, width: 3, height: '100%', background: `linear-gradient(180deg, ${C.gold}, transparent 60%)` }} />

        <div style={{ padding: '26px 22px 20px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <p style={{ fontFamily: C.fontDisplay, fontSize: 19, fontWeight: 700, color: C.gold, margin: 0, letterSpacing: '0.08em' }}>
            APOLLO RIGOR
          </p>
          <p style={{ fontSize: 9, color: 'rgba(237,230,214,0.5)', margin: '5px 0 0', letterSpacing: '0.22em' }}>
            SISTEMA DE GESTÃO
          </p>
        </div>

        <nav style={{ padding: '16px 12px', flex: 1 }}>
          {NAV.map(({ key, label, sub, icon }) => {
            const active = page === key;
            return (
              <button
                key={key}
                onClick={() => setPage(key)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 11, width: '100%',
                  padding: '10px 13px', borderRadius: 9, cursor: 'pointer',
                  marginBottom: 4, textAlign: 'left',
                  background: active ? 'rgba(203,163,92,0.14)' : 'transparent',
                  border: 'none', borderLeft: active ? `2px solid ${C.gold}` : '2px solid transparent',
                  fontFamily: 'inherit',
                }}
              >
                <span style={{ fontSize: 13, color: active ? C.gold : 'rgba(237,230,214,0.45)', width: 16, textAlign: 'center' }}>{icon}</span>
                <span style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: 13, fontWeight: active ? 700 : 500, color: active ? '#F4EFE3' : 'rgba(237,230,214,0.82)' }}>{label}</span>
                  <span style={{ fontSize: 9.5, color: 'rgba(237,230,214,0.4)', marginTop: 1 }}>{sub}</span>
                </span>
              </button>
            );
          })}
        </nav>

        <div style={{ padding: '16px 20px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          <p style={{ fontSize: 10, color: 'rgba(237,230,214,0.35)', margin: 0, letterSpacing: '0.04em' }}>
            Moda masculina & cerimônia
          </p>
        </div>
      </aside>

      {/* ── Main ── */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <header style={{
          padding: '16px 30px', borderBottom: `1px solid ${C.border}`,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0,
          background: C.bgElevated,
        }}>
          <div>
            <p style={{ fontFamily: C.fontDisplay, fontSize: 16.5, fontWeight: 600, margin: 0, letterSpacing: '0.01em', color: C.text }}>{nav.label}</p>
            <p style={{ fontSize: 11.5, color: C.textSub, margin: '2px 0 0' }}>{nav.sub}</p>
          </div>
          <div style={{ display: 'flex', gap: 18, alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: 18, fontSize: 11.5, color: C.textSub }}>
              <span><span style={{ color: 'var(--status-green-fg)', fontWeight: 700 }}>{disp}</span> disponíveis</span>
              <span><span style={{ color: 'var(--status-orange-fg)', fontWeight: 700 }}>{alug}</span> alugadas</span>
            </div>
            <ThemeToggle />
          </div>
        </header>

        <main style={{ flex: 1, padding: '24px 30px', overflowY: 'auto' }}>
          {page === 'dashboard' && <Dashboard produtos={produtos} trans={trans} ajustes={ajustes} />}
          {page === 'estoque'   && <Estoque produtos={produtos} setProdutos={setProdutos} trans={trans} ajustes={ajustes} />}
          {page === 'locacoes'  && (
            <Locacoes
              produtos={produtos} setProdutos={setProdutos}
              trans={trans} setTrans={setTrans}
              ajustes={ajustes} setAjustes={setAjustes}
            />
          )}
          {page === 'anuario' && <Anuario produtos={produtos} trans={trans} />}
          {page === 'ajustes' && (
            <Ajustes
              produtos={produtos} trans={trans} setTrans={setTrans}
              ajustes={ajustes} setAjustes={setAjustes}
            />
          )}
        </main>
      </div>
    </div>
  );
}
