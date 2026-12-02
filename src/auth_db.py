import os
import re
import uuid
import hashlib
import sqlite3
from datetime import datetime
from typing import Optional, Dict, Any, Tuple
from loguru import logger

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DB_PATH = os.path.join(BASE_DIR, "data", "users.db")

def get_db_connection() -> sqlite3.Connection:
    os.makedirs(os.path.dirname(DB_PATH), exist_ok=True)
    conn = sqlite3.connect(DB_PATH, timeout=10.0)
    conn.row_factory = sqlite3.Row
    return conn

def init_auth_db():
    """Initialize the SQLite tables for users and sessions."""
    with get_db_connection() as conn:
        cursor = conn.cursor()
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS users (
                id TEXT PRIMARY KEY,
                name TEXT NOT NULL,
                email TEXT UNIQUE NOT NULL,
                password_hash TEXT NOT NULL,
                salt TEXT NOT NULL,
                created_at TEXT NOT NULL
            )
        """)
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS sessions (
                token TEXT PRIMARY KEY,
                user_id TEXT NOT NULL,
                created_at TEXT NOT NULL,
                FOREIGN KEY (user_id) REFERENCES users (id)
            )
        """)
        conn.commit()
    logger.info(f"SYS-Auth SQLite database initialized at {DB_PATH}")

def validate_password_strength(password: str) -> Tuple[bool, str]:
    """
    Validates password against standard requirements:
    - Between 8 and 12 characters in length
    - At least one uppercase letter (A-Z)
    - At least one lowercase letter (a-z)
    - At least one number (0-9)
    - At least one special character (!@#$%^&*...)
    """
    if not password:
        return False, "Password cannot be empty."
    if len(password) < 8 or len(password) > 12:
        return False, "Password must be strictly between 8 and 12 characters in length."
    if not re.search(r"[A-Z]", password):
        return False, "Password must contain at least one uppercase letter (A-Z)."
    if not re.search(r"[a-z]", password):
        return False, "Password must contain at least one lowercase letter (a-z)."
    if not re.search(r"[0-9]", password):
        return False, "Password must contain at least one numeric digit (0-9)."
    if not re.search(r'[!@#$%^&*(),.?":{}|<>\-_+=\[\]~`/\\]', password):
        return False, "Password must contain at least one special character (!@#$%^&*...)."
    return True, "Password meets all complexity requirements."

def _hash_password(password: str, salt: str) -> str:
    return hashlib.sha256((password + salt).encode("utf-8")).hexdigest()

def create_user(name: str, email: str, password: str) -> Tuple[Optional[Dict[str, Any]], Optional[str]]:
    """Registers a new user into SQLite database with salted SHA256 hash."""
    clean_email = email.strip().lower()
    clean_name = name.strip()

    if not clean_name:
        return None, "Full name is required."
    if not clean_email or "@" not in clean_email:
        return None, "A valid email address is required."

    is_valid, msg = validate_password_strength(password)
    if not is_valid:
        return None, msg

    salt = uuid.uuid4().hex
    pwd_hash = _hash_password(password, salt)
    user_id = f"usr_{uuid.uuid4().hex[:12]}"
    created_at = datetime.utcnow().isoformat() + "Z"

    try:
        with get_db_connection() as conn:
            cursor = conn.cursor()
            cursor.execute(
                "INSERT INTO users (id, name, email, password_hash, salt, created_at) VALUES (?, ?, ?, ?, ?, ?)",
                (user_id, clean_name, clean_email, pwd_hash, salt, created_at)
            )
            conn.commit()
            
        logger.info(f"Registered new user in SQLite: {clean_email} ({user_id})")
        return {
            "id": user_id,
            "name": clean_name,
            "email": clean_email,
            "created_at": created_at
        }, None
    except sqlite3.IntegrityError:
        return None, "An account with this email address already exists. Please sign in."
    except Exception as e:
        logger.error(f"Error registering user {clean_email}: {e}")
        return None, f"Database error: {str(e)}"

def authenticate_user(email: str, password: str) -> Tuple[Optional[Dict[str, Any]], str, Optional[str]]:
    """
    Authenticates user against SQLite DB.
    Returns: (user_dict, status_code, error_message)
    status_code can be: 'SUCCESS', 'USER_NOT_FOUND', 'INVALID_PASSWORD', 'ERROR'
    """
    clean_email = email.strip().lower()
    if not clean_email:
        return None, "USER_NOT_FOUND", "Email is required."

    try:
        with get_db_connection() as conn:
            cursor = conn.cursor()
            cursor.execute(
                "SELECT id, name, email, password_hash, salt, created_at FROM users WHERE email = ?",
                (clean_email,)
            )
            row = cursor.fetchone()

        if not row:
            return None, "USER_NOT_FOUND", "No account found with this email. Please sign up first, then sign in."

        user_data = dict(row)
        expected_hash = _hash_password(password, user_data["salt"])

        if expected_hash != user_data["password_hash"]:
            return None, "INVALID_PASSWORD", "Invalid password. Please check your credentials and try again."

        return {
            "id": user_data["id"],
            "name": user_data["name"],
            "email": user_data["email"],
            "created_at": user_data["created_at"]
        }, "SUCCESS", None
    except Exception as e:
        logger.error(f"Error authenticating user {clean_email}: {e}")
        return None, "ERROR", f"Internal authentication error: {str(e)}"

def create_session(user_id: str) -> str:
    """Creates and persists an active session token in SQLite."""
    token = f"eq_sess_{uuid.uuid4().hex}"
    created_at = datetime.utcnow().isoformat() + "Z"
    with get_db_connection() as conn:
        cursor = conn.cursor()
        cursor.execute("INSERT INTO sessions (token, user_id, created_at) VALUES (?, ?, ?)", (token, user_id, created_at))
        conn.commit()
    return token

def validate_session(token: str) -> Optional[Dict[str, Any]]:
    """Validates session token and returns the corresponding user."""
    if not token:
        return None
    try:
        with get_db_connection() as conn:
            cursor = conn.cursor()
            cursor.execute("""
                SELECT u.id, u.name, u.email, u.created_at
                FROM sessions s
                JOIN users u ON s.user_id = u.id
                WHERE s.token = ?
            """, (token,))
            row = cursor.fetchone()
            if row:
                return dict(row)
    except Exception as e:
        logger.error(f"Session validation error: {e}")
    return None

def delete_session(token: str):
    """Logs out by deleting active session token."""
    if not token:
        return
    try:
        with get_db_connection() as conn:
            cursor = conn.cursor()
            cursor.execute("DELETE FROM sessions WHERE token = ?", (token,))
            conn.commit()
    except Exception as e:
        logger.error(f"Session deletion error: {e}")

# Initialize on module import
init_auth_db()
