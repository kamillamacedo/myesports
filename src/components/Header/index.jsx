import { Link } from "react-router-dom";
import styles from "./Header.module.css";

function Header() {
  return (
    <header>
      <Link to="/">
        <img
          className={styles.headerLogo}
          src="/assets/logo-hor-purple.svg"
          alt="Myesports logo"
        />
      </Link>
      <nav className={styles.headerMenu}>
        <input
          className={styles.headerMenuSearchbar}
          type="search"
          placeholder="Search..."
          aria-label="Search bar"
        />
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
