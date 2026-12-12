import styles from "./Stepper.module.css";

export function Stepper(props) {
  return (
    <nav>
      <ol className={styles.stepperContainer}>
        {props.steps.map((step) => {
          const hasSelection = Boolean(props.filters[step.name.toLowerCase()]);
          let statusClass = styles.stepNumberPending;

          if (props.currentStep > step.id && !hasSelection) {
            statusClass = styles.stepNumberSkipped;
          } else if (step.id <= props.currentStep) {
            statusClass = styles.stepNumberActive;
          }

          return (
            <li className={styles.stepItem} key={step.id}>
              <button type="button" className={styles.stepButton}>
                <span className={`${styles.stepNumber} ${statusClass}`}>
                  {step.id < props.currentStep && hasSelection ? "✓" : step.id}
                </span>
                <span
                  className={`${styles.stepTitle} ${step.id <= props.currentStep ? styles.stepTitleActive : styles.stepTitleInactive}`}
                >
                  {step.name}
                </span>
                <span className={styles.stepDescription}>
                  {step.required ? "Required" : "Optional"}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
