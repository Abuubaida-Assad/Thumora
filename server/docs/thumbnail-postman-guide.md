# Thumbnail API — Postman Testing Guide

**Base URL:** `http://localhost:5000/api/v1`
**Auth:** All routes require a Bearer token from `/auth/login` or `/auth/register`.

---

## 1. Create Thumbnail

| Field | Value |
|---|---|
| **Method** | `POST` |
| **URL** | `/thumbnails` |

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "title": "GTA 6 Epic Thumbnail",
  "prompt": "A hyper-realistic gaming thumbnail showing an epic battle scene from GTA 6 with explosions and neon lights",
  "style": "Gaming",
  "aspectRatio": "16:9",
  "description": "Epic GTA 6 gaming thumbnail for YouTube",
  "category": "Gaming"
}
```

**Expected Response (201):**
```json
{
  "success": true,
  "message": "Thumbnail generation request created",
  "data": {
    "thumbnail": {
      "id": "...",
      "title": "GTA 6 Epic Thumbnail",
      "prompt": "A hyper-realistic gaming thumbnail...",
      "description": "Epic GTA 6 gaming thumbnail for YouTube",
      "style": "Gaming",
      "category": "Gaming",
      "aspectRatio": "16:9",
      "referenceImages": [],
      "generatedImages": [],
      "status": "pending",
      "creditsUsed": 1,
      "generationTime": 0,
      "favorite": false,
      "visibility": "private",
      "tags": [],
      "gradient": "",
      "createdAt": "...",
      "updatedAt": "..."
    }
  }
}
```

**MongoDB Result:**
```json
{
  "title": "GTA 6 Epic Thumbnail",
  "prompt": "A hyper-realistic gaming thumbnail...",
  "description": "Epic GTA 6 gaming thumbnail for YouTube",
  "style": "Gaming",
  "category": "Gaming",
  "aspectRatio": "16:9",
  "referenceImages": [],
  "generatedImages": [],
  "status": "pending",
  "favorite": false,
  "visibility": "private",
  "creditsUsed": 1,
  "generationTime": 0,
  "owner": "USER_OBJECT_ID",
  "createdAt": "...",
  "updatedAt": "..."
}
```

---

## 2. Get All Thumbnails (with pagination & filters)

| Field | Value |
|---|---|
| **Method** | `GET` |
| **URL** | `/thumbnails` |

**Query Parameters (all optional):**
- `page` — default 1
- `limit` — default 12, max 50
- `search` — keyword search across title, prompt, tags
- `style` — Gaming, Tech, Business, Education, Minimal, Travel, Finance, Cartoon, Podcast, Food, Fitness, Lifestyle
- `category` — filter by category
- `status` — pending, processing, completed, failed
- `visibility` — private, public
- `favorite` — true/false
- `sortBy` — createdAt, updatedAt, title, etc.
- `sortOrder` — asc, desc
- `startDate` — ISO date string
- `endDate` — ISO date string

**Example URL:** `/thumbnails?page=1&limit=5&style=Gaming&sortBy=createdAt&sortOrder=desc`

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Success",
  "data": {
    "data": [...],
    "pagination": {
      "page": 1,
      "limit": 5,
      "total": 25,
      "pages": 5,
      "hasNext": true,
      "hasPrev": false
    }
  }
}
```

---

## 3. Get Thumbnail By ID

| Field | Value |
|---|---|
| **Method** | `GET` |
| **URL** | `/thumbnails/:id` |

**Expected Response (200):**
```json
{
  "success": true,
  "data": {
    "thumbnail": { ... }
  }
}
```

**Error (404):** If not found or not owner
```json
{
  "success": false,
  "message": "Thumbnail not found"
}
```

---

## 4. Update Thumbnail

| Field | Value |
|---|---|
| **Method** | `PATCH` |
| **URL** | `/thumbnails/:id` |

**Body (JSON):** All fields optional — only send what you want to change.
```json
{
  "title": "Updated Gaming Thumbnail",
  "prompt": "Updated prompt text here",
  "description": "Updated description",
  "visibility": "public",
  "tags": ["gaming", "gta6", "epic"]
}
```

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Thumbnail updated successfully",
  "data": {
    "thumbnail": { ... }
  }
}
```

---

## 5. Toggle Favorite

| Field | Value |
|---|---|
| **Method** | `PATCH` |
| **URL** | `/thumbnails/:id/favorite` |

No body required.

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Thumbnail favorited successfully",
  "data": {
    "thumbnail": {
      "favorite": true,
      ...
    }
  }
}
```

---

## 6. Update Status

| Field | Value |
|---|---|
| **Method** | `PATCH` |
| **URL** | `/thumbnails/:id/status` |

**Body (JSON):**
```json
{
  "status": "completed"
}
```

Valid values: `pending`, `processing`, `completed`, `failed`

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Status updated successfully",
  "data": {
    "thumbnail": { ... }
  }
}
```

---

## 7. Delete Thumbnail

| Field | Value |
|---|---|
| **Method** | `DELETE` |
| **URL** | `/thumbnails/:id` |

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Thumbnail deleted successfully"
}
```

---

## 8. Get Favorites

| Field | Value |
|---|---|
| **Method** | `GET` |
| **URL** | `/thumbnails/favorites` |

**Expected Response (200):**
```json
{
  "success": true,
  "data": {
    "thumbnails": [
      { "id": "...", "favorite": true, ... },
      ...
    ]
  }
}
```

---

## 9. Get History

| Field | Value |
|---|---|
| **Method** | `GET` |
| **URL** | `/thumbnails/history` |

Returns all thumbnails (including failed), newest first with pagination.

**Expected Response (200):**
```json
{
  "success": true,
  "data": {
    "data": [...],
    "pagination": { ... }
  }
}
```

---

## 10. Get Stats

| Field | Value |
|---|---|
| **Method** | `GET` |
| **URL** | `/thumbnails/stats` |

**Expected Response (200):**
```json
{
  "success": true,
  "data": {
    "stats": {
      "total": 42,
      "favorites": 7,
      "completed": 30,
      "processing": 5,
      "pending": 4,
      "failed": 3,
      "creditsUsed": 42
    }
  }
}
```

---

## Quick Test Flow

1. `POST /auth/register` → get `accessToken`
2. `POST /thumbnails` → create first thumbnail (returns `pending`)
3. `POST /thumbnails` → create another with different style
4. `GET /thumbnails` → see paginated list
5. `GET /thumbnails?style=Gaming` → filter by style
6. `GET /thumbnails?search=epic` → keyword search
7. `PATCH /thumbnails/:id/favorite` → toggle favorite
8. `GET /thumbnails/favorites` → see favorited
9. `PATCH /thumbnails/:id/status` → set to `completed`
10. `GET /thumbnails/stats` → see counts
11. `PATCH /thumbnails/:id` → update title/visibility
12. `DELETE /thumbnails/:id` → remove

**MongoDB Atlas:** After each test, verify the `thumbnails` collection in Atlas.
