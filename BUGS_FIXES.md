# Bug Fixes & Improvements Documentation

## Overview
This document contains all identified bugs, fixes, improvements, and implementations completed for the Full Stack Technical Assignment.

---

# Core Task – Debugging Assignment

## Bug 1 – Missing Express Dependency
Issue:
The application crashed because the express package was not installed.

Fix:
Initialized npm project and installed Express using:
npm init -y
npm install express

---

## Bug 2 – Undefined Variable in /users Route
Issue:
The route attempted to send userList, which was undefined.

Fix:
Replaced:
res.send(userList);

With:
res.send(allUsers);

---

## Bug 3 – Incorrect Type Comparison in /users/:id
Issue:
Request params are strings, while stored IDs were numbers.

Fix:
Converted request parameter to Number before comparison.

---

## Bug 4 – Missing Return Statement
Issue:
getUserById() function did not return any value.

Fix:
Added return statement.

---

## Bug 5 – Typo in notes.length
Issue:
Used lenght instead of length.

Fix:
Corrected property name.

---

## Bug 6 – Undefined Function
Issue:
fetchExternalData() was called but not implemented.

Fix:
Created mock async function.

---

## Bug 7 – Assignment Instead of Comparison
Issue:
Used assignment operator inside condition.

Original:
if (notes = [])

Fix:
Changed to:
if (notes.length === 0)

---

## Bug 8 – Incorrect Function Reference
Issue:
Stored function reference instead of calling function.

Original:
const newId = generateNoteId;

Fix:
Changed to:
generateNoteId()

---

## Bug 9 – Weak Validation Logic
Issue:
Validation allowed incomplete note data.

Original:
if (!title && !content)

Fix:
Changed to:
if (!title || !content)

---

## Bug 10 – Incorrect ID Comparison in Delete Route
Issue:
String route parameter was compared against numeric IDs.

Fix:
Converted route param to Number.

---

## Bug 11 – Missing Error Handling in Delete Route
Issue:
Deleting invalid note IDs caused incorrect behavior.

Fix:
Added proper 404 validation.

---

## Bug 12 – Undefined Variable in Update Route
Issue:
Used undefined variable username.

Fix:
Changed to:
user.name = name;

---

## Bug 13 – Assignment Operator Inside Filter
Issue:
Used assignment operator instead of comparison operator.

Original:
n.userId = userId

Fix:
Changed to:
n.userId === Number(userId)

---

## Bug 14 – Authentication Logic Vulnerability
Issue:
Login succeeded if either email OR password matched.

Original:
if (email === "admin@test.com" || password === "123456")

Fix:
Changed to:
if (email === "admin@test.com" && password === "123456")

---

## Bug 15 – Incorrect Use of filter()
Issue:
filter() returns array, but object properties were accessed directly.

Fix:
Replaced filter() with find().

---

## Bug 16 – String Concatenation in Sum Route
Issue:
Inputs could concatenate as strings.

Fix:
Converted values using Number().

---

## Bug 17 – Incorrect Server Port Message
Issue:
Application was running on port 3000 but logging port 5000.

Fix:
Updated console message to correct port.

---

# Backend Task – Notes CRUD API

## Implemented Features

Endpoints:
- GET /notes
- GET /notes/:id
- POST /notes
- PUT /notes/:id
- DELETE /notes/:id

---

## Backend Improvements

- Added validation for note creation
- Added proper error handling
- Added HTTP status codes
- Added CORS support
- Added dynamic note IDs
- Implemented full CRUD functionality

---

# Frontend Task – Notes UI

## Implemented Features

- View notes
- Add note
- Edit note
- Delete note
- Responsive UI
- Backend API integration using Axios

---

# Additional Improvements

- Organized backend and frontend structure
- Added documentation
- Improved UI and usability
- Prepared project for GitHub submission

---

# Tech Stack

Frontend:
- React
- Vite
- Axios

Backend:
- Node.js
- Express.js
- CORS

---

# Final Status

✅ Core debugging task completed
✅ Backend CRUD API completed
✅ Frontend Notes UI completed
✅ Full-stack integration completed
✅ Documentation completed