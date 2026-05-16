import React, { useState, useEffect } from 'react';
import apiClient from '../services/api';
import styles from './Us2AsAUserIWantToBeAbleToLoginToThe.module.css';

/**
 * Us2AsAUserIWantToBeAbleToLoginToThe component
 * Handles user login functionality
 * @returns {JSX.Element}
 */
const Us2AsAUserIWantToBeAbleToLoginToThe = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [admin, setAdmin] = useState(null);

  /**
   * Fetch admins data on mount
   */
  useEffect(() => {
    const fetchAdmins = async () => {
      try {
        setLoading(true);
        const response = await apiClient.get('/admins');
        setAdmin(response.data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchAdmins();
  }, []);

  /**
   * Handle form submission
   */
  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      setLoading(true);
      const response = await apiClient.post('/admins/login', { email, password });
      // Handle successful login response
      console.log(response.data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <h1>Login</h1>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <form onSubmit={handleSubmit}>
          <label>
            Email:
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </label>
          <br />
          <label>
            Password:
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </label>
          <br />
          <button type="submit">Login</button>
          {error && <p style={{ color: 'red' }}>{error}</p>}
        </form>
      )}
      {admin && (
        <div>
          <h2>Admins:</h2>
          <ul>
            {admin.map((admin) => (
              <li key={admin.id}>{admin.name}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Us2AsAUserIWantToBeAbleToLoginToThe;