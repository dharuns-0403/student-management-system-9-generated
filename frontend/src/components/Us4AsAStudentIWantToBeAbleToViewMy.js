import React, { useState, useEffect } from 'react';
import apiClient from '../services/api';
import './profile.css';

/**
 * US-4: As a student, I want to be able to view my profile so that I can see my information.
 */
const Us4AsAStudentIWantToBeAbleToViewMy = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [profile, setProfile] = useState({});

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await apiClient.get('/admins/me');
        setProfile(response.data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    // Add form submission handling logic here
    console.log(profile);
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div className="profile-container">
      <h1>My Profile</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Username:</label>
          <p>{profile.username}</p>
        </div>
        <div className="form-group">
          <label>Email:</label>
          <p>{profile.email}</p>
        </div>
        <div className="form-group">
          <label>Name:</label>
          <p>{profile.name}</p>
        </div>
        <button type="submit">Save Changes</button>
      </form>
    </div>
  );
};

export default Us4AsAStudentIWantToBeAbleToViewMy;