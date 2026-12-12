import { useState } from "react";
import { Stepper } from "./Stepper";
import styles from "./SelectionForm.module.css";

import { games, suggestionsByGame } from "../data/gamesData";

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

function GameSelection(props) {
  return (
    <div className={styles.gameCardContainer}>
      <legend className={styles.gameCardTitle}>
        Which game do you follow?
      </legend>
      <p>Select you favorite game to discover upcoming matches.</p>

      {games.map(function (item) {
        return (
          <div key={item.id} className={styles.gameCard}>
            <label htmlFor={item.id}>
              <span>{item.name}</span>
              <input
                type="radio"
                onChange={() => {
                  props.setCurrentStep(props.currentStep + 1);
                  props.setFilters({
                    ...props.filters,
                    game: item.name,
                    championship: "",
                    team: "",
                    player: "",
                  });
                }}
                id={item.id}
                name="game"
              />
            </label>
          </div>
        );
      })}
    </div>
  );
}

function FilterStep(props) {
  return (
    <div>
      <InputGroup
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

      <div className={styles.filterButtons}>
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
      </div>
    </div>
  );
}

export function SelectionForm() {
  const [currentStep, setCurrentStep] = useState(1);

  const [filters, setFilters] = useState({
    game: "",
    championship: "",
    team: "",
    player: "",
  });

  const steps = [
    {
      name: "Game",
      id: 1,
      required: true,
      currentStep: { currentStep },
    },
    {
      name: "Championship",
      id: 2,
      required: false,
      currentStep: { currentStep },
    },
    {
      name: "Team",
      id: 3,
      required: false,
      currentStep: { currentStep },
    },
    {
      name: "Player",
      id: 4,
      required: false,
      currentStep: { currentStep },
    },
  ];

  function renderStep() {
    switch (currentStep) {
      case 1:
        return (
          <GameSelection
            currentStep={currentStep}
            setCurrentStep={setCurrentStep}
            filters={filters}
            setFilters={setFilters}
          />
        );

      case 2:
        return (
          <FilterStep
            field="championship"
            label="Championship"
            placeholder="Select a championship (optional)"
            suggestions={suggestionsByGame[filters.game]?.championship || []}
            currentStep={currentStep}
            filters={filters}
            setFilters={setFilters}
            setCurrentStep={setCurrentStep}
          />
        );

      case 3:
        return (
          <FilterStep
            field="team"
            label="Team"
            placeholder="Select a team (optional)"
            suggestions={suggestionsByGame[filters.game]?.team || []}
            currentStep={currentStep}
            filters={filters}
            setFilters={setFilters}
            setCurrentStep={setCurrentStep}
          />
        );

      case 4:
        return (
          <FilterStep
            field="player"
            label="Player"
            placeholder="Select a player (optional)"
            suggestions={suggestionsByGame[filters.game]?.player || []}
            currentStep={currentStep}
            filters={filters}
            setFilters={setFilters}
            setCurrentStep={setCurrentStep}
          />
        );

      default:
        return (
          <GameSelection
            currentStep={currentStep}
            setCurrentStep={setCurrentStep}
            filters={filters}
            setFilters={setFilters}
          />
        );
    }
  }

  return (
    <div className={styles.mainContainer}>
      <Stepper
        steps={steps}
        currentStep={currentStep}
        setCurrentStep={setCurrentStep}
        filters={filters}
      />
      {renderStep()}
    </div>
  );
}
