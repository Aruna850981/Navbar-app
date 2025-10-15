// Write your code here
import './index.css'
import ThemeContext from '../../context/ThemeContext'

const About = () => (
  <ThemeContext.Consumer>
    {value => {
      const {isDarkTheme} = value

      const aboutTheme = isDarkTheme ? 'dark' : 'light'

      const imgTheme = isDarkTheme
        ? 'https://assets.ccbp.in/frontend/react-js/about-dark-img.png'
        : 'https://assets.ccbp.in/frontend/react-js/about-light-img.png'

      return (
        <div className={`homeCont ${aboutTheme}`}>
          <img className="homeImg" src={imgTheme} alt="about" />
          <h1>About</h1>
        </div>
      )
    }}
  </ThemeContext.Consumer>
)
export default About
