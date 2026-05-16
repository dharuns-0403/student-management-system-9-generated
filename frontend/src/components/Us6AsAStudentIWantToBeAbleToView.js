import React, { useState, useEffect } from 'react';
import apiClient from '../services/api';

/**
 * Us6AsAStudentIWantToBeAbleToView component displays enrolled courses for a student.
 *
 * @returns {JSX.Element} The Us6AsAStudentIWantToBeAbleToView component.
 */
function Us6AsAStudentIWantToBeAbleToView() {
  const [courses, setCourses] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [studentId, setStudentId] = useState('');

  /**
   * Fetches enrolled courses for the student when the component mounts.
   */
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);
        const response = await apiClient.get('/enrolled-courses');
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
   * Handles form submission by fetching enrolled courses for the student.
   *
   * @param {Event} event The form submission event.
   */
  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      setLoading(true);
      const response = await apiClient.get(`/enrolled-courses/${studentId}`);
      setCourses(response.data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Renders the Us6AsAStudentIWantToBeAbleToView component.
   *
   * @returns {JSX.Element} The JSX element representing the component.
   */
  return (
    <div className="container">
      <h1>Enrolled Courses</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Student ID:
          <input
            type="text"
            value={studentId}
            onChange={(event) => setStudentId(event.target.value)}
          />
        </label>
        <button type="submit" disabled={loading}>
          {loading ? 'Loading...' : 'Fetch Courses'}
        </button>
      </form>
      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p style={{ color: 'red' }}>{error}</p>
      ) : (
        <ul>
          {courses.map((course) => (
            <li key={course.id}>
              {course.name} ({course.code})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Us6AsAStudentIWantToBeAbleToView;