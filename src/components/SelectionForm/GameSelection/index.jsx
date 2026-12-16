import styles from "./GameSelection.module.css";

export function GameSelection(props) {
  return (
    <fieldset
      className={styles.gameCardContainer}
      aria-labelledby={props.titleId}
    >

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
  );
}
