// Write your code here
import './index.css'
import {Link} from 'react-router-dom'
import ThemeContext from '../../context/ThemeContext'

const Navbar = () => (
  <ThemeContext.Consumer>
    {value => {
      const {isDarkTheme, toggleTheme} = value

      const changeThemeBtn = () => {
        toggleTheme()
      }

      const lightTheme = isDarkTheme ? 'dark' : 'light'
      const logoTheme = isDarkTheme
        ? 'https://assets.ccbp.in/frontend/react-js/website-logo-dark-theme-img.png'
        : 'https://assets.ccbp.in/frontend/react-js/website-logo-light-theme-img.png'

      const btnTheme = isDarkTheme
        ? 'https://assets.ccbp.in/frontend/react-js/light-theme-img.png'
        : 'https://assets.ccbp.in/frontend/react-js/dark-theme-img.png'

      return (
        <div className={`navbarCont ${lightTheme}`}>
          <img className="logo" src={logoTheme} alt="website logo" />
          <ul className="head">
            <li>
              <Link to="/" className={`text ${lightTheme}`}>
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className={`text ${lightTheme}`}>
                About
              </Link>
            </li>
          </ul>
          <button
            className="themeBtn"
            data-testid="theme"
            type="button"
            onClick={changeThemeBtn}
          >
            <img className="btn" src={btnTheme} alt="theme" />
          </button>
        </div>
      )
    }}
  </ThemeContext.Consumer>
)
export default Navbar
