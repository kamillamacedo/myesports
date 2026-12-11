import { HomeHero, MultiStepForm } from "../../components";
import styles from "./Home.module.css";

function Home() {
  return (
    <>
      <HomeHero />
      <section className={styles.homeCardContainer}>
        <MultiStepForm />
      </section>
    </>
  );
}

export default Home;
