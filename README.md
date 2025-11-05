# Canadian Plumbing Study App

A comprehensive full-stack web application designed to help people study plumbing standards, codes, and best practices in Canada.

## Features

- **Study Topics**: Learn about Canadian plumbing codes (NPC), DWV systems, water supply, fixtures, gas fitting, and safety
- **Interactive Quizzes**: Test your knowledge with practice questions and get instant feedback
- **Progress Tracking**: Monitor your learning progress and quiz scores
- **Dashboard**: View your statistics and recent activity
- **Canadian Standards**: Content based on the National Plumbing Code of Canada and CSA standards

## Technology Stack

### Frontend
- **React 18**: Modern UI library for building interactive interfaces
- **CSS3**: Custom styling with responsive design
- **Fetch API**: For communicating with the backend

### Backend
- **Node.js**: JavaScript runtime for the server
- **Express**: Web application framework
- **MongoDB**: NoSQL database for storing topics, questions, and user progress
- **Mongoose**: ODM for MongoDB

## Project Structure

```
super-nebr/
├── backend/
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API endpoints
│   ├── server.js        # Express server setup
│   ├── seedData.js      # Database seeding script
│   └── package.json
├── frontend/
│   ├── public/          # Static files
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── services/    # API service layer
│   │   ├── App.js       # Main application component
│   │   └── index.js     # Entry point
│   └── package.json
└── package.json         # Root package file
```

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** (v4.4 or higher) - [Download here](https://www.mongodb.com/try/download/community)
- **npm** or **yarn** package manager (comes with Node.js)

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/CCgithub1107/super-nebr.git
cd super-nebr
```

### 2. Install dependencies

Install dependencies for both backend and frontend:

```bash
npm run install-all
```

Or install separately:

```bash
# Backend
npm run install-backend

# Frontend
npm run install-frontend
```

### 3. Set up environment variables

#### Backend

Create a `.env` file in the `backend` directory:

```bash
cd backend
cp .env.example .env
```

Edit `.env` and configure your MongoDB connection:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/plumbing-study-app
```

#### Frontend

Create a `.env` file in the `frontend` directory:

```bash
cd frontend
cp .env.example .env
```

Edit `.env` if needed (default configuration should work):

```
REACT_APP_API_URL=http://localhost:5000/api
```

### 4. Start MongoDB

Make sure MongoDB is running on your system:

```bash
# On macOS (using Homebrew)
brew services start mongodb-community

# On Linux
sudo systemctl start mongod

# On Windows
net start MongoDB
```

### 5. Seed the database

Populate the database with initial topics and questions:

```bash
npm run seed
```

You should see output confirming the data was inserted successfully.

## Running the Application

### Development Mode

You need to run both the backend and frontend servers:

#### Terminal 1 - Backend Server

```bash
npm run dev-backend
```

The backend API will start on `http://localhost:5000`

#### Terminal 2 - Frontend Server

```bash
npm run start-frontend
```

The React app will start on `http://localhost:3000`

### Production Mode

For production, you would build the frontend and serve it through the backend:

```bash
# Build the frontend
cd frontend
npm run build

# Serve using a production server
```

## API Endpoints

### Topics
- `GET /api/topics` - Get all topics
- `GET /api/topics/:id` - Get single topic
- `GET /api/topics/category/:category` - Get topics by category
- `POST /api/topics` - Create new topic
- `PATCH /api/topics/:id` - Update topic
- `DELETE /api/topics/:id` - Delete topic

### Questions
- `GET /api/questions` - Get all questions
- `GET /api/questions/:id` - Get single question
- `GET /api/questions/topic/:topicId` - Get questions by topic
- `GET /api/questions/quiz/:topicId/:count` - Get random quiz questions
- `POST /api/questions` - Create new question
- `PATCH /api/questions/:id` - Update question
- `DELETE /api/questions/:id` - Delete question

### Progress
- `GET /api/progress/user/:userId` - Get all progress for a user
- `GET /api/progress/user/:userId/topic/:topicId` - Get progress for specific topic
- `GET /api/progress/stats/:userId` - Get user statistics
- `POST /api/progress` - Update or create progress
- `DELETE /api/progress/user/:userId/topic/:topicId` - Reset progress

## Study Topics Covered

1. **National Plumbing Code of Canada (NPC)** - Understanding the NPC structure and requirements
2. **Drainage, Waste, and Vent (DWV) Systems** - Proper sizing, slope, and venting principles
3. **Water Supply Systems** - Potable water distribution, pressure, and backflow prevention
4. **Fixture Installation** - Installation techniques for toilets, sinks, tubs, and more
5. **Gas Fitting and Safety** - Natural gas and propane systems (CSA B149)
6. **Plumbing Safety** - PPE, hazards, and best practices

## Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## Future Enhancements

- User authentication and individual user accounts
- Mobile app version (React Native)
- Additional topics and questions
- Video tutorials and diagrams
- Certification exam preparation mode
- Provincial-specific content and requirements
- Social features (study groups, forums)
- Offline mode support

## License

This project is licensed under the MIT License.

## Disclaimer

This application is intended for educational purposes. While the content is based on Canadian plumbing codes and standards, always refer to the official National Plumbing Code of Canada, provincial codes, and consult with certified professionals for specific applications.

## Support

For issues, questions, or suggestions, please open an issue on GitHub.

## Acknowledgments

- Content based on the National Plumbing Code of Canada (NPC 2020)
- CSA B149 Natural Gas and Propane Installation Code
- Provincial plumbing regulations and standards