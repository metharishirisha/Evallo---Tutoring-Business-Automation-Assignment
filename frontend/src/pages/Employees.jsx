import { useState, useEffect } from 'react';
import api from '../services/api';
import EmployeeForm from '../components/EmployeeForm';
import EmployeeAssignModal from '../components/EmployeeAssignModal';

const Employees = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [editingEmployee, setEditingEmployee] = useState(null);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const response = await api.get('/employees');
      setEmployees(response.data);
    } catch (error) {
      console.error('Error fetching employees:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setEditingEmployee(null);
    setShowForm(true);
  };

  const handleEdit = (employee) => {
    setEditingEmployee(employee);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this employee?')) {
      return;
    }

    try {
      await api.delete(`/employees/${id}`);
      fetchEmployees();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to delete employee');
    }
  };

  const handleAssign = (employee) => {
    setSelectedEmployee(employee);
    setShowAssignModal(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingEmployee(null);
    fetchEmployees();
  };

  const handleAssignClose = () => {
    setShowAssignModal(false);
    setSelectedEmployee(null);
    fetchEmployees();
  };

  if (loading) {
    return <div className="container">Loading...</div>;
  }

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>Employees</h1>
        <button className="btn btn-primary" onClick={handleCreate}>
          Add Employee
        </button>
      </div>

      {employees.length === 0 ? (
        <div className="card">
          <p>No employees found. Create your first employee!</p>
        </div>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Teams</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((employee) => (
              <tr key={employee.id}>
                <td>{employee.first_name} {employee.last_name}</td>
                <td>{employee.email || '-'}</td>
                <td>{employee.phone || '-'}</td>
                <td>
                  {employee.Teams && employee.Teams.length > 0
                    ? employee.Teams.map(t => t.name).join(', ')
                    : 'No teams'}
                </td>
                <td>
                  <button
                    className="btn btn-secondary"
                    onClick={() => handleEdit(employee)}
                    style={{ marginRight: '5px' }}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-success"
                    onClick={() => handleAssign(employee)}
                    style={{ marginRight: '5px' }}
                  >
                    Assign Teams
                  </button>
                  <button
                    className="btn btn-danger"
                    onClick={() => handleDelete(employee.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {showForm && (
        <EmployeeForm
          employee={editingEmployee}
          onClose={handleFormClose}
          onSuccess={handleFormClose}
        />
      )}

      {showAssignModal && selectedEmployee && (
        <EmployeeAssignModal
          employee={selectedEmployee}
          onClose={handleAssignClose}
          onSuccess={handleAssignClose}
        />
      )}
    </div>
  );
};

export default Employees;

