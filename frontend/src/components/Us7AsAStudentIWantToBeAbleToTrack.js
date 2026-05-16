import React, { useState, useEffect } from 'react';
import apiClient from '../services/api';
import styles from './Us7AsAStudentIWantToBeAbleToTrack.module.css';

/**
 * Us7AsAStudentIWantToBeAbleToTrack component
 * 
 * This component is responsible for tracking grades and displaying the progress of a student.
 * 
 * @returns {JSX.Element} The JSX element representing the Us7AsAStudentIWantToBeAbleToTrack component.
 */
const Us7AsAStudentIWantToBeAbleToTrack = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [grades, setGrades] = useState([]);
  const [studentName, setStudentName] = useState('');
  const [studentGrade, setStudentGrade] = useState(0);

  /**
   * Fetch grades from the API on mount
   */
  useEffect(() => {
    const fetchGrades = async () => {
      setLoading(true);
      try {
        const response = await apiClient.get('/admins/grades');
        setGrades(response.data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchGrades();
  }, []);

  /**
   * Handle form submission
   */
  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      const response = await apiClient.post('/admins/grades', {
        studentName,
        studentGrade,
      });
      setGrades([...grades, response.data]);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div className={styles.container}>
      <h1>Track Grades</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Student Name:
          <input
            type="text"
            value={studentName}
            onChange={(event) => setStudentName(event.target.value)}
          />
        </label>
        <label>
          Student Grade:
          <input
            type="number"
            value={studentGrade}
            onChange={(event) => setStudentGrade(event.target.valueAsNumber)}
          />
        </label>
        <button type="submit">Submit</button>
      </form>
      <h2>Grades:</h2>
      <ul>
        {grades.map((grade, index) => (
          <li key={index}>
            {grade.studentName}: {grade.studentGrade}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Us7AsAStudentIWantToBeAbleToTrack;