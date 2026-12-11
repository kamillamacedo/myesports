import styles from "./Footer.module.css";

function Footer() {
  return (
    <footer>
      <img
        className={styles.footerLogo}
        src="assets\logos\logo-hor-white.svg"
        alt="Myesports logo"
      />
      <p className={styles.disclaimer}>
        © 2026 MyEsports. All rights reserved.
      </p>
      <div className={styles.footerLinksContainer}>
        <a className={styles.footerLink} href="/about">
          About
        </a>
        <a className={styles.footerLink} href="/contact">
          Contact
        </a>
      </div>
    </footer>
  );
}

export default Footer;
