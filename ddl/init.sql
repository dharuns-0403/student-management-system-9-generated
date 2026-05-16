-- PostgreSQL DDL for Student Management System 9
-- Generated: 2026-05-16 17:02:03
-- This file sets up the database schema

-- Create database (uncomment and run manually if database doesn't exist)
-- CREATE DATABASE student_management_system_9;

-- Create schema
CREATE SCHEMA IF NOT EXISTS public;

-- Set default schema
SET search_path TO public;

-- ============ AUTO-GENERATED TABLES ============

-- Create table for admins entity
CREATE TABLE admins (
    -- Unique identifier for each admin
    id SERIAL PRIMARY KEY,
    -- Email address of the admin
    email VARCHAR(255) NOT NULL UNIQUE,
    -- Password for the admin account (hashed for security)
    password VARCHAR(255) NOT NULL,
    -- Full name of the admin
    name VARCHAR(255) NOT NULL,
    -- Role of the admin (e.g. 'admin', 'superadmin')
    role VARCHAR(50) NOT NULL DEFAULT 'admin',
    -- Status of the admin account (active, inactive, archived)
    status VARCHAR(20) NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'archived')),
    -- Timestamp when the admin account was created
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    -- Timestamp when the admin account was last updated
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    -- JSON field for storing additional admin information
    info JSON,
    -- Index for frequently queried fields
    CREATE INDEX idx_admins_email ON admins (email);
    -- Index for frequently queried fields
    CREATE INDEX idx_admins_status ON admins (status);
);

-- Create table for courses entity
CREATE TABLE courses (
    -- Unique identifier for each course
    id SERIAL PRIMARY KEY,
    -- Name of the course
    name VARCHAR(255) NOT NULL,
    -- Description of the course
    description TEXT,
    -- Status of the course (active, inactive, archived)
    status VARCHAR(20) NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'archived')),
    -- Timestamp when the course was created
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    -- Timestamp when the course was last updated
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    -- Index for frequently queried fields
    CREATE INDEX idx_courses_name ON courses (name);
    -- Index for frequently queried fields
    CREATE INDEX idx_courses_status ON courses (status);
);

-- Create table for students entity
CREATE TABLE students (
    -- Unique identifier for each student
    id SERIAL PRIMARY KEY,
    -- Email address of the student
    email VARCHAR(255) NOT NULL UNIQUE,
    -- Password for the student account (hashed for security)
    password VARCHAR(255) NOT NULL,
    -- Full name of the student
    name VARCHAR(255) NOT NULL,
    -- Status of the student account (active, inactive, archived)
    status VARCHAR(20) NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'archived')),
    -- Timestamp when the student account was created
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    -- Timestamp when the student account was last updated
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    -- JSON field for storing additional student information
    info JSON,
    -- Index for frequently queried fields
    CREATE INDEX idx_students_email ON students (email);
    -- Index for frequently queried fields
    CREATE INDEX idx_students_status ON students (status);
);

-- Create table for enrollments entity
CREATE TABLE enrollments (
    -- Unique identifier for each enrollment
    id SERIAL PRIMARY KEY,
    -- Foreign key referencing the student who enrolled
    student_id INTEGER NOT NULL REFERENCES students (id),
    -- Foreign key referencing the course the student enrolled in
    course_id INTEGER NOT NULL REFERENCES courses (id),
    -- Timestamp when the student enrolled in the course
    enrolled_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    -- Index for frequently queried fields
    CREATE INDEX idx_enrollments_student_id ON enrollments (student_id);
    -- Index for frequently queried fields
    CREATE INDEX idx_enrollments_course_id ON enrollments (course_id);
);

-- Create table for grades entity
CREATE TABLE grades (
    -- Unique identifier for each grade
    id SERIAL PRIMARY KEY,
    -- Foreign key referencing the student who received the grade
    student_id INTEGER NOT NULL REFERENCES students (id),
    -- Foreign key referencing the course the grade is for
    course_id INTEGER NOT NULL REFERENCES courses (id),
    -- Grade value (e.g. 90, 85, etc.)
    value INTEGER NOT NULL,
    -- Timestamp when the grade was recorded
    recorded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    -- Index for frequently queried fields
    CREATE INDEX idx_grades_student_id ON grades (student_id);
    -- Index for frequently queried fields
    CREATE INDEX idx_grades_course_id ON grades (course_id);
);

-- ============ INDEXES ============
-- Add indexes for frequently queried columns

-- ============ CONSTRAINTS ============
-- Add foreign key constraints and unique constraints

-- ============ DATA ============
-- Add initial data if needed
