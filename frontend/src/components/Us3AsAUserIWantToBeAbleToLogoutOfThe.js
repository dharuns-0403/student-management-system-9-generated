import React, { useState, useEffect } from 'react';
import apiClient from '../services/api';
import './Us3AsAUserIWantToBeAbleToLogoutOfThe.css';

/**
 * US-3: As a user, I want to be able to logout of the system so that I can secure my account.
 */
const Us3AsAUserIWantToBeAbleToLogoutOfThe = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [loggedOut, setLoggedOut] = useState(false);

  useEffect(() => {
    const handleLogout = async () => {
      try {
        setLoading(true);
        setError(null);
        setLoggedOut(false);
        await apiClient.post('/logout');
        setLoggedOut(true);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    handleLogout();
  }, []);

  const handleLogoutFormSubmit = async (event) => {
    event.preventDefault();
    try {
      setLoading(true);
      setError(null);
      setLoggedOut(false);
      await apiClient.post('/logout');
      setLoggedOut(true);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="logout-container">
      <h2>Logout</h2>
      {loggedOut ? (
        <div>
          <p>You have been logged out.</p>
          <button onClick={() => window.location.reload()}>Back to Login</button>
        </div>
      ) : (
        <form onSubmit={handleLogoutFormSubmit}>
          <button type="submit" disabled={loading}>
            {loading ? 'Logging out...' : 'Logout'}
          </button>
          {error && <p style={{ color: 'red' }}>{error}</p>}
        </form>
      )}
    </div>
  );
};

export default Us3AsAUserIWantToBeAbleToLogoutOfThe;