# Gemini AI — Postman Testing Guide

**Base URL:** `http://localhost:5000/api/v1`
**Prerequisite:** Register/Login to get a Bearer token from `/auth/login` or `/auth/register`.

**Required:** `GEMINI_API_KEY` must be set in your `.env` file.

---

## 1. Generate Thumbnail Prompt (Gemini AI)

| Field | Value |
|---|---|
| **Method** | `POST` |
| **URL** | `/thumbnails/generate` |

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "prompt": "Create an epic gaming thumbnail for a GTA 6 video about the biggest heist mission ever with explosions and police chases"
}
```

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Thumbnail prompt enhanced successfully",
  "data": {
    "enhancedPrompt": "A dynamic cinematic gaming thumbnail...",
    "titleSuggestions": [
      "GTA 6: BIGGEST HEIST EVER!",
      "This GTA 6 Mission Is INSANE",
      "$100M HEIST Gone Wrong"
    ],
    "textOverlay": "BIGGEST HEIST EVER",
    "style": "Gaming",
    "lighting": "Neon",
    "composition": "Rule of Thirds",
    "colorPalette": ["#FF2D55", "#1C1C1E", "#FFD60A", "#0A84FF"]
  }
}
```

---

## 2. Generate — Empty Prompt (Validation)

| Field | Value |
|---|---|
| **Method** | `POST` |
| **URL** | `/thumbnails/generate` |

**Body (JSON):**
```json
{
  "prompt": ""
}
```

**Expected Response (400):**
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": ["Prompt is required", "Prompt must be between 10 and 1000 characters"]
}
```

---

## 3. Generate — Prompt Too Short

| Field | Value |
|---|---|
| **Method** | `POST` |
| **URL** | `/thumbnails/generate` |

**Body (JSON):**
```json
{
  "prompt": "game"
}
```

**Expected Response (400):**
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": ["Prompt must be between 10 and 1000 characters"]
}
```

---

## 4. Generate — No Auth

| Field | Value |
|---|---|
| **Method** | `POST` |
| **URL** | `/thumbnails/generate` |

**Headers:** (none)

**Expected Response (401):**
```json
{
  "success": false,
  "message": "Not authenticated. Please log in."
}
```

---

## 5. Generate — Missing API Key

If `GEMINI_API_KEY` is not set in `.env`, the server will still start. But hitting `/generate` returns:

**Expected Response (500):**
```json
{
  "success": false,
  "message": "Gemini API error: GEMINI_API_KEY is not configured. Add it to your .env file."
}
```

---

## 6. Generate — Invalid API Key

If `GEMINI_API_KEY` is invalid/wrong:

**Expected Response (500):**
```json
{
  "success": false,
  "message": "Invalid Gemini API key"
}
```

---

## Quick Test Flow

1. `POST /auth/register` → get `accessToken`
2. `POST /thumbnails/generate` with `{ "prompt": "..." }` → get AI-enhanced result
3. Use the returned `enhancedPrompt`, `style`, `titleSuggestions[0]` to create a thumbnail via `POST /thumbnails`
4. `PATCH /thumbnails/:id/status` → set to `completed`

---

## What Gemini Returns

| Field | Description |
|---|---|
| `enhancedPrompt` | A rich image-generation prompt optimized for AI image tools |
| `titleSuggestions` | 3 click-worthy title options (max 40 chars each) |
| `textOverlay` | Bold overlay text for the thumbnail (max 25 chars) |
| `style` | Detected visual style (Gaming/Tech/Business/etc.) |
| `lighting` | Suggested lighting (Dramatic/Neon/Soft Studio/etc.) |
| `composition` | Suggested composition (Rule of Thirds/Center Focus/etc.) |
| `colorPalette` | 4 HEX colors optimized for contrast and CTR |
