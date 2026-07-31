const STORAGE_KEYS = {
  users: 'hms_users',
  patients: 'hms_patients',
  doctors: 'hms_doctors',
  appointments: 'hms_appointments',
};

function initializeStorage() {
  if (!localStorage.getItem(STORAGE_KEYS.users)) {
    localStorage.setItem(STORAGE_KEYS.users, JSON.stringify([{ id: 1, username: 'admin', password: 'admin123' }]));
  }

  if (!localStorage.getItem(STORAGE_KEYS.patients)) {
    localStorage.setItem(
      STORAGE_KEYS.patients,
      JSON.stringify([
        { id: 1, patient_id: 'P001', name: 'Aisha Rahman', age: 28, gender: 'Female', phone: '0171112233', address: 'Dhaka' },
        { id: 2, patient_id: 'P002', name: 'Rahim Uddin', age: 42, gender: 'Male', phone: '0172223344', address: 'Chittagong' },
        { id: 3, patient_id: 'P003', name: 'Fatima Islam', age: 35, gender: 'Female', phone: '0173334455', address: 'Sylhet' },
        { id: 4, patient_id: 'P004', name: 'Karim Hassan', age: 55, gender: 'Male', phone: '0174445566', address: 'Dhaka' },
        { id: 5, patient_id: 'P005', name: 'Nasrin Begum', age: 31, gender: 'Female', phone: '0175556677', address: 'Khulna' },
        { id: 6, patient_id: 'P006', name: 'Hasan Ahmed', age: 48, gender: 'Male', phone: '0176667788', address: 'Rajshahi' },
        { id: 7, patient_id: 'P007', name: 'Salma Khan', age: 26, gender: 'Female', phone: '0177778899', address: 'Dhaka' },
        { id: 8, patient_id: 'P008', name: 'Babul Roy', age: 61, gender: 'Male', phone: '0178889900', address: 'Barisal' },
        { id: 9, patient_id: 'P009', name: 'Rina Dutta', age: 38, gender: 'Female', phone: '0179990011', address: 'Rangpur' },
        { id: 10, patient_id: 'P010', name: 'Iqbal Khan', age: 52, gender: 'Male', phone: '0180001122', address: 'Dhaka' },
        { id: 11, patient_id: 'P011', name: 'Runa Saha', age: 29, gender: 'Female', phone: '0181112233', address: 'Chittagong' },
        { id: 12, patient_id: 'P012', name: 'Arif Hossain', age: 44, gender: 'Male', phone: '0182223344', address: 'Sylhet' },
        { id: 13, patient_id: 'P013', name: 'Priya Sharma', age: 33, gender: 'Female', phone: '0183334455', address: 'Dhaka' },
        { id: 14, patient_id: 'P014', name: 'Sunil Patra', age: 58, gender: 'Male', phone: '0184445566', address: 'Khulna' },
        { id: 15, patient_id: 'P015', name: 'Mona Chakraborty', age: 27, gender: 'Female', phone: '0185556677', address: 'Dhaka' },
      ])
    );
  }

  if (!localStorage.getItem(STORAGE_KEYS.doctors)) {
    localStorage.setItem(
      STORAGE_KEYS.doctors,
      JSON.stringify([
        { id: 1, doctor_id: 'D001', name: 'Dr. Farah Ahmed', department: 'Cardiology', phone: '0181112233', email: 'farah@citycare.com' },
        { id: 2, doctor_id: 'D002', name: 'Dr. Imran Hossain', department: 'Neurology', phone: '0182223344', email: 'imran@citycare.com' },
        { id: 3, doctor_id: 'D003', name: 'Dr. Sarah Khan', department: 'Orthopedics', phone: '0183334455', email: 'sarah@citycare.com' },
        { id: 4, doctor_id: 'D004', name: 'Dr. Rajesh Kumar', department: 'General Surgery', phone: '0184445566', email: 'rajesh@citycare.com' },
        { id: 5, doctor_id: 'D005', name: 'Dr. Aisha Ali', department: 'Pediatrics', phone: '0185556677', email: 'aisha@citycare.com' },
        { id: 6, doctor_id: 'D006', name: 'Dr. Mehrab Hassan', department: 'Cardiology', phone: '0186667788', email: 'mehrab@citycare.com' },
        { id: 7, doctor_id: 'D007', name: 'Dr. Nasrin Sultana', department: 'Neurology', phone: '0187778899', email: 'nasrin@citycare.com' },
        { id: 8, doctor_id: 'D008', name: 'Dr. Rohan Singh', department: 'Ophthalmology', phone: '0188889900', email: 'rohan@citycare.com' },
        { id: 9, doctor_id: 'D009', name: 'Dr. Lina Roy', department: 'Dermatology', phone: '0189990011', email: 'lina@citycare.com' },
        { id: 10, doctor_id: 'D010', name: 'Dr. Sameer Patel', department: 'ENT', phone: '0180001122', email: 'sameer@citycare.com' },
      ])
    );
  }

  if (!localStorage.getItem(STORAGE_KEYS.appointments)) {
    localStorage.setItem(
      STORAGE_KEYS.appointments,
      JSON.stringify([
        { id: 1, appointment_id: 'A001', patient_name: 'Aisha Rahman', doctor_name: 'Dr. Farah Ahmed', appointment_date: '2026-08-10', appointment_time: '10:00', status: 'Scheduled' },
        { id: 2, appointment_id: 'A002', patient_name: 'Rahim Uddin', doctor_name: 'Dr. Imran Hossain', appointment_date: '2026-08-11', appointment_time: '14:30', status: 'Completed' },
        { id: 3, appointment_id: 'A003', patient_name: 'Fatima Islam', doctor_name: 'Dr. Sarah Khan', appointment_date: '2026-08-12', appointment_time: '09:15', status: 'Scheduled' },
        { id: 4, appointment_id: 'A004', patient_name: 'Karim Hassan', doctor_name: 'Dr. Rajesh Kumar', appointment_date: '2026-08-13', appointment_time: '11:00', status: 'Scheduled' },
        { id: 5, appointment_id: 'A005', patient_name: 'Nasrin Begum', doctor_name: 'Dr. Aisha Ali', appointment_date: '2026-08-14', appointment_time: '15:30', status: 'Completed' },
        { id: 6, appointment_id: 'A006', patient_name: 'Hasan Ahmed', doctor_name: 'Dr. Mehrab Hassan', appointment_date: '2026-08-15', appointment_time: '10:45', status: 'Scheduled' },
        { id: 7, appointment_id: 'A007', patient_name: 'Salma Khan', doctor_name: 'Dr. Nasrin Sultana', appointment_date: '2026-08-16', appointment_time: '13:20', status: 'Cancelled' },
        { id: 8, appointment_id: 'A008', patient_name: 'Babul Roy', doctor_name: 'Dr. Rohan Singh', appointment_date: '2026-08-17', appointment_time: '16:00', status: 'Scheduled' },
        { id: 9, appointment_id: 'A009', patient_name: 'Rina Dutta', doctor_name: 'Dr. Lina Roy', appointment_date: '2026-08-18', appointment_time: '11:30', status: 'Completed' },
        { id: 10, appointment_id: 'A010', patient_name: 'Iqbal Khan', doctor_name: 'Dr. Sameer Patel', appointment_date: '2026-08-19', appointment_time: '09:00', status: 'Scheduled' },
      ])
    );
  }
}

