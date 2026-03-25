#  SmartTask Manager

A fully responsive **SmartTask Management Dashboard** built with React.
It allows users to manage tasks efficiently with authentication, filtering, drag & drop, and modern UI.

---

##  Screenshots
src/
│
├── Assets/
│   └── App.js
│   |__ Screenshots

###  Authentication Pages

![Signup](assets/screenshots/smartTask Signup.png)
![Login](assets/screenshots/smartTask Login.png)
![Forgot Password](assets/screenshots/smartTask ForgotPassword.png)

###  Dashboard

![Dashboard](assets/screenshots/smartTask Dashboard.png)


### 📱 Responsive Design

![Mobile View](assets/screenshots/mobileview1,2.png)

---

##  Features

###  Authentication

* User Signup & Login
* Forgot Password & Update Password
* LocalStorage-based user management
* Instant navbar update on login/logout

###  Task Management

* Add, Edit, Delete tasks
* Task fields:

  * Name
  * Priority (Low / Medium / High)
  * Status (Pending / Completed)
  * Project
  * Start Date & Due Date

###  Advanced Features

* Drag & Drop task reordering
* Pagination system
* Filter tasks (All / Pending / Completed)
* Priority color indicators
* Status color indicators

###  UI / UX

* Fully responsive (400px → 1920px)
* Dark mode toggle 🌙
* Clean modern UI
* Table with hover & scroll support

---

##  Technologies Used

* React.js
* React Router DOM
* CSS (Flexbox + Media Queries)
* LocalStorage (for data persistence)
* React Icons

---

##  Folder Structure

```
src/
│
├── Assets/
│   └── App.js
│   |__ Screenshots
|   |__ App.css
|
├── Components/
│   ├── Account/
│   │   ├── signup.jsx
│   │   ├── login.jsx
│   │   ├── forgotpassword.jsx
│   │   └── updatepassword.jsx
│   │   |__ Account.css
|   | 
│   ├── Dashboard/
│   │   └── dashboard.jsx
|   |   |__ dashboard.css
|   |   |__ responsiveDashboard.css
│   │
│   └── Navbar/
│       └── navbar.jsx
|       |__ navbar.css
│
├── utils/
│   └── auth.js
│
└── index.js
|__ index.css
|__ App.test.js
```

---


Open in browser:
👉 http://localhost:3000

---

##  How It Works

* User data is stored in **localStorage**
* Tasks are saved per user
* Authentication state updates Navbar instantly using custom events

---


##  Future Improvements

* Backend integration (Firebase / Node.js)
* Real database instead of localStorage
* Notifications system
* Task deadlines alerts

---

##  License

This project is open-source and available under the MIT License.

---

## 👨‍💻 Author

Developed by **Muhammad Farhan Khan**

---

⭐ If you like this project, don't forget to star the repo!
