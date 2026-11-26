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

const suggestionsBySport = {
  Valorant: {
    championship: [
      "VCT Americas",
      "VCT Masters",
      "VALORANT Champions",
      "Game Changers",
    ],
    team: ["LOUD", "Sentinels", "FURIA", "Fnatic"],
    player: ["aspas", "TenZ", "Less", "Boaster"],
  },
  "Counter-Strike 2": {
    championship: [
      "IEM Katowice",
      "BLAST Premier",
      "PGL Major",
      "ESL Pro League",
    ],
    team: ["FURIA", "NAVI", "FaZe Clan", "MIBR"],
    player: ["FalleN", "KSCERATO", "s1mple", "ZywOo"],
  },
  "League of Legends": {
    championship: ["CBLOL", "Worlds", "LCK", "MSI"],
    team: ["LOUD", "paiN Gaming", "T1", "G2 Esports"],
    player: ["Faker", "tinowns", "Caps", "brTT"],
  },
};

// function ListGroup({ id, label, items, ...props }) {
//   return (
//     <div className={styles.listGroup}>
//       <label htmlFor={id} className={styles.listGroupLabel}>
//         {label}
//       </label>

//       <select
//         id={id}
//         className={styles.listGroupSelect}
//         {...props}
//         defaultValue=""
//       >
//         <option value="" disabled>
//           Which game would you like to follow?
//         </option>
//         {items.map(function (item) {
//           return (
//             <option key={item.id} value={item.id}>
//               {item.name}
//             </option>
//           );
//         })}
//       </select>
//     </div>
//   );
// }

// export function OptionsForm() {
//   return (
//     <form className={styles.homeCard}>
//       <fieldset>
//         <legend className={styles.homeCardTitle}>Select your options</legend>

//         <ListGroup id="sport" label="Sport" name="sport" items={sports} />

//         <InputGroup
//           id="championship"
//           label="Championship"
//           type="text"
//           placeholder="Select a championship (optional)"
//         />

//         <InputGroup
//           id="team"
//           label="Team"
//           type="text"
//           placeholder="Select a team (optional)"
//         />

//         <InputGroup
//           id="player"
//           label="Player"
//           type="text"
//           placeholder="Select a player (optional)"
//         />
//       </fieldset>

//       <button className={styles.homeCardButton} type="submit">
//         <img
//           className={styles.homeCardButtonIcon}
//           src="/assets/view-icon.png"
//         />
//         View matches
//       </button>
//     </form>
//   );
// }

//-----------------------------------------------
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

function SportStep(props) {
  return (
    <div>
      <legend className={styles.sportCardTitle}>Choose your sport:</legend>
      {sports.map(function (item) {
        return (
          <div key={item.id}>
            <label htmlFor={item.id}>
              <span>{item.name}</span>
              <input
                type="radio"
                onChange={() => {
                  props.setStep(props.step + 1);
                  props.setFilters({ ...props.filters, sport: item.name,championship: "", team: "", player: ""});
                }}
                id={item.id}
                name="sport"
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
          props.setFilters({ ...props.filters, [props.field]: e.target.value });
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
        <button type="button" onClick={() => props.setStep(props.step - 1)}>
          Back
        </button>
        <button type="button" onClick={() => props.setStep(props.step + 1)}>
          Next
        </button>
      </div>
    </div>
  );
}

export function MultiStepForm() {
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
        return (
          <SportStep
            step={step}
            setStep={setStep}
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
            suggestions={suggestionsBySport[filters.sport]?.championship || []}
            step={step}
            filters={filters}
            setFilters={setFilters}
            setStep={setStep}
          />
        );
      case 3:
        return (
          <FilterStep
            field="team"
            label="Team"
            placeholder="Select a team (optional)"
            suggestions={suggestionsBySport[filters.sport]?.team || []}
            step={step}
            filters={filters}
            setFilters={setFilters}
            setStep={setStep}
          />
        );
      case 4:
        return (
          <FilterStep
            field="player"
            label="Player"
            placeholder="Select a player (optional)"
            suggestions={suggestionsBySport[filters.sport]?.player || []}
            step={step}
            filters={filters}
            setFilters={setFilters}
            setStep={setStep}
          />
        );
      default:
        return (
          <SportStep
            step={step}
            setStep={setStep}
            filters={filters}
            setFilters={setFilters}
          />
        );
    }
  }

  return <div>{renderStep()}</div>;
}
