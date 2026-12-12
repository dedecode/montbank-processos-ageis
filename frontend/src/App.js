import { useState } from 'react';
import HomePage from './components/HomePage';
import Login from './components/Login';
import Register from './components/Register';
import './css/global.css';

function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');

  const handleLoginClick = () => {
    setShowLogin(true);
    setShowRegister(false);
  };

  const handleRegisterClick = () => {
    setShowRegister(true);
    setShowLogin(false);
  };

  const closeForms = () => {
    setShowLogin(false);
    setShowRegister(false);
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
        onProfileClick={handleLoginClick}
        onCardsClick={handleLoginClick}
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
    </div>
  );
}

export default App;
