export default function Footer() {
  return (
    <footer>
      <div className="container footer-inner">
        <img src="/sash_foundation_logo.png" alt="SASH Foundation" className="footer-logo" />

        <ul className="footer-links">
          <li><a href="#about">About</a></li>
          <li><a href="#why">Why We Give</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <div className="footer-right">
          <p>© {new Date().getFullYear()} SASH Foundation. All rights reserved. v{import.meta.env.VITE_APP_VERSION || 'dev'}</p>
          <p>Formerly Bruce &amp; Mary Stevenson Foundation; Anne Stevenson Fund</p>
          <p>SASH Foundation is a registered 501(c)3 nonprofit organization.</p>
        </div>
      </div>
    </footer>
  )
}
