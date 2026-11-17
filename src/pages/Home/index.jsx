import { HomeHero, OptionsForm } from "../../components";
import styles from "./Home.module.css";

function Home() {
  return (
    <>
      <HomeHero />
      <section className={styles.homeCardContainer}>
        <OptionsForm />
      </section>
    </>
  );
}

export default Home;