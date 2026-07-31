import { useEffect, useState } from 'react';
import { getReport, getPatients, getDoctors, getAppointments } from '../services/api';

function ReportsPage() {
  const [report, setReport] = useState({ patients: 0, doctors: 0, appointments: 0, departments: 0 });
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    async function loadData() {
      const reportResult = await getReport();
      if (reportResult.success) {
        setReport(reportResult.data);
      }

      const patientsResult = await getPatients();
      if (patientsResult.success) {
        setPatients(patientsResult.data);
      }

      const doctorsResult = await getDoctors();
      if (doctorsResult.success) {
        setDoctors(doctorsResult.data);
      }

      const appointmentsResult = await getAppointments();
      if (appointmentsResult.success) {
        setAppointments(appointmentsResult.data);
      }
    }

    loadData();
  }, []);

  const handlePrint = () => {
    window.print();
  };

  const completedAppointments = appointments.filter((a) => a.status === 'Completed').length;
  const scheduledAppointments = appointments.filter((a) => a.status === 'Scheduled').length;
  const cancelledAppointments = appointments.filter((a) => a.status === 'Cancelled').length;

  const departmentStats = {};
  doctors.forEach((doctor) => {
    departmentStats[doctor.department] = (departmentStats[doctor.department] || 0) + 1;
  });

  return (
    <div>
      <div className="page-header">
        <h2>Hospital Reports</h2>
        <button className="btn btn-primary" onClick={handlePrint}>🖨️ Print Report</button>
      </div>

      <div id="report-content" className="report-container">
        {/* Report Header */}
        <div className="report-header">
          <div className="report-logo">🏥</div>
          <div className="report-title-section">
            <h1>CityCare Hospital</h1>
            <p>Hospital Management System - Comprehensive Report</p>
            <p className="report-date">Report Generated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
          </div>
        </div>

        <hr className="report-divider" />

        {/* Executive Summary */}
        <section className="report-section">
          <h2 className="section-title">📊 Executive Summary</h2>
          <div className="summary-grid">
            <div className="summary-item">
              <span className="label">Total Patients</span>
              <span className="value">{report.patients}</span>
            </div>
            <div className="summary-item">
              <span className="label">Total Doctors</span>
              <span className="value">{report.doctors}</span>
            </div>
            <div className="summary-item">
              <span className="label">Total Departments</span>
              <span className="value">{report.departments}</span>
            </div>
            <div className="summary-item">
              <span className="label">Total Appointments</span>
              <span className="value">{report.appointments}</span>
            </div>
          </div>
        </section>

        {/* Appointment Statistics */}
        <section className="report-section">
          <h2 className="section-title">📅 Appointment Statistics</h2>
          <div className="stats-table">
            <div className="stat-row">
              <span className="stat-label">Scheduled Appointments:</span>
              <span className="stat-value">{scheduledAppointments}</span>
            </div>
            <div className="stat-row">
              <span className="stat-label">Completed Appointments:</span>
              <span className="stat-value" style={{ color: '#10b981' }}>{completedAppointments}</span>
            </div>
            <div className="stat-row">
              <span className="stat-label">Cancelled Appointments:</span>
              <span className="stat-value" style={{ color: '#ef4444' }}>{cancelledAppointments}</span>
            </div>
          </div>
        </section>

        {/* Department Breakdown */}
        <section className="report-section">
          <h2 className="section-title">🏢 Department Breakdown</h2>
          <table className="report-table">
            <thead>
              <tr>
                <th>Department</th>
                <th>Number of Doctors</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(departmentStats).map(([dept, count]) => (
                <tr key={dept}>
                  <td>{dept}</td>
                  <td style={{ textAlign: 'center' }}>{count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* Patient Demographics */}
        <section className="report-section">
          <h2 className="section-title">👥 Patient Demographics</h2>
          <table className="report-table">
            <thead>
              <tr>
                <th>Patient ID</th>
                <th>Name</th>
                <th>Age</th>
                <th>Gender</th>
                <th>Contact</th>
              </tr>
            </thead>
            <tbody>
              {patients.map((patient) => (
                <tr key={patient.id}>
                  <td>{patient.patient_id}</td>
                  <td>{patient.name}</td>
                  <td>{patient.age}</td>
                  <td>{patient.gender}</td>
                  <td>{patient.phone}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* Doctor Information */}
        <section className="report-section">
          <h2 className="section-title">👨‍⚕️ Doctor Information</h2>
          <table className="report-table">
            <thead>
              <tr>
                <th>Doctor ID</th>
                <th>Name</th>
                <th>Department</th>
                <th>Email</th>
                <th>Phone</th>
              </tr>
            </thead>
            <tbody>
              {doctors.map((doctor) => (
                <tr key={doctor.id}>
                  <td>{doctor.doctor_id}</td>
                  <td>{doctor.name}</td>
                  <td>{doctor.department}</td>
                  <td>{doctor.email}</td>
                  <td>{doctor.phone}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* Footer */}
        <div className="report-footer">
          <p>This is an official report from CityCare Hospital Management System.</p>
          <p className="footer-date">Generated on {new Date().toLocaleDateString()}</p>
        </div>
      </div>
    </div>
  );
}

export default ReportsPage;
