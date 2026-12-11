import { MultiStepForm } from "../../components";
import styles from "./Home.module.css";

function Home() {
  return (
      <div className={styles.homeContainer}>
        <MultiStepForm />
      </div>
  );
}

export default Home;
