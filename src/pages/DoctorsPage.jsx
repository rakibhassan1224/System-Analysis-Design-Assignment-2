import { useEffect, useState } from 'react';
import { addDoctor, deleteDoctor, getDoctors, updateDoctor } from '../services/api';

function DoctorsPage() {
  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ doctor_id: '', name: '', department: '', phone: '', email: '' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadDoctors();
  }, []);

  async function loadDoctors() {
    const result = await getDoctors();
    if (result.success) setDoctors(result.data);
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await updateDoctor({ ...form, id: editingId });
    } else {
      await addDoctor(form);
    }
    setForm({ doctor_id: '', name: '', department: '', phone: '', email: '' });
    setEditingId(null);
    loadDoctors();
  };

  const handleEdit = (doctor) => {
    setEditingId(doctor.id);
    setForm({ doctor_id: doctor.doctor_id, name: doctor.name, department: doctor.department, phone: doctor.phone, email: doctor.email });
  };

  const handleDelete = async (id) => {
    await deleteDoctor(id);
    loadDoctors();
  };

  const filtered = doctors.filter((doctor) => doctor.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <div className="page-header">
        <h2>Doctors</h2>
      </div>
      <div className="form-card">
        <h3>{editingId ? 'Edit Doctor' : 'Add Doctor'}</h3>
        <form onSubmit={handleSubmit} className="grid">
          <div className="grid grid-4">
            <div className="form-group"><label>Doctor ID</label><input value={form.doctor_id} onChange={(e) => setForm({ ...form, doctor_id: e.target.value })} required /></div>
            <div className="form-group"><label>Name</label><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></div>
            <div className="form-group"><label>Department</label><input value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} required /></div>
            <div className="form-group"><label>Phone</label><input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required /></div>
          </div>
          <div className="form-group"><label>Email</label><input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></div>
          <div className="toolbar">
            <button className="btn btn-primary" type="submit">{editingId ? 'Update' : 'Add Doctor'}</button>
            {editingId && <button className="btn btn-secondary" type="button" onClick={() => { setEditingId(null); setForm({ doctor_id: '', name: '', department: '', phone: '', email: '' }); }}>Cancel</button>}
          </div>
        </form>
      </div>

      <div className="table-card">
        <div className="toolbar">
          <input placeholder="Search by name" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <table>
          <thead>
            <tr><th>ID</th><th>Name</th><th>Department</th><th>Phone</th><th>Email</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {filtered.map((doctor) => (
              <tr key={doctor.id}>
                <td>{doctor.doctor_id}</td>
                <td>{doctor.name}</td>
                <td>{doctor.department}</td>
                <td>{doctor.phone}</td>
                <td>{doctor.email}</td>
                <td className="actions">
                  <button className="btn btn-secondary" onClick={() => handleEdit(doctor)}>Edit</button>
                  <button className="btn btn-danger" onClick={() => handleDelete(doctor.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DoctorsPage;
