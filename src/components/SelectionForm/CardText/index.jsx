import styles from "./CardText.module.css";

export function CardText(props) {
  return (
    <div className={styles.gameCardTextContainer}>
      <h1 className={styles.gameCardContainer__title} id={props.titleId}>
        {props.title}
      </h1>
      <p className={styles.gameCardContainer__subtitle}>
       {props.subtitle}
      </p>
    </div>
  );
}
