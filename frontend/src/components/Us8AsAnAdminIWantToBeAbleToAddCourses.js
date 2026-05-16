import React, { useState, useEffect } from 'react';
import apiClient from '../services/api';
import './Us8AsAnAdminIWantToBeAbleToAddCourses.css';

/**
 * As an admin, I want to be able to add courses so that I can manage course offerings.
 * 
 * @returns {JSX.Element} - The Us8AsAnAdminIWantToBeAbleToAddCourses component.
 */
function Us8AsAnAdminIWantToBeAbleToAddCourses() {
  // State management for form fields and API responses
  const [courseName, setCourseName] = useState('');
  const [courseDescription, setCourseDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [courses, setCourses] = useState([]);

  // Fetch courses on mount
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

  // Handle form submission
  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      setLoading(true);
      const response = await apiClient.post('/courses', {
        name: courseName,
        description: courseDescription,
      });
      setCourses([...courses, response.data]);
      setCourseName('');
      setCourseDescription('');
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Render form inputs or data display
  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div className="container">
      <h1>Add Course</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Course Name:
          <input
            type="text"
            value={courseName}
            onChange={(event) => setCourseName(event.target.value)}
          />
        </label>
        <label>
          Course Description:
          <textarea
            value={courseDescription}
            onChange={(event) => setCourseDescription(event.target.value)}
          />
        </label>
        <button type="submit">Add Course</button>
      </form>
      <h2>Courses:</h2>
      <ul>
        {courses.map((course) => (
          <li key={course.id}>{course.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default Us8AsAnAdminIWantToBeAbleToAddCourses;