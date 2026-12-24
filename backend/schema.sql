-- Private Space MySQL 8 Schema
-- Run once as a MySQL admin user to provision the dedicated database and user.
-- Replace 'CHANGE_ME_STRONG_DB_PASSWORD' before running.

CREATE DATABASE IF NOT EXISTS private_space
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

-- Recommended dedicated least-privilege application account:
-- CREATE USER IF NOT EXISTS 'private_space_user'@'localhost' IDENTIFIED BY 'CHANGE_ME_STRONG_DB_PASSWORD';
-- GRANT SELECT, INSERT, UPDATE, DELETE, CREATE, ALTER, INDEX ON private_space.* TO 'private_space_user'@'localhost';
-- FLUSH PRIVILEGES;

USE private_space;

CREATE TABLE IF NOT EXISTS admin_users (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(64) NOT NULL UNIQUE,
  password_hash VARCHAR(100) NOT NULL,
  password_changed_at DATETIME(6) NOT NULL,
  created_at DATETIME(6) NOT NULL,
  updated_at DATETIME(6) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS journal_entries (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  admin_user_id BIGINT NOT NULL,
  title VARCHAR(180) NOT NULL,
  content LONGTEXT NOT NULL,
  entry_date DATE NOT NULL,
  mood VARCHAR(32),
  is_draft BOOLEAN NOT NULL DEFAULT FALSE,
  created_at DATETIME(6) NOT NULL,
  updated_at DATETIME(6) NOT NULL,
  INDEX idx_journal_user_date (admin_user_id, entry_date DESC),
  CONSTRAINT fk_journal_user FOREIGN KEY (admin_user_id)
    REFERENCES admin_users (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS personal_notes (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  admin_user_id BIGINT NOT NULL,
  title VARCHAR(180) NOT NULL,
  content LONGTEXT NOT NULL,
  category VARCHAR(64) NOT NULL,
  tags VARCHAR(300),
  pinned BOOLEAN NOT NULL DEFAULT FALSE,
  created_at DATETIME(6) NOT NULL,
  updated_at DATETIME(6) NOT NULL,
  INDEX idx_notes_user_pinned (admin_user_id, pinned DESC, updated_at DESC),
  CONSTRAINT fk_notes_user FOREIGN KEY (admin_user_id)
    REFERENCES admin_users (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS goals (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  admin_user_id BIGINT NOT NULL,
  title VARCHAR(180) NOT NULL,
  description TEXT,
  horizon VARCHAR(16) NOT NULL DEFAULT 'SHORT',
  status VARCHAR(16) NOT NULL DEFAULT 'PENDING',
  progress INT NOT NULL DEFAULT 0,
  target_date DATE,
  created_at DATETIME(6) NOT NULL,
  updated_at DATETIME(6) NOT NULL,
  INDEX idx_goals_user_status (admin_user_id, status, target_date),
  CONSTRAINT fk_goals_user FOREIGN KEY (admin_user_id)
    REFERENCES admin_users (id) ON DELETE CASCADE,
  CONSTRAINT chk_goals_progress CHECK (progress >= 0 AND progress <= 100)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS memories (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  admin_user_id BIGINT NOT NULL,
  title VARCHAR(180) NOT NULL,
  description LONGTEXT NOT NULL,
  memory_date DATE NOT NULL,
  image_filename VARCHAR(120),
  image_content_type VARCHAR(64),
  created_at DATETIME(6) NOT NULL,
  updated_at DATETIME(6) NOT NULL,
  INDEX idx_memories_user_date (admin_user_id, memory_date DESC),
  CONSTRAINT fk_memories_user FOREIGN KEY (admin_user_id)
    REFERENCES admin_users (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS thought_entries (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  admin_user_id BIGINT NOT NULL,
  title VARCHAR(180) NOT NULL,
  content LONGTEXT NOT NULL,
  is_draft BOOLEAN NOT NULL DEFAULT TRUE,
  created_at DATETIME(6) NOT NULL,
  updated_at DATETIME(6) NOT NULL,
  INDEX idx_thoughts_user_updated (admin_user_id, updated_at DESC),
  CONSTRAINT fk_thoughts_user FOREIGN KEY (admin_user_id)
    REFERENCES admin_users (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
