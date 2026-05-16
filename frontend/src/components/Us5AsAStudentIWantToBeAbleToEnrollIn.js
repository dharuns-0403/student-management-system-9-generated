import React, { useState, useEffect } from 'react';
import apiClient from '../services/api';
import './Us5AsAStudentIWantToBeAbleToEnrollIn.css';

/**
 * Component for enrolling in courses.
 */
const Us5AsAStudentIWantToBeAbleToEnrollIn = () => {
  const [courses, setCourses] = useState([]);
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [enrollmentLoading, setEnrollmentLoading] = useState(false);
  const [enrollmentError, setEnrollmentError] = useState(null);

  /**
   * Fetch courses on mount.
   */
  useEffect(() => {
    const fetchCourses = async () => {
      setLoading(true);
      try {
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
   * Handle course selection.
   */
  const handleCourseSelect = (course) => {
    setSelectedCourse(course);
  };

  /**
   * Handle course enrollment.
   */
  const handleEnrollCourse = async () => {
    setEnrollmentLoading(true);
    try {
      const response = await apiClient.post('/enrollments', { courseId: selectedCourse.id });
      setEnrolledCourses([...enrolledCourses, response.data]);
      setSelectedCourse(null);
    } catch (error) {
      setEnrollmentError(error.message);
    } finally {
      setEnrollmentLoading(false);
    }
  };

  /**
   * Render course list.
   */
  const renderCourseList = () => {
    if (loading) {
      return <div>Loading...</div>;
    }
    if (error) {
      return <div>Error: {error}</div>;
    }
    return (
      <ul>
        {courses.map((course) => (
          <li key={course.id}>
            <button onClick={() => handleCourseSelect(course)}>{course.name}</button>
          </li>
        ))}
      </ul>
    );
  };

  /**
   * Render enrolled courses list.
   */
  const renderEnrolledCourses = () => {
    if (enrolledCourses.length === 0) {
      return <div>No enrolled courses.</div>;
    }
    return (
      <ul>
        {enrolledCourses.map((course) => (
          <li key={course.id}>{course.name}</li>
        ))}
      </ul>
    );
  };

  /**
   * Render enrollment form.
   */
  const renderEnrollmentForm = () => {
    if (!selectedCourse) {
      return null;
    }
    return (
      <div>
        <h2>Enroll in {selectedCourse.name}</h2>
        <button onClick={handleEnrollCourse} disabled={enrollmentLoading}>
          {enrollmentLoading ? 'Enrolling...' : 'Enroll'}
        </button>
        {enrollmentError && <div>Error: {enrollmentError}</div>}
      </div>
    );
  };

  return (
    <div className="us5-as-a-student-i-want-to-be-able-to-enroll-in">
      <h1>Enroll in Courses</h1>
      {renderCourseList()}
      {renderEnrolledCourses()}
      {renderEnrollmentForm()}
    </div>
  );
};

export default Us5AsAStudentIWantToBeAbleToEnrollIn;