# Previous Year Question (PYQ) Portal

A full-stack web application for uploading, searching, and managing previous year question papers (PYQs) with a modern, responsive interface.

## 🛠 Tech Stack

- **Frontend**: React 18 + Tailwind CSS
- **Backend**: Node.js + Express.js
- **Database**: MongoDB
- **File Upload**: Multer (local storage)
- **API Client**: Axios

## 🎯 Features

- **Upload PYQs**: Upload PDF question papers with metadata (Exam, Subject, Year)
- **Search & Filter**: Search PYQs by exam, subject, and year
- **Download**: Download PDF files directly from the portal
- **Manage**: View, search, and delete uploaded PYQs
- **Responsive Design**: Modern UI that works on all devices

## 📂 Project Structure

```
pyq-portal/
├── backend/
│   ├── server.js              # Main Express server
│   ├── config.js              # Configuration settings
│   ├── routes/
│   │   └── pyqRoutes.js       # API routes
│   ├── models/
│   │   └── Pyq.js            # MongoDB schema
│   ├── controllers/
│   │   └── pyqController.js   # Business logic
│   ├── middleware/
│   │   └── upload.js          # Multer file upload config
│   ├── uploads/               # PDF storage folder
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── UploadForm.jsx # File upload component
│   │   │   ├── SearchBar.jsx  # Search and filter component
│   │   │   └── PyqList.jsx    # PYQ list display component
│   │   ├── App.jsx            # Main application component
│   │   ├── index.js           # React entry point
│   │   └── index.css          # Tailwind CSS styles
│   ├── public/
│   │   └── index.html         # HTML template
│   ├── tailwind.config.js     # Tailwind configuration
│   ├── postcss.config.js      # PostCSS configuration
│   └── package.json
└── README.md
```

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd pyq-portal/backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure MongoDB:**
   - Update `config.js` with your MongoDB connection string
   - For local MongoDB: `mongodb://localhost:27017/pyq-portal`
   - For MongoDB Atlas: Use your connection string

4. **Start the server:**
   ```bash
   npm run dev    # Development mode with nodemon
   # or
   npm start      # Production mode
   ```

   The backend will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd pyq-portal/frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

   The frontend will run on `http://localhost:3000`

## 📡 API Endpoints

### Upload PYQ
- **POST** `/api/pyq/upload`
- **Body**: FormData with `exam`, `subject`, `year`, and `file` (PDF)

### Search PYQs
- **GET** `/api/pyq/search?exam=JEE&subject=Physics&year=2022`
- **Query Parameters**: `exam`, `subject`, `year` (all optional)

### Get All PYQs
- **GET** `/api/pyq/all`

### Download PYQ
- **GET** `/api/pyq/download/:id`

### Delete PYQ
- **DELETE** `/api/pyq/:id`

## 🔧 Configuration

### Backend Configuration (`backend/config.js`)
```javascript
module.exports = {
  PORT: process.env.PORT || 5000,
  MONGODB_URI: process.env.MONGODB_URI || 'mongodb://localhost:27017/pyq-portal',
  NODE_ENV: process.env.NODE_ENV || 'development'
};
```

### Environment Variables
Create a `.env` file in the backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/pyq-portal
NODE_ENV=development
```

## 📱 Usage

### Uploading PYQs
1. Fill in the exam type (JEE, CET, NEET, etc.)
2. Select the subject (Physics, Chemistry, Mathematics, etc.)
3. Enter the year
4. Choose a PDF file (max 10MB)
5. Click "Upload PYQ"

### Searching PYQs
1. Use the search bar to filter by exam, subject, or year
2. Apply multiple filters simultaneously
3. Clear filters to return to the full list

### Managing PYQs
- View all uploaded PYQs in a table format
- Download PDFs directly
- Delete PYQs (with confirmation)

## 🎨 Customization

### Adding New Exam Types
Update the `examOptions` array in both `UploadForm.jsx` and `SearchBar.jsx`:
```javascript
const examOptions = ['JEE', 'CET', 'NEET', 'GATE', 'CAT', 'Other', 'Your New Exam'];
```

### Adding New Subjects
Update the `subjectOptions` array in both components:
```javascript
const subjectOptions = ['Physics', 'Chemistry', 'Mathematics', 'Biology', 'English', 'Other', 'Your New Subject'];
```

### Styling
The application uses Tailwind CSS. Customize colors, spacing, and other design elements in `tailwind.config.js`.

## 🚨 Error Handling

- File size limit: 10MB maximum
- File type: Only PDF files allowed
- Required fields: Exam, subject, year, and file are mandatory
- Database connection errors are handled gracefully
- User-friendly error messages throughout the interface

## 🔒 Security Features

- File type validation (PDF only)
- File size limits
- Input validation and sanitization
- CORS configuration for cross-origin requests

## 📊 Performance

- Efficient MongoDB queries with compound indexing
- Optimized file uploads with Multer
- Responsive UI with Tailwind CSS
- Lazy loading and state management

## 🧪 Testing

### Backend Testing
```bash
cd backend
npm test
```

### Frontend Testing
```bash
cd frontend
npm test
```

## 🚀 Deployment

### Backend Deployment
1. Set environment variables
2. Build and start the server
3. Ensure MongoDB is accessible
4. Configure reverse proxy if needed

### Frontend Deployment
1. Build the production bundle: `npm run build`
2. Deploy the `build` folder to your hosting service
3. Update API endpoints if backend URL changes

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For issues and questions:
1. Check the existing issues
2. Create a new issue with detailed description
3. Include error logs and steps to reproduce

## 🔄 Updates

- **v1.0.0**: Initial release with core functionality
- Upload, search, download, and delete operations
- Responsive design with Tailwind CSS
- MongoDB integration with Mongoose
- File upload handling with Multer

---

**Happy Coding! 🎉**
