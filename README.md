# Community Discussion Forum with Real-Time Chat

A full-stack MERN application that enables users to create discussions, participate in community conversations, post comments, and communicate in real time using Socket.IO. The platform is designed to demonstrate modern full-stack development practices, including authentication, REST APIs, database management, and real-time communication.

---

## Project Overview

Community Discussion Forum with Real-Time Chat is a web-based platform where users can:

* Register and log in securely
* Create and manage discussion topics
* Participate in community conversations
* Post comments on discussions
* Join discussion rooms
* Exchange messages in real time
* Explore trending topics
* Search discussions
* Engage with an interactive dashboard

The project showcases the complete development lifecycle of a modern MERN stack application.

---

## Problem Statement

Many online communities require both structured discussion boards and instant communication channels. Traditional forums provide discussion threads but lack real-time interaction, while chat applications provide instant messaging but lack organized discussions.

This project combines both approaches into a single platform that supports:

* Structured discussions
* Community engagement
* Real-time communication
* User authentication
* Scalable backend architecture

---

## Features

### Authentication

* User Registration
* User Login
* JWT Authentication
* Protected Routes
* Secure Password Hashing using bcrypt

### Community Discussions

* Create Discussions
* View Discussions
* Discussion Details Page
* Search Discussions
* Trending Topics Section

### Comment System

* Add Comments
* View Comments
* User-Based Comment Display

### Real-Time Chat

* Socket.IO Integration
* Discussion Room-Based Messaging
* Instant Message Updates
* Live Community Interaction

### Dashboard

* Statistics Cards
* Search Functionality
* Trending Topics
* Community Information Panel
* Responsive Design

### User Experience

* Responsive Layout
* Professional UI Design
* Avatar-Based User Profiles
* Modern Navigation System

---

## Technology Stack

### Frontend

* React.js
* React Router DOM
* Axios
* Socket.IO Client
* CSS3

### Backend

* Node.js
* Express.js
* Socket.IO
* JWT Authentication
* bcryptjs

### Database

* MongoDB
* Mongoose

### Development Tools

* VS Code
* Git
* GitHub
* Postman

---

## Project Architecture

```text
Client (React)
       |
       v
REST APIs + Socket.IO
       |
       v
Express Server
       |
       v
Controllers
       |
       v
MongoDB Database
```

---

## Folder Structure

```text
Community-Discussion-Forum-RealTime-Chat
│
├── client
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── services
│   │   ├── sockets
│   │   ├── context
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
├── server
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── sockets
│   ├── server.js
│   └── package.json
│
├── README.md
├── .gitignore
└── .env.example
```

---

## Database Collections

### Users

```json
{
  "_id": "",
  "name": "",
  "email": "",
  "password": ""
}
```

### Discussions

```json
{
  "_id": "",
  "title": "",
  "description": "",
  "createdBy": ""
}
```

### Comments

```json
{
  "_id": "",
  "discussionId": "",
  "userId": "",
  "content": ""
}
```

### Messages

```json
{
  "_id": "",
  "roomId": "",
  "sender": "",
  "message": ""
}
```

---

## API Endpoints

### Authentication

```http
POST /api/auth/register
POST /api/auth/login
```

### Discussions

```http
GET /api/discussions
GET /api/discussions/:id
POST /api/discussions
```

### Comments

```http
GET /api/comments/:id
POST /api/comments/:id
```

---

## Socket.IO Events

### Join Discussion Room

```javascript
socket.emit("joinRoom", discussionId);
```

### Send Message

```javascript
socket.emit("sendMessage", {
  roomId,
  sender,
  message
});
```

### Receive Message

```javascript
socket.on("receiveMessage", (message) => {
  console.log(message);
});
```

---

## Installation Guide

### Clone Repository

```bash
git clone <repository-url>
```

### Frontend Setup

```bash
cd client

npm install
```

### Backend Setup

```bash
cd server

npm install
```

---

## Environment Variables

Create a `.env` file inside the server folder.

```env
PORT=5000

MONGO_URI=mongodb://localhost:27017/communityforum

JWT_SECRET=communityforumsecret
```

---

## Running the Application

### Start Backend

```bash
cd server

npm run dev
```

Backend URL:

```text
http://localhost:5000
```

### Start Frontend

```bash
cd client

npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

---

## Project Workflow

```text
User Registration
       |
       v
User Login
       |
       v
Dashboard
       |
       v
Create Discussion
       |
       v
Discussion Listing
       |
       v
Discussion Details
       |
       v
Comments + Real-Time Chat
```

---

## Key Learning Outcomes

Through this project, the following concepts were implemented:

* MERN Stack Development
* Authentication and Authorization
* REST API Development
* MongoDB Database Design
* Real-Time Communication
* Socket.IO Integration
* React State Management
* Frontend Routing
* Backend Architecture
* Full Stack Application Deployment

---

## Future Enhancements

* Discussion Categories
* User Profiles
* File Attachments
* Discussion Likes
* View Tracking
* Real Notifications
* Admin Dashboard
* Dark Mode
* Message History Persistence
* Advanced Search Filters

---

```

---


## License

This project is created for educational, learning, portfolio, and demonstration purposes.
