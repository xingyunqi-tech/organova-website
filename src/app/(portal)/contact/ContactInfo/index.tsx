import styles from './index.module.scss';

// 1218：办公地址只保留费城一处；公司邮箱待客户提供
const CONTACT_INFO: { label: string; value: string; isEmail?: boolean }[] = [
  {
    label: 'Office',
    value: '3675 Market Street, Suite 200\nPhiladelphia, PA 19104',
  },
  { label: 'Email', value: 'Company email (to be provided)' },
];

export function ContactInfo() {
  return (
    <div className={styles.contactInfo}>
      {CONTACT_INFO.map((item) => (
        <div className={styles.infoItem} key={item.label}>
          <span className={styles.infoLabel}>{item.label}</span>
          {item.isEmail ? (
            <a className={styles.infoEmail} href={`mailto:${item.value}`}>
              {item.value}
            </a>
          ) : (
            <p className={styles.infoValue}>{item.value}</p>
          )}
        </div>
      ))}
    </div>
  );
}
