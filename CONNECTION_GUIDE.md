# Connecting Frontend to Backend

This guide explains how to connect this frontend repository to your backend API server.

## Quick Setup

### 1. Create Environment File

Create a `.env` file in the root directory of this frontend project:

```env
VITE_API_BASE_URL=http://localhost:8000/api
```

**Important Notes:**
- Replace `http://localhost:8000/api` with your actual backend API URL
- The URL should include the protocol (`http://` or `https://`)
- Include the `/api` path if your backend uses it, or remove it if not
- Do NOT include a trailing slash

### 2. Backend URL Examples

Depending on where your backend is running:

**Local Development:**
```env
VITE_API_BASE_URL=http://localhost:8000/api
```

**Different Port:**
```env
VITE_API_BASE_URL=http://localhost:3000/api
```

**Remote Server:**
```env
VITE_API_BASE_URL=https://api.yourdomain.com/api
```

**Different Path (no /api):**
```env
VITE_API_BASE_URL=http://localhost:8000
```

### 3. Start Both Servers

**Terminal 1 - Backend:**
```bash
cd /path/to/backend/repository
# Start your backend server (follow backend repo instructions)
```

**Terminal 2 - Frontend:**
```bash
cd /path/to/jat_frontend
npm run dev
```

### 4. Verify Connection

1. Open the frontend app (usually `http://localhost:5173`)
2. Try adding a job - if the connection works, you'll see the extraction process
3. Check the browser console (F12) for any CORS or connection errors

## Backend API Requirements

Your backend should implement these endpoints:

### Required Endpoints

1. **Extract Job Details**
   - `POST /api/jobs/extract`
   - Body: `{ "url": "https://..." }`
   - Returns: `{ company, role, description, location, url, ... }`

2. **Save Job**
   - `POST /api/jobs`
   - Body: `{ company, role, description, location, url, status }`
   - Returns: `{ id, company, role, description, location, url, status, createdAt, ... }`

3. **Get All Jobs**
   - `GET /api/jobs`
   - Returns: `[{ id, company, role, description, location, url, status, createdAt, ... }, ...]`

4. **Update Job Status**
   - `PATCH /api/jobs/:id/status`
   - Body: `{ "status": "applied" }`
   - Returns: Updated job object

5. **Delete Job**
   - `DELETE /api/jobs/:id`
   - Returns: Success status

### Expected Response Format

Jobs should have at minimum:
```json
{
  "id": "unique-id",
  "company": "Company Name",
  "role": "Job Title",
  "description": "Job description...",
  "location": "City, State",
  "url": "https://job-posting-url.com",
  "status": "saved",
  "createdAt": "2024-01-01T00:00:00Z"
}
```

Status values: `saved`, `applied`, `interview`, `offer`, `rejected`

## CORS Configuration

If you encounter CORS errors, ensure your backend allows requests from the frontend origin:

**Example (Express.js):**
```javascript
app.use(cors({
  origin: 'http://localhost:5173', // Your frontend URL
  credentials: true
}));
```

**Example (FastAPI):**
```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

## Troubleshooting

### Connection Refused
- **Problem**: Frontend can't reach backend
- **Solution**: 
  - Verify backend is running
  - Check the port number matches your `.env` file
  - Try accessing the backend URL directly in browser

### CORS Errors
- **Problem**: Browser blocks cross-origin requests
- **Solution**: Configure CORS on your backend to allow the frontend origin

### 404 Not Found
- **Problem**: API endpoints not found
- **Solution**: 
  - Verify the API path in `.env` (check if `/api` is needed)
  - Check backend route definitions match expected paths

### Network Error
- **Problem**: Generic network failure
- **Solution**:
  - Check backend is running and accessible
  - Verify firewall/antivirus isn't blocking connections
  - Check backend logs for errors

## Testing Without Backend

If you want to test the UI without a backend connection, the app will show error messages but remain functional. You can:

1. Mock the API responses in development
2. Use a tool like [JSON Server](https://github.com/typicode/json-server) as a temporary backend
3. Check the browser console for detailed error messages

## Production Deployment

For production, update your `.env` file with the production backend URL:

```env
VITE_API_BASE_URL=https://api.yourdomain.com/api
```

Then build:
```bash
npm run build
```

The environment variable will be baked into the build at compile time.

