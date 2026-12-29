import styles from './StatusDot.module.css'

export type StatusKind = 'pending' | 'running' | 'ok' | 'warn' | 'error'

const GLYPHS: Record<StatusKind, string> = {
  pending: '○',
  running: '◍',
  ok: '●',
  warn: '▲',
  error: '✕'
}

interface StatusDotProps {
  status: StatusKind
  label?: string
}

function StatusDot({ status, label }: StatusDotProps): React.JSX.Element {
  return (
    <span className={styles.root}>
      <span className={`${styles.glyph} ${styles[status]}`} role="img" aria-label={status}>
        {GLYPHS[status]}
      </span>
      {label === undefined ? null : <span className={styles.label}>{label}</span>}
    </span>
  )
}

export default StatusDot
