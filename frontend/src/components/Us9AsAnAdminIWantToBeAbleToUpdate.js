import React, { useState, useEffect } from 'react';
import apiClient from '../services/api';
import styles from './Us9AsAnAdminIWantToBeAbleToUpdate.module.css';

/**
 * As an admin, I want to be able to update course details so that I can make changes to existing courses.
 */
const Us9AsAnAdminIWantToBeAbleToUpdate = () => {
  const [courseDetails, setCourseDetails] = useState({
    title: '',
    description: '',
    price: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const fetchCourseDetails = async () => {
      try {
        setLoading(true);
        const response = await apiClient.get('/admin/courses');
        setCourseDetails(response.data);
      } catch (error) {
        setErrors({ message: 'Failed to load course details' });
      } finally {
        setLoading(false);
      }
    };
    fetchCourseDetails();
  }, []);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setCourseDetails((prevCourseDetails) => ({ ...prevCourseDetails, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      setLoading(true);
      const response = await apiClient.put('/admin/courses', courseDetails);
      setSuccess(true);
      setCourseDetails(response.data);
    } catch (error) {
      setErrors(error.response.data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <h1>Update Course Details</h1>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <form onSubmit={handleSubmit}>
          <label>
            Title:
            <input
              type="text"
              name="title"
              value={courseDetails.title}
              onChange={handleInputChange}
            />
            {errors.title && <div style={{ color: 'red' }}>{errors.title}</div>}
          </label>
          <br />
          <label>
            Description:
            <textarea
              name="description"
              value={courseDetails.description}
              onChange={handleInputChange}
            />
            {errors.description && <div style={{ color: 'red' }}>{errors.description}</div>}
          </label>
          <br />
          <label>
            Price:
            <input
              type="number"
              name="price"
              value={courseDetails.price}
              onChange={handleInputChange}
            />
            {errors.price && <div style={{ color: 'red' }}>{errors.price}</div>}
          </label>
          <br />
          <button type="submit">Update Course</button>
          {success && <p>Course details updated successfully!</p>}
        </form>
      )}
      {errors.message && <div style={{ color: 'red' }}>{errors.message}</div>}
    </div>
  );
};

export default Us9AsAnAdminIWantToBeAbleToUpdate;