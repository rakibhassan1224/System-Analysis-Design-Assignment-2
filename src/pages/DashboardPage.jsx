import { useEffect, useState } from 'react';
import { getReport } from '../services/api';

function DashboardPage() {
  const [report, setReport] = useState({ patients: 0, doctors: 0, appointments: 0, departments: 0 });

  useEffect(() => {
    async function loadReport() {
      const result = await getReport();
      if (result.success) {
        setReport(result.data);
      }
    }

    loadReport();
  }, []);

  const stats = [
    { label: 'Total Patients', value: report.patients, icon: '👥', color: '#3b82f6', bg: '#dbeafe' },
    { label: 'Total Doctors', value: report.doctors, icon: '👨‍⚕️', color: '#10b981', bg: '#d1fae5' },
    { label: 'Appointments', value: report.appointments, icon: '📅', color: '#f59e0b', bg: '#fef3c7' },
    { label: 'Departments', value: report.departments, icon: '🏥', color: '#8b5cf6', bg: '#ede9fe' },
  ];

  return (
    <div>
      <div className="dashboard-header">
        <div>
          <h1>Welcome to CityCare Hospital</h1>
          <p className="subtitle">Hospital Management System Dashboard</p>
        </div>
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card" style={{ borderLeftColor: stat.color }}>
            <div className="stat-icon" style={{ backgroundColor: stat.bg }}>
              {stat.icon}
            </div>
            <div className="stat-content">
              <p className="stat-label">{stat.label}</p>
              <p className="stat-value">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-grid">
        <div className="info-card">
          <h3>📊 System Status</h3>
          <div className="status-item">
            <span>Patient Database</span>
            <span className="status-badge active">Active</span>
          </div>
          <div className="status-item">
            <span>Doctor Network</span>
            <span className="status-badge active">Active</span>
          </div>
          <div className="status-item">
            <span>Appointments System</span>
            <span className="status-badge active">Active</span>
          </div>
        </div>

        <div className="info-card">
          <h3>📈 Quick Stats</h3>
          <div className="quick-stat">
            <div>
              <p>Avg Patients/Doctor</p>
              <p className="stat-number">{report.doctors > 0 ? (report.patients / report.doctors).toFixed(1) : 0}</p>
            </div>
            <div>
              <p>Utilization Rate</p>
              <p className="stat-number">{Math.round((report.appointments / (report.doctors * 5)) * 100)}%</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
