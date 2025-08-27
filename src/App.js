import './App.css'
import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'

class App extends Component {
  state = {
    websiteName: '',
    userName: '',
    password: '',
    userPwdDetails: [],
    searchWebName: '',
    showPwd: false,
  }

  onChangeUserName = event => {
    this.setState({
      userName: event.target.value,
    })
  }

  onChangeWebSite = event => {
    this.setState({
      websiteName: event.target.value,
    })
  }

  onChangePwd = event => {
    this.setState({
      password: event.target.value,
    })
  }

  submitForm = event => {
    event.preventDefault()
    const {websiteName, userName, password} = this.state
    if (websiteName !== '' && userName !== '' && password !== '') {
      const colors = [
        '#0b69ff',
        '#94a3b8',
        '#b6c3ca',
        '#7683cb',
        '#f59e0b',
        '#10b981',
        '#f97316',
        '#14b8a6',
        '#b91c1c',
        '#ffffff',
        '#0ea5e9',
      ]
      const randomColorIndex = Math.floor(Math.random() * colors.length)
      const userBgColor = colors[randomColorIndex]
      const userId = uuidv4()

      const userPwdDetails = {
        userId,
        websiteName,
        userName,
        password,
        userBgColor,
      }

      this.setState(prevState => ({
        userPwdDetails: [...prevState.userPwdDetails, userPwdDetails],
        websiteName: '',
        userName: '',
        password: '',
      }))
    }
  }

  searchUser = event => {
    this.setState({
      searchWebName: event.target.value,
    })
  }

  deleteUser = userId => {
    this.setState(prevState => ({
      userPwdDetails: prevState.userPwdDetails.filter(
        eachUser => eachUser.userId != userId,
      ),
    }))
    console.log('Deleted User:', userId)
  }

  userPwdCard = eachUserPwdDetails => {
    const {userId, websiteName, userName, password, userBgColor} =
      eachUserPwdDetails
    const {showPwd} = this.state
    return (
      <li className="user-pwd-card">
        <div className="user-details-container">
          <h1 className="user-profile" style={{backgroundColor: userBgColor}}>
            {websiteName[0].toUpperCase()}
          </h1>
          <div className="user-cred-details">
            <p className="web-name">{websiteName}</p>
            <p className="user-name">{userName}</p>
            {showPwd ? (
              <p>{password}</p>
            ) : (
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-stars-img.png"
                alt="stars"
                className="stars-img"
              />
            )}
          </div>
        </div>
        <button
          className="delete-btn-container"
          data-testid="delete"
          onClick={() => this.deleteUser(userId)}
        >
          <img
            src="https://assets.ccbp.in/frontend/react-js/password-manager-delete-img.png"
            alt="delete"
            className="delete-icon"
          />
        </button>
      </li>
    )
  }

  checkBoxToggle = () => {
    this.setState(prevState => ({
      showPwd: !prevState.showPwd,
    }))
  }

  maskedPwdView = () => {
    const {userPwdDetails, searchWebName} = this.state
    const newUserPwdDetails = userPwdDetails.filter(eachUser =>
      eachUser.websiteName.toLowerCase().includes(searchWebName.toLowerCase()),
    )
    return (
      <ul className="masked-pwd-container">
        {newUserPwdDetails.map(eachUserPwdDetails =>
          this.userPwdCard(eachUserPwdDetails),
        )}
      </ul>
    )
  }

  noPwdView = () => {
    return (
      <div className="no-pwd-view">
        <img
          src="https://assets.ccbp.in/frontend/react-js/no-passwords-img.png"
          alt="no passwords"
          className="no-pwd-img"
        />
        <p>No Passwords</p>
      </div>
    )
  }

  render() {
    const {websiteName, userName, password, userPwdDetails, showPwd} =
      this.state
    const totalUsersList = userPwdDetails.length
    console.log(totalUsersList)
    return (
      <div className="app-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/password-manager-logo-img.png"
          alt="app logo"
          className="app-logo"
        />
        <div className="user-pwd-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/password-manager-sm-img.png"
            alt="password manager"
            className="pwd-img-sm"
          />
          <div className="pwd-deposit-container">
            <h1 className="pwd-deposit-head">Add New Password</h1>
            <form className="pwd-form-container">
              <div className="each-input-container">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/password-manager-website-img.png"
                  alt="website"
                  className="each-input-icon"
                />
                <input
                  type="text"
                  placeholder="Enter Website"
                  className="input-element"
                  onChange={this.onChangeWebSite}
                  value={websiteName}
                />
              </div>
              <div className="each-input-container">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/password-manager-username-img.png"
                  alt="username"
                  className="each-input-icon"
                />
                <input
                  type="text"
                  placeholder="Enter Username"
                  className="input-element"
                  onChange={this.onChangeUserName}
                  value={userName}
                />
              </div>
              <div className="each-input-container">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/password-manager-password-img.png"
                  alt="password"
                  className="each-input-icon"
                />
                <input
                  type="password"
                  placeholder="Enter Password"
                  className="input-element"
                  onChange={this.onChangePwd}
                  value={password}
                />
              </div>
              <div
                className="add-btn-container"
                type="submit"
                onClick={this.submitForm}
              >
                <button className="add-btn">Add</button>
              </div>
            </form>
          </div>

          <img
            src="https://assets.ccbp.in/frontend/react-js/password-manager-lg-img.png"
            alt="password manager"
            className="pwd-img-lg"
          />
        </div>
        <div className="password-storage-container">
          <div className="pwd-dash-navbar-container">
            <div className="pwd-storage-head">
              <h1 className="pwd-deposit-head">Your Passwords</h1>
              <p className="pwd-users-list">{totalUsersList}</p>
            </div>
            <div className="pwd-storage-search">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-search-img.png"
                alt="search"
                className="search-img"
              />
              <input
                type="search"
                className="search-input"
                placeholder="Search"
                onChange={this.searchUser}
              />
            </div>
          </div>
          <hr />
          <div>
            <div className="pwd-toggler-container">
              <input
                type="checkbox"
                onChange={this.checkBoxToggle}
                checked={showPwd}
                id = "showPasswordsCheckbox"
              />
              <label htmlFor = "showPasswordsCheckbox">Show Passwords</label>
            </div>
          </div>
          <div className="user-pwds-storage-container">
            {totalUsersList > 0 ? this.maskedPwdView() : this.noPwdView()}
          </div>
        </div>
      </div>
    )
  }
}

export default App
