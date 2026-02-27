-- Create Database
CREATE DATABASE IF NOT EXISTS biznest_db;
USE biznest_db;

-- 1. Users Table
CREATE TABLE IF NOT EXISTS users (
    user_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    approved BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    business_id BIGINT -- Added business_id column
);

-- 2. Businesses Table
CREATE TABLE IF NOT EXISTS businesses (
    business_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    business_name VARCHAR(255) NOT NULL,
    business_type VARCHAR(255) NOT NULL,
    description VARCHAR(500),
    status VARCHAR(50) NOT NULL DEFAULT 'ACTIVE',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    owner_id BIGINT NOT NULL,
    FOREIGN KEY (owner_id) REFERENCES users(user_id)
);

-- 3. Employees Table
CREATE TABLE IF NOT EXISTS employees (
    employee_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    position VARCHAR(255) NOT NULL,
    salary DOUBLE NOT NULL,
    hire_date DATE,
    status VARCHAR(50) NOT NULL DEFAULT 'ACTIVE',
    user_id BIGINT NOT NULL,
    business_id BIGINT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(user_id),
    FOREIGN KEY (business_id) REFERENCES businesses(business_id)
);

-- 4. Finance Records Table
CREATE TABLE IF NOT EXISTS finance_records (
    record_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    type VARCHAR(50) NOT NULL, -- INCOME, EXPENSE
    amount DOUBLE NOT NULL,
    category VARCHAR(255) NOT NULL,
    description VARCHAR(255),
    transaction_date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    business_id BIGINT NOT NULL,
    related_user_id BIGINT, -- For linking salary to employee
    FOREIGN KEY (business_id) REFERENCES businesses(business_id),
    FOREIGN KEY (related_user_id) REFERENCES users(user_id)
);

-- 5. Manager Assignments Table
CREATE TABLE IF NOT EXISTS manager_assignments (
    assignment_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    assigned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    manager_id BIGINT NOT NULL,
    business_id BIGINT NOT NULL,
    FOREIGN KEY (manager_id) REFERENCES users(user_id),
    FOREIGN KEY (business_id) REFERENCES businesses(business_id)
);

-- Add Circular Foreign Key
-- ALTER TABLE users ADD CONSTRAINT fk_user_business FOREIGN KEY (business_id) REFERENCES businesses(business_id);
