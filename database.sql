-- Create Database
CREATE DATABASE IF NOT EXISTS student_manager;
USE student_manager;

-- Create students table
CREATE TABLE IF NOT EXISTS students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    usn VARCHAR(20) UNIQUE NOT NULL,
    branch VARCHAR(50) NOT NULL,
    marks INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample data (optional)
INSERT INTO students (name, usn, branch, marks) VALUES
('John Doe', 'USN001', 'CSE', 85),
('Jane Smith', 'USN002', 'ECE', 92),
('Mike Johnson', 'USN003', 'MECH', 78);
