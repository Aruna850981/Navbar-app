// Write your code here
import './index.css'
import ThemeContext from '../../context/ThemeContext'

const NotFound = () => (
  <ThemeContext.Consumer>
    {value => {
      const {isDarkTheme} = value

      const notfoundTheme = isDarkTheme ? 'dark' : 'light'

      return (
        <div className={`notfoundCont ${notfoundTheme}`}>
          <img
            className="img"
            src="https://assets.ccbp.in/frontend/react-js/not-found-img.png"
            alt="not found"
          />
          <h1>Lost your way</h1>
          <p>We cannot seem to find the page</p>
        </div>
      )
    }}
  </ThemeContext.Consumer>
)
export default NotFound
