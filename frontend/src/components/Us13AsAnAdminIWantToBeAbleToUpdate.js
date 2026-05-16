import React, { useState, useEffect } from 'react';
import apiClient from '../services/api';
import './us13-as-an-admin-i-want-to-be-able-to-update.css';

/**
 * US-13: As an admin, I want to be able to update student grades so that I can manage student performance.
 */
const Us13AsAnAdminIWantToBeAbleToUpdate = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [grade, setGrade] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const fetchStudents = async () => {
      setLoading(true);
      try {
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

  const handleSelectStudent = (student) => {
    setSelectedStudent(student);
    setGrade(student.grade);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitted(true);
    if (!selectedStudent || !grade) return;
    try {
      await apiClient.put(`/students/${selectedStudent.id}`, { grade });
      setSelectedStudent(null);
      setGrade('');
      setSubmitted(false);
    } catch (error) {
      setError(error.message);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="us13-as-an-admin-i-want-to-be-able-to-update">
      <h1>Update Student Grades</h1>
      <form onSubmit={handleSubmit}>
        <select value={selectedStudent ? selectedStudent.name : ''} onChange={(event) => handleSelectStudent(students.find((student) => student.name === event.target.value))}>
          <option value="">Select a student</option>
          {students.map((student) => (
            <option key={student.id} value={student.name}>
              {student.name}
            </option>
          ))}
        </select>
        {selectedStudent && (
          <>
            <label>Grade:</label>
            <input
              type="number"
              value={grade}
              onChange={(event) => setGrade(event.target.value)}
              disabled={submitted}
            />
            <button type="submit" disabled={submitted}>
              Update Grade
            </button>
          </>
        )}
      </form>
      {submitted && (
        <div>
          <p>Grade updated successfully!</p>
        </div>
      )}
    </div>
  );
};

export default Us13AsAnAdminIWantToBeAbleToUpdate;