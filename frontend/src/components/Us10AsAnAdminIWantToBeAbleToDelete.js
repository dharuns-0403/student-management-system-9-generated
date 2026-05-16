import React, { useState, useEffect } from 'react';
import apiClient from '../services/api';
import styles from './Us10AsAnAdminIWantToBeAbleToDelete.module.css';

/**
 * Us10AsAnAdminIWantToBeAbleToDelete component
 * 
 * This component allows admins to delete courses.
 * 
 * @returns {JSX.Element} The Us10AsAnAdminIWantToBeAbleToDelete component.
 */
const Us10AsAnAdminIWantToBeAbleToDelete = () => {
  const [courseId, setCourseId] = useState('');
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  /**
   * Fetch courses on mount.
   */
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);
        const response = await apiClient.get('/courses');
        setCourses(response.data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  /**
   * Handle form submission.
   * 
   * @param {SyntheticEvent} event The form submission event.
   */
  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      setLoading(true);
      await apiClient.delete(`/courses/${courseId}`);
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
      }, 3000);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Handle course ID change.
   * 
   * @param {ChangeEvent} event The course ID change event.
   */
  const handleCourseIdChange = (event) => {
    setCourseId(event.target.value);
  };

  return (
    <div className={styles.container}>
      <h1>Delete Course</h1>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <form onSubmit={handleSubmit}>
          <label>
            Course ID:
            <input
              type="number"
              value={courseId}
              onChange={handleCourseIdChange}
              required
            />
          </label>
          <button type="submit" disabled={!courseId}>
            Delete Course
          </button>
          {error && <p style={{ color: 'red' }}>{error}</p>}
          {success && <p style={{ color: 'green' }}>Course deleted successfully!</p>}
          <ul>
            {courses.map((course, index) => (
              <li key={index}>{course.name}</li>
            ))}
          </ul>
        </form>
      )}
    </div>
  );
};

export default Us10AsAnAdminIWantToBeAbleToDelete;