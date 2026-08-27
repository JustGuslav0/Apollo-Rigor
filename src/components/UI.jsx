import { useEffect } from 'react';
import { C } from '../constants';
import { useTheme } from '../ThemeContext';

const GREY = { color: 'var(--status-grey-fg)', bg: 'var(--status-grey-bg)', border: 'var(--status-grey-border)' };

export function Badge({ label, map }) {
  const s = map[label] || GREY;
  return (
    <span style={{
      fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 20,
      background: s.bg, color: s.color, border: `1px solid ${s.border}`, whiteSpace: 'nowrap',
    }}>
      {label}
    </span>
  );
}

export function Card({ children, style, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        background: C.card, border: `1px solid ${C.border}`,
        borderRadius: 14, padding: 20, ...style,
      }}
    >
      {children}
    </div>
  );
}

export function SectionTitle({ children, style }) {
  return (
    <p style={{ fontSize: 10.5, fontWeight: 700, color: C.goldText, margin: '0 0 18px', letterSpacing: '0.12em', fontFamily: C.fontSans, ...style }}>
      {children}
    </p>
  );
}

export function Heading({ children, size = 18, style }) {
  return (
    <p style={{ fontFamily: C.fontDisplay, fontWeight: 600, fontSize: size, color: C.text, margin: 0, letterSpacing: '0.005em', ...style }}>
      {children}
    </p>
  );
}

export const TH = ({ children }) => (
  <th style={{
    textAlign: 'left', padding: '0 14px 12px 0', color: C.textSub,
    fontWeight: 600, fontSize: 10, letterSpacing: '0.08em',
    borderBottom: `1px solid ${C.border}`, fontFamily: C.fontSans,
  }}>
    {children}
  </th>
);

export const TD = ({ children, style }) => (
  <td style={{ padding: '13px 14px 13px 0', borderBottom: `1px solid ${C.borderSoft}`, fontFamily: C.fontSans, ...style }}>
    {children}
  </td>
);

const inputBase = {
  width: '100%',
  padding: '9px 12px',
  background: C.inputBg,
  border: `1px solid ${C.border}`,
  borderRadius: 8,
  color: C.text,
  fontSize: 13,
  outline: 'none',
  fontFamily: C.fontSans,
};

export function Field({ label, children }) {
  return (
    <div style={{ marginBottom: 13 }}>
      <p style={{ fontSize: 10, color: C.textSub, margin: '0 0 6px', fontWeight: 700, letterSpacing: '0.08em', fontFamily: C.fontSans }}>
        {label.toUpperCase()}
      </p>
      {children}
    </div>
  );
}

export function Inp({ label, ...props }) {
  return (
    <Field label={label}>
      <input style={inputBase} {...props} />
    </Field>
  );
}

export function Sel({ label, options, ...props }) {
  return (
    <Field label={label}>
      <select style={{ ...inputBase, cursor: 'pointer' }} {...props}>
        <option value="">Selecione...</option>
        {options.map((o) => {
          const v = o.value ?? o;
          const l = o.label ?? o;
          return <option key={v} value={v}>{l}</option>;
        })}
      </select>
    </Field>
  );
}

export function BtnGold({ children, onClick, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        padding: '10px 22px',
        background: disabled ? C.goldDim : C.gold,
        color: '#181410', border: 'none', borderRadius: 8,
        fontWeight: 700, fontSize: 13,
        cursor: disabled ? 'not-allowed' : 'pointer',
        fontFamily: C.fontSans, letterSpacing: '0.01em',
        transition: 'filter 0.15s',
      }}
      onMouseEnter={(e) => !disabled && (e.currentTarget.style.filter = 'brightness(1.08)')}
      onMouseLeave={(e) => (e.currentTarget.style.filter = 'none')}
    >
      {children}
    </button>
  );
}

export function BtnOut({ children, onClick, color }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: '7px 15px', background: 'transparent',
        color: color || C.textSub,
        border: `1px solid ${color ? color + '55' : C.border}`,
        borderRadius: 8, fontWeight: 600, fontSize: 12,
        cursor: 'pointer', fontFamily: C.fontSans,
      }}
    >
      {children}
    </button>
  );
}

export function IconBtn({ children, onClick, title, active }) {
  return (
    <button
      onClick={onClick}
      title={title}
      style={{
        width: 34, height: 34, display: 'flex', alignItems: 'center', justifyContent: 'center',
        borderRadius: 8, cursor: 'pointer', fontSize: 15, fontFamily: C.fontSans,
        background: active ? C.goldDim : 'transparent',
        color: active ? C.goldText : C.textSub,
        border: `1px solid ${active ? 'transparent' : C.border}`,
      }}
    >
      {children}
    </button>
  );
}

export function TextArea({ label, ...props }) {
  return (
    <Field label={label}>
      <textarea style={{ ...inputBase, resize: 'vertical', minHeight: 64, fontFamily: C.fontSans }} {...props} />
    </Field>
  );
}

export function Chip({ children, color = C.gold, bg }) {
  return (
    <span style={{
      fontSize: 10, fontWeight: 700, padding: '3px 9px', borderRadius: 20,
      background: bg || `color-mix(in srgb, ${color} 15%, transparent)`, color,
      letterSpacing: '0.04em', whiteSpace: 'nowrap', fontFamily: C.fontSans,
    }}>
      {children}
    </span>
  );
}

