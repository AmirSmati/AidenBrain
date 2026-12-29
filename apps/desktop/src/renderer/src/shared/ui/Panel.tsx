import styles from './Panel.module.css'

interface PanelProps {
  title?: string
  actions?: React.ReactNode
  children: React.ReactNode
  className?: string
}

function Panel({ title, actions, children, className }: PanelProps): React.JSX.Element {
  const hasTitle = Boolean(title)
  const hasActions = Boolean(actions)
  const hasHeader = hasTitle || hasActions

  return (
    <section className={className === undefined ? styles.root : `${styles.root} ${className}`}>
      {hasHeader ? (
        <header className={styles.header}>
          {hasTitle ? <h2 className={styles.title}>{title}</h2> : null}
          {hasActions ? <div className={styles.actions}>{actions}</div> : null}
        </header>
      ) : null}
      <div className={styles.body}>{children}</div>
    </section>
  )
}

export default Panel
