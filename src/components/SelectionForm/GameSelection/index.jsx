import styles from "./GameSelection.module.css";

export function GameSelection(props) {
  return (
    <div className={styles.gameCardContainer}>
      <fieldset aria-labelledby="gameSelectionTitle">
        <div className={styles.gameCardTextContainer}>
          <h1 className={styles.gameCardContainer__title} id="gameSelectionTitle">
            Which game do you follow?
          </h1>
          <p className={styles.gameCardContainer__subtitle}>
            Select your favorite game to discover upcoming matches.
          </p>
        </div>

        <div className={styles.cardsContainer}>
          {props.games.map(function (item) {
            return (
              <div key={item.id} className={styles.gameCard}>
                <label htmlFor={item.id}>
                  <img
                    className={styles.gameCardLogo}
                    src="../assets/icons/game-logo-placeholder.svg"
                    alt={item.name}
                  />
                  <span className={styles.gameCardTitle}>{item.name}</span>
                  <input
                    type="radio"
                    checked={props.filters.game === item.name}
                    onChange={() => {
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
      </fieldset>
    </div>
  );
}
