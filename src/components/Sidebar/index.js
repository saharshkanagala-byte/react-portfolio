import { Link } from 'react-router-dom'
import './index.scss'
import LogoS from '../../assets/images/logo-s.png'
import LogoSubtitle from '../../assets/images/logo_sub.png'

const Sidebar = () => (
  <div className="nav-bar" style={{ background: 'red', width: 60, height: '100vh', position: 'absolute', top: 0, left: 0 }}>
    <Link className="logo" to="/">
      <img src={LogoS} alt="logo" />
      <img className="sub-logo" src={LogoSubtitle} alt="saharsh" />
    </Link>
  </div>
)

export default Sidebar