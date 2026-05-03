# CampusFind - Campus Lost and Found Portal 🔍

**CampusFind** is a centralized, full-stack web application designed to help university students and staff easily report, track, and recover lost personal belongings. By replacing scattered physical notice boards and informal WhatsApp groups, CampusFind provides a unified, searchable, and reliable database for the entire campus.

## 🚀 Features

- **Secure Authentication:** User registration and login using JSON Web Tokens (JWT) and bcrypt.
- **Report Items:** Submit detailed reports for both Lost and Found items, including title, category, description, date, and location.
- **Dynamic Campus Feed:** Browse all reported items in a clean, card-based grid interface.
- **Advanced Search & Filtering:** Filter items instantly by Type (Lost/Found), Category (Electronics, Documents, etc.), and Keyword.
- **Item Details:** View comprehensive information about an item and securely access the reporter's contact details to arrange a return.
- **Responsive Design:** A fully responsive UI optimized for both mobile and desktop viewing.

## 🛠️ Technology Stack (MERN)

- **Frontend:** React.js, React Router, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Authentication:** JWT (JSON Web Tokens)
- **Image Handling:** Cloudinary (in progress) / Local multer storage

## 📂 Project Structure

The repository is organized into two main directories to cleanly separate the client and server:

- `/frontend` - The React.js single-page application (Client)
- `/backend` - The Node.js/Express RESTful API (Server)

## ⚙️ Local Development Setup

### Prerequisites
- [Node.js](https://nodejs.org/) (v16 or higher)
- [MongoDB](https://www.mongodb.com/) (Local installation or MongoDB Atlas URI)
- Git

### 1. Clone the repository
```bash
git clone https://github.com/Dexiquaz/campus-find.git
cd campus-find
```

### 2. Backend Setup
Navigate to the backend directory and install dependencies:
```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` directory and add the following variables:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/campus-find
# Replace the JWT_SECRET with any random string
JWT_SECRET=your_super_secret_jwt_key

# Cloudinary (Optional for local testing)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Start the backend development server:
```bash
npm run dev
```
*The backend API will run on http://localhost:5000*

### 3. Frontend Setup
Open a new terminal window, navigate to the frontend directory, and install dependencies:
```bash
cd frontend
npm install
```

Start the React development server:
```bash
npm start
```
*The frontend will run on http://localhost:3000 and proxy requests to the backend.*

## 🌐 Deployment Links
- **Frontend App:** [Deployment Pending / Insert Netlify Link Here]
- **Backend API:** [Deployment Pending / Insert Render Link Here]

## 🤝 Contributing
1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 👥 Authors
- **Anushka Ranjan**
- **Sneha Das**
- **Swastik Parida**

*Built for SRM Institute of Science and Technology - 21CSS301T Full Stack Development Project.*
