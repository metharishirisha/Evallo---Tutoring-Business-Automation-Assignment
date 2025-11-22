import { useState, useEffect } from 'react';
import api from '../services/api';
import TeamForm from '../components/TeamForm';

const Teams = () => {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingTeam, setEditingTeam] = useState(null);

  useEffect(() => {
    fetchTeams();
  }, []);

  const fetchTeams = async () => {
    try {
      const response = await api.get('/teams');
      setTeams(response.data);
    } catch (error) {
      console.error('Error fetching teams:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setEditingTeam(null);
    setShowForm(true);
  };

  const handleEdit = (team) => {
    setEditingTeam(team);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this team?')) {
      return;
    }

    try {
      await api.delete(`/teams/${id}`);
      fetchTeams();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to delete team');
    }
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingTeam(null);
    fetchTeams();
  };

  if (loading) {
    return <div className="container">Loading...</div>;
  }

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>Teams</h1>
        <button className="btn btn-primary" onClick={handleCreate}>
          Add Team
        </button>
      </div>

      {teams.length === 0 ? (
        <div className="card">
          <p>No teams found. Create your first team!</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
          {teams.map((team) => (
            <div key={team.id} className="card">
              <h3>{team.name}</h3>
              <p style={{ color: '#666', marginBottom: '10px' }}>{team.description || 'No description'}</p>
              <p style={{ fontSize: '14px', color: '#888' }}>
                Employees: {team.employeeCount || (team.Employees ? team.Employees.length : 0)}
              </p>
              <div style={{ marginTop: '15px' }}>
                <button
                  className="btn btn-secondary"
                  onClick={() => handleEdit(team)}
                  style={{ marginRight: '5px' }}
                >
                  Edit
                </button>
                <button
                  className="btn btn-danger"
                  onClick={() => handleDelete(team.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showForm && (
        <TeamForm
          team={editingTeam}
          onClose={handleFormClose}
          onSuccess={handleFormClose}
        />
      )}
    </div>
  );
};

export default Teams;

