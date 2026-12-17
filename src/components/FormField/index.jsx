import styles from "./FormField.module.css";

export function FormField({ id, label, iconSrc, ...props }) {
  return (
    <div className={styles.fieldContainer}>
      {label && (
        <label htmlFor={id} className={styles.	fieldLabel}>
          {label}
        </label>
      )}

      <div className={styles.inputContainer}>
        {iconSrc && <img src={iconSrc} className={styles.fieldIcon}></img>}
        <input
          id={id}
          name={id}
          alt=""
          className={styles.fieldInput}
          {...props}
        />
      </div>
    </div>
  );
}