function readItems(key) {
  initializeStorage();
  return JSON.parse(localStorage.getItem(key) || '[]');
}

function writeItems(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function getNextId(items) {
  return items.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0) + 1;
}

function createResponse(success, message, data = null) {
  return { success, message, data };
}

export async function loginUser(username, password) {
  const users = readItems(STORAGE_KEYS.users);
  const user = users.find((entry) => entry.username === username && entry.password === password);

  if (user) {
    return createResponse(true, 'Login successful', { username: user.username });
  }

  return createResponse(false, 'Invalid username or password');
}

export async function signupUser(payload) {
  const users = readItems(STORAGE_KEYS.users);
  
  // Check if username already exists
  if (users.find((u) => u.username === payload.username)) {
    return createResponse(false, 'Username already exists');
  }
  
  // Check if email already exists
  if (users.find((u) => u.email === payload.email)) {
    return createResponse(false, 'Email already registered');
  }

  const newUser = {
    id: getNextId(users),
    username: payload.username,
    email: payload.email,
    phone: payload.phone || '',
    password: payload.password,
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);
  writeItems(STORAGE_KEYS.users, users);
  return createResponse(true, 'Account created successfully');
}

export async function getPatients() {
  return createResponse(true, 'Patients loaded', readItems(STORAGE_KEYS.patients));
}

