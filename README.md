# Job Tracker Frontend

A clean, minimal, and aesthetic frontend application for tracking job applications. This application allows you to extract job details from URLs, save them to a database, and automate job application status updates.

## Features

- **Job URL Extraction**: Automatically extract job details (company, role, description, location) from job posting URLs
- **Job Management**: Save, view, update, and delete tracked jobs
- **Status Tracking**: Track application status through different stages (Saved, Applied, Interview, Offer, Rejected)
- **Search & Filter**: Quickly find jobs using search functionality and status filters
- **Statistics Dashboard**: View overview statistics of your job applications
- **Clean UI**: Modern, minimal, and user-friendly interface built with React and Tailwind CSS

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Backend API server running (see backend repository for setup)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd jat_frontend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
   - Create a `.env` file in the root directory
   - Add your backend API URL:
```env
VITE_API_BASE_URL=http://localhost:8000/api
```
   - **See [CONNECTION_GUIDE.md](./CONNECTION_GUIDE.md) for detailed connection instructions**

4. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the port shown in the terminal).

### Building for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

## Usage

### Adding a Job

1. Click the "Add Job" button in the header
2. Paste the URL of the job posting
3. Click "Extract Details" - the application will automatically extract job information
4. Review and edit the extracted details if needed
5. Click "Save Job" to add it to your tracker

### Managing Jobs

- **Update Status**: Use the dropdown in each job card to update the application status
- **View Job**: Click "View Job" to open the original job posting in a new tab
- **Delete Job**: Click the delete icon on a job card to remove it
- **Search**: Use the search bar to find jobs by company, role, or description
- **Filter**: Click status filter buttons to view jobs by specific status

### Status Types

- **Saved**: Job has been saved but not yet applied
- **Applied**: Application has been submitted
- **Interview**: Interview scheduled or in progress
- **Offer**: Job offer received
- **Rejected**: Application rejected

## Project Structure

```
src/
├── components/          # React components
│   ├── AddJobModal.jsx  # Modal for adding new jobs
│   ├── JobCard.jsx      # Individual job card component
│   ├── JobList.jsx      # Job list with filters and search
│   └── AddNewButton.jsx # Add job button component
├── services/            # API service layer
│   └── api.js          # Backend API communication
├── App.jsx             # Main application component
├── main.jsx            # Application entry point
└── index.css           # Global styles
```

## Connecting to Backend

This frontend is designed to work with a separate backend repository. To connect them:

1. **Set up your backend** (follow instructions in your backend repository)
2. **Configure the frontend** by creating a `.env` file with your backend URL
3. **See [CONNECTION_GUIDE.md](./CONNECTION_GUIDE.md)** for detailed setup instructions, troubleshooting, and API requirements

## API Integration

The frontend communicates with the backend API through the following endpoints:

- `POST /api/jobs/extract` - Extract job details from URL
- `POST /api/jobs` - Save a new job
- `GET /api/jobs` - Get all jobs
- `PATCH /api/jobs/:id/status` - Update job status
- `DELETE /api/jobs/:id` - Delete a job

## Technologies Used

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **ESLint** - Code linting

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

[Add your license here]
