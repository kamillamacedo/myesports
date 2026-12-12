import { SelectionForm } from "../../components";
import styles from "./Home.module.css";

function Home() {
  return (
      <div className={styles.homeContainer}>
        <SelectionForm />
      </div>
  );
}

export default Home;
