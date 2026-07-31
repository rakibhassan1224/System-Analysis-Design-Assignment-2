CREATE DATABASE IF NOT EXISTS hospital_management;
USE hospital_management;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(100) NOT NULL
);

CREATE TABLE IF NOT EXISTS patients (
  id INT AUTO_INCREMENT PRIMARY KEY,
  patient_id VARCHAR(50) NOT NULL,
  name VARCHAR(150) NOT NULL,
  age INT NOT NULL,
  gender VARCHAR(20) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  address VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS doctors (
  id INT AUTO_INCREMENT PRIMARY KEY,
  doctor_id VARCHAR(50) NOT NULL,
  name VARCHAR(150) NOT NULL,
  department VARCHAR(100) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  email VARCHAR(150) NOT NULL
);

CREATE TABLE IF NOT EXISTS appointments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  appointment_id VARCHAR(50) NOT NULL,
  patient_name VARCHAR(150) NOT NULL,
  doctor_name VARCHAR(150) NOT NULL,
  appointment_date DATE NOT NULL,
  appointment_time TIME NOT NULL,
  status VARCHAR(50) NOT NULL
);

INSERT INTO users (username, password) VALUES ('admin', 'admin123');

INSERT INTO patients (patient_id, name, age, gender, phone, address) VALUES
('P001', 'Aisha Rahman', 28, 'Female', '0171112233', 'Dhaka'),
('P002', 'Rahim Uddin', 42, 'Male', '0172223344', 'Chittagong');

INSERT INTO doctors (doctor_id, name, department, phone, email) VALUES
('D001', 'Dr. Farah Ahmed', 'Cardiology', '0181112233', 'farah@citycare.com'),
('D002', 'Dr. Imran Hossain', 'Neurology', '0182223344', 'imran@citycare.com');

INSERT INTO appointments (appointment_id, patient_name, doctor_name, appointment_date, appointment_time, status) VALUES
('A001', 'Aisha Rahman', 'Dr. Farah Ahmed', '2026-08-10', '10:00:00', 'Scheduled'),
('A002', 'Rahim Uddin', 'Dr. Imran Hossain', '2026-08-11', '14:30:00', 'Completed');
