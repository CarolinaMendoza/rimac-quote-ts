
import './Footer.scss';
import pictureLogo from "../../assets/logo-footer.png";

export default function Footer(){
  return (
    <footer className="footer">
      <div className="footer__logo">
      <img src={pictureLogo} />
      </div>
      <div className="footer__inner">© 2025 RIMAC Seguros y Reaseguros.</div>
    </footer>
  )
}
