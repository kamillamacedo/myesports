import { Link } from "react-router-dom";
import styles from "./Header.module.css";

function Header() {
  return (
    <header>
      <Link to="/">
        <img
          className={styles.headerLogo}
          src="/assets/logos/logo-ver-white.svg"
          alt="MyEsports white logo"
        />
      </Link>
      <nav className={styles.headerMenu}>
        <Link className={styles.headerMenuLink} to="/">
          Home
        </Link>
        <Link className={styles.loginLink} to="/login">
          Log in
        </Link>
      </nav>
    </header>
  );
}

export default Header;
