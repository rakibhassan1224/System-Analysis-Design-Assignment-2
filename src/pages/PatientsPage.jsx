import { useEffect, useState } from 'react';
import { addPatient, deletePatient, getPatients, updatePatient } from '../services/api';

function PatientsPage() {
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ patient_id: '', name: '', age: '', gender: 'Male', phone: '', address: '' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadPatients();
  }, []);

  async function loadPatients() {
    const result = await getPatients();
    if (result.success) setPatients(result.data);
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await updatePatient({ ...form, id: editingId });
    } else {
      await addPatient(form);
    }
    setForm({ patient_id: '', name: '', age: '', gender: 'Male', phone: '', address: '' });
    setEditingId(null);
    loadPatients();
  };

  const handleEdit = (patient) => {
    setEditingId(patient.id);
    setForm({ patient_id: patient.patient_id, name: patient.name, age: patient.age, gender: patient.gender, phone: patient.phone, address: patient.address });
  };

  const handleDelete = async (id) => {
    await deletePatient(id);
    loadPatients();
  };

  const filtered = patients.filter((patient) => patient.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <div className="page-header">
        <h2>Patients</h2>
      </div>
      <div className="form-card">
        <h3>{editingId ? 'Edit Patient' : 'Add Patient'}</h3>
        <form onSubmit={handleSubmit} className="grid">
          <div className="grid grid-4">
            <div className="form-group"><label>Patient ID</label><input value={form.patient_id} onChange={(e) => setForm({ ...form, patient_id: e.target.value })} required /></div>
            <div className="form-group"><label>Name</label><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></div>
            <div className="form-group"><label>Age</label><input value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} required /></div>
            <div className="form-group"><label>Gender</label><select value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })}><option>Male</option><option>Female</option></select></div>
          </div>
          <div className="grid grid-4">
            <div className="form-group"><label>Phone</label><input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required /></div>
            <div className="form-group"><label>Address</label><input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} required /></div>
          </div>
          <div className="toolbar">
            <button className="btn btn-primary" type="submit">{editingId ? 'Update' : 'Add Patient'}</button>
            {editingId && <button className="btn btn-secondary" type="button" onClick={() => { setEditingId(null); setForm({ patient_id: '', name: '', age: '', gender: 'Male', phone: '', address: '' }); }}>Cancel</button>}
          </div>
        </form>
      </div>

      <div className="table-card">
        <div className="toolbar">
          <input placeholder="Search by name" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <table>
          <thead>
            <tr><th>ID</th><th>Name</th><th>Age</th><th>Gender</th><th>Phone</th><th>Address</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {filtered.map((patient) => (
              <tr key={patient.id}>
                <td>{patient.patient_id}</td>
                <td>{patient.name}</td>
                <td>{patient.age}</td>
                <td>{patient.gender}</td>
                <td>{patient.phone}</td>
                <td>{patient.address}</td>
                <td className="actions">
                  <button className="btn btn-secondary" onClick={() => handleEdit(patient)}>Edit</button>
                  <button className="btn btn-danger" onClick={() => handleDelete(patient.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default PatientsPage;
