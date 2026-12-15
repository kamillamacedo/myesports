import styles from "./FormNavigation.module.css";

export function FormNavigation(props) {
  return (
    <nav className={styles.filterButtons}>
      <button
        type="button"
        onClick={() => props.setCurrentStep(props.currentStep - 1)}
      >
        Back
      </button>

      <button
        type="button"
        onClick={() => props.setCurrentStep(props.currentStep + 1)}
      >
        Next
      </button>
    </nav>
  );
}
