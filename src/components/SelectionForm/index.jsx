import { useState } from "react";
import { Stepper } from "./Stepper";
import { CardText } from "./CardText";
import { GameSelection } from "./GameSelection";
import { FormNavigation } from "./FormNavigation";
import { FilterStep } from "./FilterStep";

import styles from "./SelectionForm.module.css";

import { games, suggestionsByGame } from "../data/gamesData";

 const steps = [
    {
      name: "Game",
      id: 1,
      required: true,
      title: "Which game do you follow?",
      subtitle: "Select your favorite game to discover upcoming matches.",
      titleId:"gameSelectionTitle",
    },
    {
      name: "Championship",
      id: 2,
      required: false,
      title:"Which championship do you follow?",
      subtitle: "Select a championship or type a name (optional).",
      titleId:"championshipSelectionTitle",
    },
    {
      name: "Team",
      id: 3,
      required: false,
      title:"Which team do you follow?",
      subtitle: "Select a team or type a name (optional).",
      titleId:"teamSelectionTitle",
    },
    {
      name: "Player",
      id: 4,
      required: false,
      title:"Which player do you follow?",
      subtitle: "Select a player or type a name (optional).",
      titleId:"playerSelectionTitle",
    },
  ];


function handleSubmit(e) {
  e.preventDefault();
}

export function SelectionForm() {
  const [currentStep, setCurrentStep] = useState(1);

  const [filters, setFilters] = useState({
    game: "",
    championship: "",
    team: "",
    player: "",
  });

  const activeStep= steps.find((step)=> step.id === currentStep);

  function renderStep() {
    switch (currentStep) {
      case 1:
        return (
            <GameSelection
              games={games}
              currentStep={currentStep}
              filters={filters}
              setFilters={setFilters}
              titleId={activeStep.titleId}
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
            games={games}
            currentStep={currentStep}
            filters={filters}
            setFilters={setFilters}
          />
        );
    }
  }

  return (
    <form className={styles.mainContainer} onSubmit={handleSubmit}>
      <Stepper
        steps={steps}
        currentStep={currentStep}
        setCurrentStep={setCurrentStep}
        filters={filters}
      />
      <div className={styles.formContainer}>
        <CardText title={activeStep.title} subtitle={activeStep.subtitle} titleId={activeStep.titleId}/>
        {renderStep()}
        <FormNavigation
          steps={steps}
          currentStep={currentStep}
          setCurrentStep={setCurrentStep}
        />
      </div>
    </form>
  );
}
