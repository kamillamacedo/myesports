import { FormField } from "../../FormField";
import styles from "./FilterStep.module.css";

export function FilterStep(props) {
  return (
    <div className={styles.filterContainer}>
      <FormField
        id={props.field}
        aria-label={props.label}
        type="text"
        placeholder={props.placeholder}
        iconSrc="/assets/icons/search-icon.svg"
        value={props.filters[props.field]}
        onChange={(e) => {
          props.setFilters({
            ...props.filters,
            [props.field]: e.target.value,
          });
        }}
      />

      <div className={styles.suggestionsContainer}>
        <h2 className={styles.suggestionsLabel}>Suggestions</h2>

        <ul className={styles.suggestionsList}>
          {props.suggestions?.map((suggestion) => (
            <li key={suggestion.id}>
              <button
                type="button"
                className={styles.suggestionsChip}
                onClick={(e) => {
                  props.setFilters({
                    ...props.filters,
                    [props.field]: suggestion.name,
                  });
                }}
              >
                {suggestion.src && <img src={suggestion.src} className={styles.chipImage} alt=""></img>}
                {suggestion.name}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
