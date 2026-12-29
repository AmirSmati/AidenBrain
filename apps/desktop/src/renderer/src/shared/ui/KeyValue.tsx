import styles from './KeyValue.module.css'

export interface KeyValueRow {
  label: string
  value: React.ReactNode
  mono?: boolean
}

interface KeyValueProps {
  rows: KeyValueRow[]
}

function KeyValue({ rows }: KeyValueProps): React.JSX.Element | null {
  if (rows.length === 0) return null

  return (
    <dl className={styles.root}>
      {rows.map((row, index) => (
        <div className={styles.row} key={`${index}-${row.label}`}>
          <dt className={styles.label}>{row.label}</dt>
          <dd className={row.mono === false ? styles.value : `${styles.value} ${styles.mono}`}>
            {row.value}
          </dd>
        </div>
      ))}
    </dl>
  )
}

export default KeyValue
