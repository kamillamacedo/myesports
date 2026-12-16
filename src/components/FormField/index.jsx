import styles from "./FormField.module.css";

export function FormField({ id, label, ...props }) {
  return (
    <div className={styles.fieldContainer}>
      <label htmlFor={id} className={styles.inputGroupLabel}>
        {label}
      </label>

      <input id={id} name={id} className={styles.inputGroupInput} {...props} />
    </div>
  );
}