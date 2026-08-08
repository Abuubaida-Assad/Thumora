# Thumora API — Postman Testing Guide

**Base URL:** `http://localhost:5000/api/v1`

---

## 1. Register User

| Field | Value |
|---|---|
| **Method** | `POST` |
| **URL** | `/auth/register` |

**Headers:**
```
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Expected Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "...",
      "name": "John Doe",
      "email": "john@example.com",
      "avatar": "JD",
      "plan": "free",
      "credits": 20,
      "isVerified": false,
      "role": "user",
      "createdAt": "...",
      "updatedAt": "..."
    },
    "accessToken": "eyJhbG..."
  }
}
```

**MongoDB Result:** New document in `users` collection with hashed password.

---

## 2. Register — Duplicate Email

| Field | Value |
|---|---|
| **Method** | `POST` |
| **URL** | `/auth/register` |

**Body (JSON):**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Expected Response (409):**
```json
{
  "success": false,
  "message": "User already exists with this email"
}
```

---

## 3. Register — Validation Error

| Field | Value |
|---|---|
| **Method** | `POST` |
| **URL** | `/auth/register` |

**Body (JSON):**
```json
{
  "name": "",
  "email": "notanemail",
  "password": "123"
}
```

**Expected Response (400):**
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    "Name is required",
    "Please provide a valid email",
    "Password must be at least 8 characters"
  ]
}
```

---

## 4. Login

| Field | Value |
|---|---|
| **Method** | `POST` |
| **URL** | `/auth/login` |

**Body (JSON):**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Logged in successfully",
  "data": {
    "user": {
      "id": "...",
      "name": "John Doe",
      "email": "john@example.com",
      "avatar": "JD",
      "plan": "free",
      "credits": 20,
      "isVerified": false,
      "role": "user",
      "createdAt": "...",
      "updatedAt": "..."
    },
    "accessToken": "eyJhbG..."
  }
}
```

**Cookies:** A `refreshToken` cookie is set automatically (httpOnly).

**MongoDB Result:** User document updated with `refreshToken` field.

---

## 5. Login — Wrong Password

| Field | Value |
|---|---|
| **Method** | `POST` |
| **URL** | `/auth/login` |

**Body (JSON):**
```json
{
  "email": "john@example.com",
  "password": "wrongpassword"
}
```

**Expected Response (401):**
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

---

## 6. Get Current User (Protected)

| Field | Value |
|---|---|
| **Method** | `GET` |
| **URL** | `/auth/me` |

**Headers:**
```
Authorization: Bearer <accessToken from login/register>
```

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Success",
  "data": {
    "user": {
      "id": "...",
      "name": "John Doe",
      "email": "john@example.com",
      "avatar": "JD",
      "plan": "free",
      "credits": 20,
      "isVerified": false,
      "role": "user",
      "createdAt": "...",
      "updatedAt": "..."
    }
  }
}
```

---

## 7. Get Current User — No Token

| Field | Value |
|---|---|
| **Method** | `GET` |
| **URL** | `/auth/me` |

**Headers:** (none)

**Expected Response (401):**
```json
{
  "success": false,
  "message": "Not authenticated. Please log in."
}
```

---

## 8. Get Current User — Invalid Token

| Field | Value |
|---|---|
| **Method** | `GET` |
| **URL** | `/auth/me` |

**Headers:**
```
Authorization: Bearer invalidtoken123
```

**Expected Response (401):**
```json
{
  "success": false,
  "message": "Invalid token. Please log in again.",
  "errors": ["Invalid token. Please log in again."]
}
```

---

## 9. Logout (Protected)

| Field | Value |
|---|---|
| **Method** | `POST` |
| **URL** | `/auth/logout` |

**Headers:**
```
Authorization: Bearer <accessToken from login>
```

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

**MongoDB Result:** User's `refreshToken` field is unset.

---

## 10. Refresh Token

| Field | Value |
|---|---|
| **Method** | `POST` |
| **URL** | `/auth/refresh-token` |

**Cookies:** Include the `refreshToken` cookie from login.

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Token refreshed",
  "data": {
    "user": { ... },
    "accessToken": "eyJhbG..."
  }
}
```

---

## 11. Forgot Password (Placeholder)

| Field | Value |
|---|---|
| **Method** | `POST` |
| **URL** | `/auth/forgot-password` |

**Body (JSON):**
```json
{
  "email": "john@example.com"
}
```

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Password reset email would be sent. Feature coming soon."
}
```

---

## 12. Reset Password (Placeholder)

| Field | Value |
|---|---|
| **Method** | `POST` |
| **URL** | `/auth/reset-password/sometoken123` |

**Body (JSON):**
```json
{
  "password": "newpassword123"
}
```

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Password would be reset. Feature coming soon."
}
```

---

## Quick Test Flow

1. `POST /auth/register` → get `accessToken` (201)
2. `GET /auth/me` with token → see user (200)
3. `POST /auth/login` → get new token (200)
4. `POST /auth/logout` with token → success (200)
5. `GET /auth/me` with same token → 401 (token still valid, just logout cleared refresh)
