# KEA Medical College Website

This is the official website for KEA Medical College, built with Node.js, Express, and MySQL for the backend, and HTML, CSS, and JavaScript for the frontend.

## Features

- News management system
- User authentication and authorization
- Comment/feedback system
- Admission application portal
- Important dates calendar
- Responsive design

## Deployment Instructions

### Prerequisites

- Node.js (v18 or higher)
- MySQL database
- Render account

### Local Setup

1. Clone the repository
2. Navigate to the `backend` directory
3. Install dependencies: `npm install`
4. Set up your MySQL database and update the `.env` file
5. Run the database schema: `mysql -u your_user -p your_database < db.sql`
6. Start the backend server: `npm start`
7. Open `frontend/index.html` in your browser

### Deploying to Render

1. Fork this repository to your GitHub account
2. Create a new Web Service on Render
3. Connect your GitHub repository
4. Set the following environment variables in Render:
   - `DB_HOST`: Your MySQL database host
   - `DB_USER`: Your MySQL database user
   - `DB_PASS`: Your MySQL database password
   - `DB_NAME`: Your MySQL database name
   - `JWT_SECRET`: A secure secret for JWT tokens
   - `NODE_ENV`: production
5. Set the build command to `npm install`
6. Set the start command to `node server.js`
7. Deploy!

## Project Structure

```
kea-medcollege/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   ├── .env
│   ├── db.sql
│   ├── package.json
│   └── server.js
└── frontend/
    ├── css/
    ├── js/
    ├── image/
    ├── bootstrap/
    ├── *.html
    └── ...
```

## License

This project is proprietary and confidential. Unauthorized copying or distribution is prohibited.