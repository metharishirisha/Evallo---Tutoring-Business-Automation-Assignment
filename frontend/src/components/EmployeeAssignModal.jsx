import { useState, useEffect } from 'react';
import api from '../services/api';

const EmployeeAssignModal = ({ employee, onClose, onSuccess }) => {
  const [teams, setTeams] = useState([]);
  const [selectedTeams, setSelectedTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchTeams();
  }, []);

  useEffect(() => {
    if (employee && employee.Teams) {
      setSelectedTeams(employee.Teams.map(t => t.id));
    }
  }, [employee]);

  const fetchTeams = async () => {
    try {
      const response = await api.get('/teams');
      setTeams(response.data);
    } catch (error) {
      setError('Failed to fetch teams');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleTeam = (teamId) => {
    setSelectedTeams(prev => {
      if (prev.includes(teamId)) {
        return prev.filter(id => id !== teamId);
      } else {
        return [...prev, teamId];
      }
    });
  };

  const handleSave = async () => {
    setSaving(true);
    setError('');

    try {
      // Get current team assignments
      const currentTeamIds = employee.Teams ? employee.Teams.map(t => t.id) : [];
      
      // Find teams to add and remove
      const teamsToAdd = selectedTeams.filter(id => !currentTeamIds.includes(id));
      const teamsToRemove = currentTeamIds.filter(id => !selectedTeams.includes(id));

      // Add new assignments
      for (const teamId of teamsToAdd) {
        await api.post(`/teams/${teamId}/assign`, { employeeId: employee.id });
      }

      // Remove old assignments
      for (const teamId of teamsToRemove) {
        await api.delete(`/teams/${teamId}/unassign`, {
          data: { employeeId: employee.id }
        });
      }

      onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update team assignments');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="modal">
        <div className="modal-content">
          <p>Loading teams...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="modal">
      <div className="modal-content">
        <div className="modal-header">
          <h2>Assign Teams to {employee.first_name} {employee.last_name}</h2>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>
        {error && <div className="error">{error}</div>}
        <div>
          {teams.length === 0 ? (
            <p>No teams available. Create teams first.</p>
          ) : (
            <div>
              {teams.map((team) => (
                <div key={team.id} style={{ marginBottom: '10px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={selectedTeams.includes(team.id)}
                      onChange={() => handleToggleTeam(team.id)}
                      style={{ marginRight: '10px', width: '18px', height: '18px' }}
                    />
                    <div>
                      <strong>{team.name}</strong>
                      {team.description && (
                        <div style={{ fontSize: '14px', color: '#666' }}>{team.description}</div>
                      )}
                    </div>
                  </label>
                </div>
              ))}
            </div>
          )}
        </div>
        <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
          <button
            className="btn btn-primary"
            onClick={handleSave}
            disabled={saving}
          >
            {saving ? 'Saving...' : 'Save Assignments'}
          </button>
          <button className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmployeeAssignModal;

