import styles from './SectionHead.module.css'

export default function SectionHead({ title }) {
  return (
    <div className={styles.head}>
      <h2 className={styles.title}>{title}</h2>
    </div>
  )
}
