import React, { useState, useEffect } from 'react';
import { apiClient } from '../services/api';
import { Button, Form, Modal, Table } from 'react-bootstrap';

/**
 * Admins page component
 */
const Admins = () => {
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [adminToEdit, setAdminToEdit] = useState(null);
  const [newAdmin, setNewAdmin] = useState({
    name: '',
    email: '',
    role: 'admin',
  });

  /**
   * Fetch admins data on mount
   */
  useEffect(() => {
    const fetchAdmins = async () => {
      try {
        const response = await apiClient.get('/admins');
        setAdmins(response.data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchAdmins();
  }, []);

  /**
   * Handle create admin form submission
   */
  const handleCreateAdminSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await apiClient.post('/admins', newAdmin);
      setAdmins([...admins, response.data]);
      setNewAdmin({
        name: '',
        email: '',
        role: 'admin',
      });
      setShowModal(false);
    } catch (error) {
      setError(error.message);
    }
  };

  /**
   * Handle edit admin form submission
   */
  const handleEditAdminSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await apiClient.put(`/admins/${adminToEdit.id}`, newAdmin);
      const updatedAdmins = admins.map((admin) =>
        admin.id === adminToEdit.id ? response.data : admin
      );
      setAdmins(updatedAdmins);
      setNewAdmin({
        name: '',
        email: '',
        role: 'admin',
      });
      setAdminToEdit(null);
      setShowModal(false);
    } catch (error) {
      setError(error.message);
    }
  };

  /**
   * Handle delete admin
   */
  const handleDeleteAdmin = async (id) => {
    try {
      await apiClient.delete(`/admins/${id}`);
      const updatedAdmins = admins.filter((admin) => admin.id !== id);
      setAdmins(updatedAdmins);
    } catch (error) {
      setError(error.message);
    }
  };

  /**
   * Render admins table
   */
  const renderAdminsTable = () => {
    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error}</p>;
    return (
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {admins.map((admin) => (
            <tr key={admin.id}>
              <td>{admin.id}</td>
              <td>{admin.name}</td>
              <td>{admin.email}</td>
              <td>{admin.role}</td>
              <td>
                <Button
                  variant="primary"
                  onClick={() => {
                    setAdminToEdit(admin);
                    setNewAdmin(admin);
                    setShowModal(true);
                  }}
                >
                  Edit
                </Button>
                <Button
                  variant="danger"
                  onClick={() => handleDeleteAdmin(admin.id)}
                >
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    );
  };

  /**
   * Render create admin form
   */
  const renderCreateAdminForm = () => {
    return (
      <Form onSubmit={handleCreateAdminSubmit}>
        <Form.Group controlId="name">
          <Form.Label>Name</Form.Label>
          <Form.Control
            type="text"
            value={newAdmin.name}
            onChange={(event) =>
              setNewAdmin((prevAdmin) => ({ ...prevAdmin, name: event.target.value }))
            }
          />
        </Form.Group>
        <Form.Group controlId="email">
          <Form.Label>Email</Form.Label>
          <Form.Control
            type="email"
            value={newAdmin.email}
            onChange={(event) =>
              setNewAdmin((prevAdmin) => ({ ...prevAdmin, email: event.target.value }))
            }
          />
        </Form.Group>
        <Form.Group controlId="role">
          <Form.Label>Role</Form.Label>
          <Form.Control
            as="select"
            value={newAdmin.role}
            onChange={(event) =>
              setNewAdmin((prevAdmin) => ({ ...prevAdmin, role: event.target.value }))
            }
          >
            <option value="admin">Admin</option>
            <option value="user">User</option>
          </Form.Control>
        </Form.Group>
        <Button variant="primary" type="submit">
          Create Admin
        </Button>
      </Form>
    );
  };

  /**
   * Render edit admin form
   */
  const renderEditAdminForm = () => {
    return (
      <Form onSubmit={handleEditAdminSubmit}>
        <Form.Group controlId="name">
          <Form.Label>Name</Form.Label>
          <Form.Control
            type="text"
            value={newAdmin.name}
            onChange={(event) =>
              setNewAdmin((prevAdmin) => ({ ...prevAdmin, name: event.target.value }))
            }
          />
        </Form.Group>
        <Form.Group controlId="email">
          <Form.Label>Email</Form.Label>
          <Form.Control
            type="email"
            value={newAdmin.email}
            onChange={(event) =>
              setNewAdmin((prevAdmin) => ({ ...prevAdmin, email: event.target.value }))
            }
          />
        </Form.Group>
        <Form.Group controlId="role">
          <Form.Label>Role</Form.Label>
          <Form.Control
            as="select"
            value={newAdmin.role}
            onChange={(event) =>
              setNewAdmin((prevAdmin) => ({ ...prevAdmin, role: event.target.value }))
            }
          >
            <option value="admin">Admin</option>
            <option value="user">User</option>
          </Form.Control>
        </Form.Group>
        <Button variant="primary" type="submit">
          Save Changes
        </Button>
      </Form>
    );
  };

  /**
   * Render page content
   */
  return (
    <div>
      <h1>Admins</h1>
      <Button variant="primary" onClick={() => setShowModal(true)}>
        Create Admin
      </Button>
      {renderAdminsTable()}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>
            {adminToEdit ? 'Edit Admin' : 'Create Admin'}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {adminToEdit ? renderEditAdminForm() : renderCreateAdminForm()}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default Admins;