-- Create Database
CREATE DATABASE IF NOT EXISTS digital_dictionary;
USE digital_dictionary;

-- =========================
-- USERS TABLE
-- =========================
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('ADMIN', 'VERIFIER') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =========================
-- LANGUAGES TABLE
-- =========================
CREATE TABLE IF NOT EXISTS languages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =========================
-- RESOURCE PERSONS TABLE
-- =========================
CREATE TABLE IF NOT EXISTS resource_persons (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    tribe VARCHAR(100),
    village VARCHAR(100),
    contact VARCHAR(20),
    consent BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =========================
-- ENTRIES TABLE
-- =========================
CREATE TABLE IF NOT EXISTS entries (
    id INT AUTO_INCREMENT PRIMARY KEY,
    word VARCHAR(100) NOT NULL,
    transliteration VARCHAR(100),
    meaning TEXT NOT NULL,

    language_id INT NOT NULL,
    resource_person_id INT NOT NULL,

    image_path VARCHAR(255),
    audio_path VARCHAR(255),

    status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    verified_at TIMESTAMP NULL,

    -- Foreign Keys
    FOREIGN KEY (language_id) REFERENCES languages(id) ON DELETE CASCADE,
    FOREIGN KEY (resource_person_id) REFERENCES resource_persons(id) ON DELETE CASCADE
);

-- =========================
-- INDEXES (FOR PERFORMANCE)
-- =========================
CREATE INDEX idx_entries_language ON entries(language_id);
CREATE INDEX idx_entries_status ON entries(status);
CREATE INDEX idx_entries_word ON entries(word);

-- =========================
-- OPTIONAL: SAMPLE DATA
-- =========================

-- Admin user (password should be hashed in real app)
INSERT INTO users (username, password, role)
VALUES ('admin', 'admin123', 'ADMIN');

-- Sample language
INSERT INTO languages (name) VALUES ('Kokborok');

-- Sample resource person
INSERT INTO resource_persons (name, tribe, village, contact)
VALUES ('John Doe', 'Tripuri', 'Agartala', '1234567890');

-- Sample entry
INSERT INTO entries (
    word, transliteration, meaning, language_id, resource_person_id
)
VALUES (
    'Chai', 'chai', 'Tea', 1, 1
);