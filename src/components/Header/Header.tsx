
import './Header.scss';
import pictureLogo from "../../assets/logo.png";

export default function Header(){
  return (
    <header className="header" role="banner">
     <div className="header__logo">
      <img src={pictureLogo} />
     </div>
     <div className="header__info">
      <span className="header__tagline">¡Compra por este medio!</span>
      <span className="header__phone">📞 (01) 411 6001</span>
     </div>
    </header>
  )
}
