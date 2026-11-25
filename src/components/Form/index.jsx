import { useState } from "react";
import styles from "./Form.module.css";

const sports = [
  {
    id: 1,
    name: "Valorant",
  },

  {
    id: 2,
    name: "Counter-Strike 2",
  },

  {
    id: 3,
    name: "League of Legends",
  },
];

function ListGroup({ id, label, items, ...props }) {
  return (
    <div className={styles.listGroup}>
      <label htmlFor={id} className={styles.listGroupLabel}>
        {label}
      </label>

      <select
        id={id}
        className={styles.listGroupSelect}
        {...props}
        defaultValue=""
      >
        <option value="" disabled>
          Which game would you like to follow?
        </option>
        {items.map(function (item) {
          return (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          );
        })}
      </select>
    </div>
  );
}

function InputGroup({ id, label, ...props }) {
  return (
    <div className={styles.inputGroup}>
      <label htmlFor={id} className={styles.inputGroupLabel}>
        {label}
      </label>

      <input id={id} name={id} className={styles.inputGroupInput} {...props} />
    </div>
  );
}

export function OptionsForm() {

  return (
    <form className={styles.homeCard}>
      <fieldset>
        <legend className={styles.homeCardTitle}>Select your options</legend>

        <ListGroup id="sport" label="Sport" name="sport" items={sports} />

        <InputGroup
          id="championship"
          label="Championship"
          type="text"
          placeholder="Select a championship (optional)"
        />

        <InputGroup
          id="team"
          label="Team"
          type="text"
          placeholder="Select a team (optional)"
        />

        <InputGroup
          id="player"
          label="Player"
          type="text"
          placeholder="Select a player (optional)"
        />
      </fieldset>

      <button className={styles.homeCardButton} type="submit">
        <img
          className={styles.homeCardButtonIcon}
          src="/assets/view-icon.png"
        />
        View matches
      </button>
    </form>
  );
}

//-------------------

function SportStep() {
  return;
}

function OptionalStep() {}

function MultiStepForm() {
  const [step, setStep] = useState(1);

  const [filters, setFilters] = useState({
    sport: "",
    championship: "",
    team: "",
    player: "",
  });

  function renderStep() {
    switch (step) {
      case 1:
        return <SportStep />;
      case 2:
        return <OptionalStep />;
      case 3:
        return <OptionalStep />;
      case 4:
        return <OptionalStep />;
      default:
        return <SportStep />;
    }
  }

  return <div>{renderStep()}</div>;
}
