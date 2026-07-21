import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div>
            <h3>Workshop.</h3>
            <p>Crafting premium experiences and outstanding results.</p>
          </div>
          <div>
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/services">Services</a></li>
              <li><a href="/reviews">Reviews</a></li>
            </ul>
          </div>
          <div>
            <h4>Contact Us</h4>
            <p>123 Creative Avenue</p>
            <p>Design City, DC 90210</p>
            <p>hello@workshop.studio</p>
          </div>
        </div>
        <div className={styles.bottom}>
          <p>&copy; {new Date().getFullYear()} Workshop Studio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
