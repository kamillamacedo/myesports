import { FormField } from "../../FormField";
import styles from "./FilterStep.module.css";

export function FilterStep(props) {
  return (
    <div>
      <FormField
        id={props.field}
        label={props.label}
        type="text"
        placeholder={props.placeholder}
        value={props.filters[props.field]}
        onChange={(e) => {
          props.setFilters({
            ...props.filters,
            [props.field]: e.target.value,
          });
        }}
      />

      <ul className={styles.filterStepSuggestions}>
        {props.suggestions?.map((suggestion) => (
          <li key={suggestion}>
            <button
              type="button"
              onClick={(e) => {
                props.setFilters({
                  ...props.filters,
                  [props.field]: suggestion,
                });
              }}
            >
              {suggestion}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}