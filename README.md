# Amir's Blog

A modern, full-stack blog application built with Node.js, Express, MongoDB, and EJS.  
It features user authentication, admin dashboard, post management, search, and a responsive, comfortable UI.

---

## Features

- **Home Page:**  
  View latest blog posts with pagination (next/previous).

- **Blog Posts:**  
  Read individual posts with clean formatting and readable dates.

- **Admin Dashboard:**

  - Secure login for admin users
  - Create, edit, and delete blog posts
  - View all posts in a simple list

- **Search:**  
  Search posts by title or content.

- **Responsive Design:**  
  Modern, eye-friendly layout with smooth hover effects and mobile support.

- **Authentication:**  
  JWT-based admin authentication with protected routes.

- **Session Management:**  
  Sessions stored in MongoDB for reliability.

---

## Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)
- **Templating:** EJS with express-ejs-layouts
- **Authentication:** JWT, bcrypt
- **Session Store:** connect-mongo
- **Styling:** Custom CSS (FrontEnd folder)
- **Other:** dotenv, cookie-parser, method-override

---

## Getting Started

### 1. Clone the repository

```sh
git clone https://github.com/yourusername/blog-app.git
cd blog-app
```

### 2. Install dependencies

```sh
npm install
```

### 3. Configure environment

Create a `.env` file in the root directory:

```
PORT=3000
dbURI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<dbname>
SECRET_KEY=your_jwt_secret
```

### 5. Start the server

```sh
npm run start
```

Visit [http://localhost:3000](http://localhost:3000) in your browser.

---

## Folder Structure

```
FrontEnd/        # Static assets (css, img, js)
server/
  models/        # Mongoose models
  routes/        # Express routes (main, admin)
  helpers/       # Helper functions
  config/        # DB config
views/           # EJS templates (layouts, partials, admin)
.env             # Environment variables
app.js           # Main application file
```

---

## Main Routes

| Route        | Description                  | Example URL                                                                    |
| ------------ | ---------------------------- | ------------------------------------------------------------------------------ |
| `/`          | Home page (latest blogs)     | [http://localhost:3000/](http://localhost:3000/)                               |
| `/post/:id`  | View single blog post        | [http://localhost:3000/blog/123](http://localhost:3000/blog/123)               |
| `/search`    | Search blog posts            | [http://localhost:3000/search?query=js](http://localhost:3000/search?query=js) |
| `/admin`     | Admin dashboard (login)      | [http://localhost:3000/admin](http://localhost:3000/admin)                     |
| `/dashboard` | Admin dashboard (add/delete) | [http://localhost:3000/dashboard](http://localhost:3000/dashboard)             |
| `/contact`   | My Contact Info.             | [http://localhost:3000/contact](http://localhost:3000/contact)                 |

---

## Author

**Amir SH**

## Project overview:

![Blog Screenshot](FrontEnd/img/Blog1.png)
