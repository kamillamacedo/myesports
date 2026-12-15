import styles from "./FormNavigation.module.css";

export function FormNavigation(props) {

  return (
    <nav className={styles.navContainer}>
      {props.currentStep > 1 ? (
        <button
          type="button"
          className={`${styles.navFormButton} ${styles.backButton}`}
          onClick={() => props.setCurrentStep(props.currentStep - 1)}
        >
          ← Back
        </button>
      ) : (
        ""
      )}

      {props.currentStep !== props.steps.length ? (
        <button
          type="button"
          className={`${styles.navFormButton} ${styles.nextButton}`}
          onClick={() => props.setCurrentStep(props.currentStep + 1)}
        >
          Next →
        </button>
      ) : (
        <button
          type="submit"
          className={`${styles.navFormButton} ${styles.submitButton}`}
          
        >
        <img src="..\assets\icons\full-calendar-icon.svg" alt="White calendar icon" className={styles.calendarLogo}></img>
          View matches
        </button>
      )}
    </nav>
  );
}
