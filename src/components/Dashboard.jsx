import { C, fmt, fmtDate } from '../constants';
import { statusProduto, contagemProduto } from '../logic';
import { Card, SectionTitle, Heading, TH, TD, Chip } from './UI';

export default function Dashboard({ produtos, trans, ajustes }) {
  const contagens = produtos.map((p) => contagemProduto(p, trans, ajustes));
  const totalPecas = contagens.reduce((s, c) => s + c.total, 0);
  const disp  = contagens.reduce((s, c) => s + c.disponivel, 0);
  const alug  = contagens.reduce((s, c) => s + c.alugado, 0);
  const ajust = contagens.reduce((s, c) => s + c.ajuste, 0);
  const fat   = trans.reduce((s, t) => s + t.valor, 0);

  const metrics = [
    { label: 'Total de Peças (unid.)', val: totalPecas,       color: C.textSub },
    { label: 'Disponíveis',            val: disp,             color: 'var(--status-green-fg)' },
    { label: 'Alugadas',               val: alug,             color: 'var(--status-orange-fg)' },
    { label: 'Em Ajuste',              val: ajust,            color: 'var(--status-yellow-fg)' },
    { label: 'Faturamento Total',      val: `R$ ${fmt(fat)}`, color: C.goldText, sm: true },
  ];

  const recent = [...trans].sort((a, b) => b.id - a.id).slice(0, 6);
  const hoje = new Date().toISOString().slice(0, 10);
  const proximos = trans
    .filter((t) => t.tipo !== 'venda' && t.devolvido === false && t.retirada >= hoje)
    .sort((a, b) => a.retirada.localeCompare(b.retirada))
    .slice(0, 6);

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12, marginBottom: 22 }}>
        {metrics.map((m) => (
          <div key={m.label} style={{ background: C.card, borderTop: `2px solid ${m.color}`, border: `1px solid ${C.border}`, borderRadius: 12, padding: '17px 15px' }}>
            <p style={{ fontSize: 10, color: C.textSub, margin: '0 0 10px', fontWeight: 700, letterSpacing: '0.08em' }}>{m.label.toUpperCase()}</p>
            <p style={{ fontSize: m.sm ? 18 : 30, fontWeight: 700, margin: 0, color: m.color, fontFamily: C.fontDisplay }}>{m.val}</p>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 16, alignItems: 'start' }}>
        <Card>
          <SectionTitle>ÚLTIMAS TRANSAÇÕES</SectionTitle>
          {recent.length === 0 ? <p style={{ color: C.textSub, fontSize: 13 }}>Nenhuma transação registrada.</p> : (
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5 }}>
              <thead><tr><TH>Cliente</TH><TH>Tipo</TH><TH>Valor</TH><TH>Data</TH></tr></thead>
              <tbody>
                {recent.map((t) => (
                  <tr key={t.id}>
                    <TD><span style={{ color: C.text, fontWeight: 600 }}>{t.cliente}</span></TD>
                    <TD>
                      <Chip color={t.tipo === 'venda' ? 'var(--status-green-fg)' : t.tipo === 'locacao_avulsa' ? 'var(--status-orange-fg)' : 'var(--status-blue-fg)'}>
                        {t.tipo === 'venda' ? 'Venda' : t.tipo === 'locacao_avulsa' ? 'Locação' : 'Padronizada'}
                      </Chip>
                    </TD>
                    <TD><span style={{ color: C.goldText, fontWeight: 600 }}>R$ {fmt(t.valor)}</span></TD>
                    <TD><span style={{ color: C.textSub, fontSize: 12 }}>{fmtDate(t.data)}</span></TD>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </Card>

        <Card>
          <SectionTitle>PRÓXIMOS EVENTOS / RETIRADAS</SectionTitle>
          {proximos.length === 0 ? <p style={{ color: C.textSub, fontSize: 13 }}>Nenhum evento agendado.</p> : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {proximos.map((t) => (
                <div key={t.id} style={{ paddingBottom: 10, borderBottom: `1px solid ${C.borderSoft}` }}>
                  <p style={{ margin: '0 0 3px', fontSize: 13, color: C.text, fontWeight: 600 }}>{t.tipo === 'locacao_padronizada' ? t.noivos : t.cliente}</p>
                  <p style={{ margin: 0, fontSize: 11.5, color: C.textSub }}>
                    Retirada {fmtDate(t.retirada)} · {t.tipo === 'locacao_padronizada' ? `${t.integrantes.length} trajes` : 'locação avulsa'}
                  </p>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
