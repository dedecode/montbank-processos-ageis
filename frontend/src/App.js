import { useState } from 'react';
import HomePage from './components/HomePage';
import Login from './components/Login';
import Register from './components/Register';
import Profile from './components/Profile';
import Cards from './components/Cards';
import './css/global.css';

function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showCards, setShowCards] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');

  const handleLoginClick = () => {
    setShowLogin(true);
    setShowRegister(false);
    setShowProfile(false);
    setShowCards(false);
  };

  const handleRegisterClick = () => {
    setShowRegister(true);
    setShowLogin(false);
    setShowProfile(false);
    setShowCards(false);
  };

  const handleProfileClick = () => {
    if (!!isLoggedIn) {
      setShowProfile(true);
      setShowLogin(false);
      setShowRegister(false);
      setShowCards(false);
    } else {
      closeForms();
      setShowLogin(true);
    }
  };

  const handleCardsClick = () => {
    if (!!isLoggedIn) {
      setShowCards(true);
      setShowProfile(false);
      setShowLogin(false);
      setShowRegister(false);
    } else {
      closeForms();
      setShowLogin(true);
    }
  };

  const closeForms = () => {
    setShowLogin(false);
    setShowRegister(false);
    setShowProfile(false);
    setShowCards(false);
  };

  const handleLogoutClick = () => {
    setIsLoggedIn(false);
    localStorage.clear();
    setUserName('');
    closeForms();
  };

  return (
    <div className="App">
      <HomePage
        onLoginClick={handleLoginClick}
        onRegisterClick={handleRegisterClick}
        onProfileClick={handleProfileClick}
        onCardsClick={handleCardsClick}
        onTransactionsClick={handleLoginClick}
        onHomeClick={closeForms}
        onLogoutClick={handleLogoutClick}
        isLoggedIn={isLoggedIn}
        userName={userName}
      />
      {showLogin && (
        <div className="modal-container">
          <Login onClose={closeForms} setIsLoggedIn={setIsLoggedIn} setUserName={setUserName} />
        </div>
      )}
      {showRegister && (
        <div className="modal-container">
          <Register onClose={closeForms} />
        </div>
      )}
      {showProfile && (
        <div className="modal-container">
          <Profile onClose={closeForms} onLogoutClick={handleLogoutClick} />
        </div>
      )}
      {showCards && (
        <div className="modal-container">
          <Cards onClose={closeForms} />
        </div>
      )}
    </div>
  );
}

export default App;
