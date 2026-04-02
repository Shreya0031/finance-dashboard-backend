# Finance Dashboard Backend

## Overview

This project is a backend system for a finance dashboard that allows users to manage financial records with role-based access control and view summary analytics.

---

## Features

* User Authentication using JWT
* Role-Based Access Control (Viewer, Analyst, Admin)
* Financial Records Management (CRUD)
* Dashboard Summary APIs
* Secure API Endpoints
* MongoDB Integration

---

## Tech Stack

* Node.js
* Express.js
* MongoDB (Mongoose)
* JWT Authentication

---

## Project Structure

* controllers/
* models/
* routes/
* middleware/
* config/

---

## Roles & Permissions

* Viewer → View only
* Analyst → View + summary
* Admin → Full access (CRUD + user management)

---

## API Endpoints

### Auth

* POST /api/auth/register
* POST /api/auth/login

### Users

* GET /api/users
* PUT /api/users/:id

### Records

* POST /api/records
* GET /api/records
* PUT /api/records/:id
* DELETE /api/records/:id

### Summary

* GET /api/summary

---

## Setup Instructions

1. Clone repository

2. Install dependencies:
   npm install

3. Add .env file:
   MONGO_URI=your_mongodb_url
   JWT_SECRET=your_secret

4. Run server:
   npm start

---

## Assumptions

* Roles are predefined (Viewer, Analyst, Admin)
* Authentication is handled via JWT
* MongoDB is used for persistence

---

## Future Improvements

* Pagination
* Search & filters
* API documentation (Swagger)
* Unit testing

---
