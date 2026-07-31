import { useEffect, useState } from 'react';
import { addAppointment, deleteAppointment, getAppointments, updateAppointment } from '../services/api';

function AppointmentsPage() {
  const [appointments, setAppointments] = useState([]);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ appointment_id: '', patient_name: '', doctor_name: '', appointment_date: '', appointment_time: '', status: 'Scheduled' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadAppointments();
  }, []);

  async function loadAppointments() {
    const result = await getAppointments();
    if (result.success) setAppointments(result.data);
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await updateAppointment({ ...form, id: editingId });
    } else {
      await addAppointment(form);
    }
    setForm({ appointment_id: '', patient_name: '', doctor_name: '', appointment_date: '', appointment_time: '', status: 'Scheduled' });
    setEditingId(null);
    loadAppointments();
  };

  const handleEdit = (appointment) => {
    setEditingId(appointment.id);
    setForm({ appointment_id: appointment.appointment_id, patient_name: appointment.patient_name, doctor_name: appointment.doctor_name, appointment_date: appointment.appointment_date, appointment_time: appointment.appointment_time, status: appointment.status });
  };

  const handleDelete = async (id) => {
    await deleteAppointment(id);
    loadAppointments();
  };

  const filtered = appointments.filter((appointment) => appointment.patient_name.toLowerCase().includes(search.toLowerCase()) || appointment.doctor_name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <div className="page-header">
        <h2>Appointments</h2>
      </div>
      <div className="form-card">
        <h3>{editingId ? 'Edit Appointment' : 'Add Appointment'}</h3>
        <form onSubmit={handleSubmit} className="grid">
          <div className="grid grid-4">
            <div className="form-group"><label>Appointment ID</label><input value={form.appointment_id} onChange={(e) => setForm({ ...form, appointment_id: e.target.value })} required /></div>
            <div className="form-group"><label>Patient</label><input value={form.patient_name} onChange={(e) => setForm({ ...form, patient_name: e.target.value })} required /></div>
            <div className="form-group"><label>Doctor</label><input value={form.doctor_name} onChange={(e) => setForm({ ...form, doctor_name: e.target.value })} required /></div>
            <div className="form-group"><label>Status</label><select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}><option>Scheduled</option><option>Completed</option><option>Cancelled</option></select></div>
          </div>
          <div className="grid grid-4">
            <div className="form-group"><label>Date</label><input type="date" value={form.appointment_date} onChange={(e) => setForm({ ...form, appointment_date: e.target.value })} required /></div>
            <div className="form-group"><label>Time</label><input type="time" value={form.appointment_time} onChange={(e) => setForm({ ...form, appointment_time: e.target.value })} required /></div>
          </div>
          <div className="toolbar">
            <button className="btn btn-primary" type="submit">{editingId ? 'Update' : 'Add Appointment'}</button>
            {editingId && <button className="btn btn-secondary" type="button" onClick={() => { setEditingId(null); setForm({ appointment_id: '', patient_name: '', doctor_name: '', appointment_date: '', appointment_time: '', status: 'Scheduled' }); }}>Cancel</button>}
          </div>
        </form>
      </div>

      <div className="table-card">
        <div className="toolbar">
          <input placeholder="Search by patient or doctor" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <table>
          <thead>
            <tr><th>ID</th><th>Patient</th><th>Doctor</th><th>Date</th><th>Time</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {filtered.map((appointment) => (
              <tr key={appointment.id}>
                <td>{appointment.appointment_id}</td>
                <td>{appointment.patient_name}</td>
                <td>{appointment.doctor_name}</td>
                <td>{appointment.appointment_date}</td>
                <td>{appointment.appointment_time}</td>
                <td>{appointment.status}</td>
                <td className="actions">
                  <button className="btn btn-secondary" onClick={() => handleEdit(appointment)}>Edit</button>
                  <button className="btn btn-danger" onClick={() => handleDelete(appointment.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AppointmentsPage;
