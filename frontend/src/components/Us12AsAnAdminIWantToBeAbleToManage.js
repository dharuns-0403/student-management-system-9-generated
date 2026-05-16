import React, { useState, useEffect } from 'react';
import apiClient from '../services/api';
import CourseCard from './CourseCard';

/**
 * Us12AsAnAdminIWantToBeAbleToManage component
 * 
 * @description Displays a list of courses managed by the admin
 * @author [Your Name]
 */
const Us12AsAnAdminIWantToBeAbleToManage = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /**
   * Fetches courses from the API on mount
   */
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await apiClient.get('/courses');
        setCourses(response.data);
        setLoading(false);
      } catch (error) {
        setError(error.message);
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  /**
   * Handles form submission
   * @param {Object} data - Course data to be submitted
   */
  const handleSubmit = async (data) => {
    try {
      const response = await apiClient.post('/courses', data);
      setCourses([...courses, response.data]);
    } catch (error) {
      setError(error.message);
    }
  };

  /**
   * Handles course deletion
   * @param {Object} course - Course to be deleted
   */
  const handleDelete = async (course) => {
    try {
      await apiClient.delete(`/courses/${course.id}`);
      setCourses(courses.filter((c) => c.id !== course.id));
    } catch (error) {
      setError(error.message);
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div>
      <h1>Courses</h1>
      <button onClick={() => handleSubmit({ name: 'New Course' })}>
        Add Course
      </button>
      <ul>
        {courses.map((course) => (
          <li key={course.id}>
            <CourseCard course={course} onDelete={() => handleDelete(course)} />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Us12AsAnAdminIWantToBeAbleToManage;