export async function addPatient(payload) {
  const patients = readItems(STORAGE_KEYS.patients);
  const newPatient = { id: getNextId(patients), ...payload, age: Number(payload.age) };
  patients.unshift(newPatient);
  writeItems(STORAGE_KEYS.patients, patients);
  return createResponse(true, 'Patient added successfully', newPatient);
}

export async function updatePatient(payload) {
  const patients = readItems(STORAGE_KEYS.patients);
  const index = patients.findIndex((patient) => patient.id === Number(payload.id));

  if (index === -1) {
    return createResponse(false, 'Patient not found');
  }

  patients[index] = { ...patients[index], ...payload, age: Number(payload.age) };
  writeItems(STORAGE_KEYS.patients, patients);
  return createResponse(true, 'Patient updated successfully', patients[index]);
}

export async function deletePatient(id) {
  const patients = readItems(STORAGE_KEYS.patients).filter((patient) => patient.id !== Number(id));
  writeItems(STORAGE_KEYS.patients, patients);
  return createResponse(true, 'Patient deleted successfully');
}

export async function getDoctors() {
  return createResponse(true, 'Doctors loaded', readItems(STORAGE_KEYS.doctors));
}

export async function addDoctor(payload) {
  const doctors = readItems(STORAGE_KEYS.doctors);
  const newDoctor = { id: getNextId(doctors), ...payload };
  doctors.unshift(newDoctor);
  writeItems(STORAGE_KEYS.doctors, doctors);
  return createResponse(true, 'Doctor added successfully', newDoctor);
}

export async function updateDoctor(payload) {
  const doctors = readItems(STORAGE_KEYS.doctors);
  const index = doctors.findIndex((doctor) => doctor.id === Number(payload.id));

  if (index === -1) {
    return createResponse(false, 'Doctor not found');
  }

  doctors[index] = { ...doctors[index], ...payload };
  writeItems(STORAGE_KEYS.doctors, doctors);
  return createResponse(true, 'Doctor updated successfully', doctors[index]);
}

export async function deleteDoctor(id) {
  const doctors = readItems(STORAGE_KEYS.doctors).filter((doctor) => doctor.id !== Number(id));
  writeItems(STORAGE_KEYS.doctors, doctors);
  return createResponse(true, 'Doctor deleted successfully');
}

export async function getAppointments() {
  return createResponse(true, 'Appointments loaded', readItems(STORAGE_KEYS.appointments));
}

export async function addAppointment(payload) {
  const appointments = readItems(STORAGE_KEYS.appointments);
  const newAppointment = { id: getNextId(appointments), ...payload };
  appointments.unshift(newAppointment);
  writeItems(STORAGE_KEYS.appointments, appointments);
  return createResponse(true, 'Appointment added successfully', newAppointment);
}

export async function updateAppointment(payload) {
  const appointments = readItems(STORAGE_KEYS.appointments);
  const index = appointments.findIndex((appointment) => appointment.id === Number(payload.id));

  if (index === -1) {
    return createResponse(false, 'Appointment not found');
  }

  appointments[index] = { ...appointments[index], ...payload };
  writeItems(STORAGE_KEYS.appointments, appointments);
  return createResponse(true, 'Appointment updated successfully', appointments[index]);
}

export async function deleteAppointment(id) {
  const appointments = readItems(STORAGE_KEYS.appointments).filter((appointment) => appointment.id !== Number(id));
  writeItems(STORAGE_KEYS.appointments, appointments);
  return createResponse(true, 'Appointment deleted successfully');
}

export async function getReport() {
  const patients = readItems(STORAGE_KEYS.patients);
  const doctors = readItems(STORAGE_KEYS.doctors);
  const appointments = readItems(STORAGE_KEYS.appointments);
  const departments = new Set(doctors.map((doctor) => doctor.department));

  return createResponse(true, 'Report loaded', {
    patients: patients.length,
    doctors: doctors.length,
    appointments: appointments.length,
    departments: departments.size,
  });
}
