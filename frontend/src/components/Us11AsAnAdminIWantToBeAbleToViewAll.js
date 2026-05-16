import React, { useState, useEffect } from 'react';
import apiClient from '../services/api';

/**
 * Component to view all students as an admin.
 */
const Us11AsAnAdminIWantToBeAbleToViewAll = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /**
   * Fetch students data from API on mount.
   */
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await apiClient.get('/students');
        setStudents(response.data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchStudents();
  }, []);

  /**
   * Handle form submission.
   */
  const handleSubmit = (event) => {
    event.preventDefault();
    // TO DO: Implement form submission logic here
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div>
      <h1>View All Students</h1>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Us11AsAnAdminIWantToBeAbleToViewAll;