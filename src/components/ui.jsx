import Icon from './Icon';
import { avatarColor, initials } from '../lib/ui';
import { getStatus } from '../lib/status';

export function Badge({ cls, icon, children, large = false }) {
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full font-semibold ${large ? 'px-3.5 py-2 text-[15px]' : 'px-2.5 py-1 text-[13px]'} ${cls}`}>
      {icon && <Icon name={icon} className="h-4 w-4" />}
      {children}
    </span>
  );
}

export function StatusBadge({ s, text, large }) {
  const st = getStatus(s);
  return (
    <Badge cls={st.cls} icon={st.icon} large={large}>
      {text === 'days' ? st.daysText : st.label}
    </Badge>
  );
}

export function Avatar({ nama, size = 'md' }) {
  const sz = size === 'lg' ? 'h-[68px] w-[68px] rounded-[20px] text-[22px]' : 'h-12 w-12 rounded-[14px] text-base';
  return (
    <div className={`grid shrink-0 place-items-center font-display font-extrabold tracking-wide text-white ${sz}`} style={{ background: avatarColor(nama) }} aria-hidden="true">
      {initials(nama)}
    </div>
  );
}

export function Tag({ children, full }) {
  return <span className={`rounded-lg px-2.5 py-1 text-[13px] font-semibold ${full ? 'bg-amber-light text-[#6B4200]' : 'bg-indigo-light text-indigo-dark'}`}>{children}</span>;
}

export function Tags({ s }) {
  return (
    <div className="flex flex-wrap gap-2">
      <Tag>{s.jenjang.join(' / ')}</Tag>
      <Tag>{s.kategori}</Tag>
      <Tag full={s.pendanaan === 'Penuh'}>Pendanaan {s.pendanaan}</Tag>
    </div>
  );
}

export function ProgressBar({ pct, done = false }) {
  return (
    <div className="h-2.5 overflow-hidden rounded-full bg-indigo-light" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
      <div className={`h-full rounded-full transition-all duration-500 ${done ? 'bg-[#12803F]' : 'bg-indigo'}`} style={{ width: `${pct}%` }} />
    </div>
  );
}

export function PageHead({ kicker, title, children }) {
  return (
    <div className="mb-6">
      {kicker && <span className="kicker">{kicker}</span>}
      <h1 className="text-[clamp(30px,3.4vw,42px)] font-extrabold leading-tight">{title}</h1>
      {children && <p className="mt-2 text-[17px] text-ink-soft">{children}</p>}
    </div>
  );
}

export function EmptyState({ icon, title, children, action }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-3xl border-[1.5px] border-dashed border-[#C3CAF0] bg-white px-6 py-14 text-center">
      <div className="grid h-[120px] w-24 place-items-center rounded-t-[48px] rounded-b-2xl bg-amber text-[#1B1F3B]">
        <Icon name={icon} className="h-9 w-9" />
      </div>
      <h3 className="text-[22px] font-extrabold">{title}</h3>
      <p className="max-w-md text-ink-soft">{children}</p>
      {action}
    </div>
  );
}

export function Message({ kind = 'info', children }) {
  const k = { err: 'bg-bad-bg text-bad-fg', ok: 'bg-ok-bg text-ok-fg', info: 'bg-indigo-light text-indigo-dark' }[kind];
  const icon = { err: 'alert', ok: 'check-circle', info: 'info' }[kind];
  return (
    <div role={kind === 'err' ? 'alert' : 'status'} className={`flex items-start gap-2.5 rounded-xl px-3.5 py-3 text-sm font-medium ${k}`}>
      <Icon name={icon} className="mt-0.5 h-[18px] w-[18px]" />
      <div>{children}</div>
    </div>
  );
}
