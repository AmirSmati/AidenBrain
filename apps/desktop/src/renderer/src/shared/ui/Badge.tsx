import styles from './Badge.module.css'

export type BadgeTone = 'neutral' | 'accent' | 'ok' | 'warn' | 'error'

interface BadgeProps {
  tone?: BadgeTone
  children: React.ReactNode
}

function Badge({ tone = 'neutral', children }: BadgeProps): React.JSX.Element {
  return <span className={`${styles.root} ${styles[tone]}`}>{children}</span>
}

export default Badge