export function Modal({ title, subtitle, onClose, children, width = 560 }) {
  useEffect(() => {
    const onEsc = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [onClose]);

  return (
    <div
      onClick={onClose}
      className="apollo-anim-in"
      style={{
        position: 'fixed', inset: 0, background: 'rgba(15,12,8,0.55)', backdropFilter: 'blur(2px)',
        display: 'flex', alignItems: 'flex-start', justifyContent: 'center',
        padding: '5vh 20px', overflowY: 'auto', zIndex: 100,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="apollo-scale-in"
        style={{
          width: '100%', maxWidth: width, background: C.card,
          border: `1px solid ${C.border}`, borderRadius: 16, padding: 26, boxShadow: C.shadow,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 18 }}>
          <div>
            <Heading size={18}>{title}</Heading>
            {subtitle && <p style={{ margin: '4px 0 0', fontSize: 12, color: C.textSub }}>{subtitle}</p>}
          </div>
          <button onClick={onClose} style={{
            background: 'transparent', border: 'none', color: C.textSub,
            fontSize: 18, cursor: 'pointer', lineHeight: 1, padding: 4,
          }}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}

// Painel lateral (drawer) — usado para edição/detalhe sob demanda sem poluir a tela principal
export function Drawer({ title, subtitle, onClose, children, width = 480 }) {
  useEffect(() => {
    const onEsc = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [onClose]);

  return (
    <div
      onClick={onClose}
      style={{ position: 'fixed', inset: 0, background: 'rgba(15,12,8,0.5)', backdropFilter: 'blur(1px)', zIndex: 100 }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          position: 'absolute', top: 0, right: 0, height: '100%', width: '100%', maxWidth: width,
          background: C.card, borderLeft: `1px solid ${C.border}`, boxShadow: C.shadow,
          display: 'flex', flexDirection: 'column',
          animation: 'apollo-fade-in 0.22s ease both',
        }}
      >
        <div style={{ padding: '22px 24px', borderBottom: `1px solid ${C.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexShrink: 0 }}>
          <div>
            <Heading size={17}>{title}</Heading>
            {subtitle && <p style={{ margin: '4px 0 0', fontSize: 12, color: C.textSub }}>{subtitle}</p>}
          </div>
          <button onClick={onClose} style={{
            background: 'transparent', border: 'none', color: C.textSub,
            fontSize: 18, cursor: 'pointer', lineHeight: 1, padding: 4,
          }}>✕</button>
        </div>
        <div style={{ padding: 24, overflowY: 'auto', flex: 1 }}>
          {children}
        </div>
      </div>
    </div>
  );
}

export function Alert({ tone = 'error', children }) {
  const tones = {
    error:   { color: 'var(--status-red-fg)',    bg: 'var(--status-red-bg)',    border: 'var(--status-red-border)' },
    warn:    { color: 'var(--status-orange-fg)', bg: 'var(--status-orange-bg)', border: 'var(--status-orange-border)' },
    success: { color: 'var(--status-green-fg)',  bg: 'var(--status-green-bg)',  border: 'var(--status-green-border)' },
    info:    { color: 'var(--status-blue-fg)',   bg: 'var(--status-blue-bg)',   border: 'var(--status-blue-border)' },
  };
  const s = tones[tone];
  return (
    <div style={{
      background: s.bg, border: `1px solid ${s.border}`, color: s.color,
      borderRadius: 9, padding: '11px 15px', fontSize: 12.5, fontWeight: 500,
      marginBottom: 14, lineHeight: 1.5, fontFamily: C.fontSans,
    }}>
      {children}
    </div>
  );
}

export function TypeToggle({ value, onChange, options }) {
  return (
    <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
      {options.map(({ key, label, activeColor }) => (
        <button
          key={key}
          onClick={() => onChange(key)}
          style={{
            padding: '6px 18px', borderRadius: 8, cursor: 'pointer',
            fontSize: 12, fontWeight: 700, fontFamily: C.fontSans,
            background: value === key ? activeColor : 'transparent',
            color: value === key ? '#181410' : C.textSub,
            border: value === key ? 'none' : `1px solid ${C.border}`,
          }}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

// Alternador de tema Light/Dark
export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const isDark = theme === 'dark';
  return (
    <button
      onClick={toggle}
      title={isDark ? 'Mudar para modo claro' : 'Mudar para modo escuro'}
      style={{
        display: 'flex', alignItems: 'center', gap: 8, padding: '7px 12px',
        borderRadius: 20, border: `1px solid ${C.border}`, background: C.bgElevated,
        cursor: 'pointer', fontFamily: C.fontSans,
      }}
    >
      <span style={{
        position: 'relative', width: 30, height: 17, borderRadius: 20,
        background: isDark ? C.gold : C.borderSoft, transition: 'background 0.2s', flexShrink: 0,
      }}>
        <span style={{
          position: 'absolute', top: 2, left: isDark ? 15 : 2, width: 13, height: 13, borderRadius: '50%',
          background: isDark ? '#181410' : '#FFFFFF', transition: 'left 0.2s',
        }} />
      </span>
      <span style={{ fontSize: 11, fontWeight: 600, color: C.textSub }}>{isDark ? 'Escuro' : 'Claro'}</span>
    </button>
  );
}
