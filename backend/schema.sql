CREATE DATABASE IF NOT EXISTS imae_academy
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE imae_academy;

CREATE TABLE IF NOT EXISTS enquiries (
    id INT AUTO_INCREMENT PRIMARY KEY,
    parent_name VARCHAR(120) NOT NULL,
    student_name VARCHAR(120) NOT NULL,
    email VARCHAR(160) NOT NULL,
    phone VARCHAR(25) NOT NULL,
    course VARCHAR(120) NOT NULL,
    message TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
