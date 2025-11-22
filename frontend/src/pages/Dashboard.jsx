import { useState, useEffect } from 'react';
import api from '../services/api';

const Dashboard = ({ user }) => {
  const [stats, setStats] = useState({
    employees: 0,
    teams: 0,
    logs: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [employeesRes, teamsRes, logsRes] = await Promise.all([
        api.get('/employees'),
        api.get('/teams'),
        api.get('/logs')
      ]);

      setStats({
        employees: employeesRes.data.length,
        teams: teamsRes.data.length,
        logs: logsRes.data.length
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="container">Loading...</div>;
  }

  return (
    <div className="container">
      <h1>Dashboard</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginTop: '20px' }}>
        <div className="card">
          <h3>Employees</h3>
          <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#007bff' }}>{stats.employees}</p>
        </div>
        <div className="card">
          <h3>Teams</h3>
          <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#28a745' }}>{stats.teams}</p>
        </div>
        <div className="card">
          <h3>Log Entries</h3>
          <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#6c757d' }}>{stats.logs}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

