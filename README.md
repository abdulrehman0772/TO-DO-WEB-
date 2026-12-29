# Exclusive: TO-DO LIST WEB APP 

> A React shop home page with a personal task dashboard, powered by Firebase.

**Built by:** ABDULREHMAN · [GitHub](https://github.com/abdulrehman0772) ·
 [LinkedIn](www.linkedin.com/in/abdul-rehman-66a2493b3) · [Email](mailto:abdulrehmaan685@gmail.com)

A React web app with two parts: an online shop home page ("Exclusive") and a personal task dashboard where each user signs up, logs in and manages their own tasks. Data is stored in Firebase.

## Tech stack

- React 19 with Vite
- React Router
- Swiper (carousels)
- Firebase Authentication and Cloud Firestore
- Plain CSS (Poppins, Montserrat and Inter fonts)

## Features

### Shop home page (`/`)
- Top announcement bar and navbar (Logout shows when logged in)
- Hero banner
- Flash Sales carousel with a countdown display
- Browse By Category carousel
- Best Selling products and promo banner
- New Arrival grid and services row
- Footer

### Authentication
- Sign Up (`/signup`): creates the account and saves first name, last name, username and email
- Sign In (`/signin`): email and password
- Protected pages: users who are not logged in are sent to `/signin`

### Task dashboard
- **Dashboard** (`/dashboard`): To-Do list, Task Status donut charts and Completed Task list
- **Add Task** dialog: title, date, priority (only one can be selected), description and picture
- **Vital Task** (`/vital-task`): only Extreme priority tasks, with a detail panel
- **My Task** (`/my-task`): all tasks, with a detail panel
- Detail panel actions: delete, edit (Edit Task dialog), mark as Completed and mark as In Progress
- Task circle color follows the status (Not Started, In Progress, Completed)
- Tasks are saved per user, so each person only sees their own

### Account pages
- **Settings** (`/settings`): update first name, last name, contact number and position (email is read-only)
- **Change Password** (`/change-password`): re-checks the current password, then sets the new one

## Getting started

### 1. Install

```bash
npm install
```

### 2. Create a Firebase project

1. In the Firebase console, create a project and add a **Web app**.
2. Go to **Authentication → Sign-in method** and enable **Email/Password**.
3. Go to **Firestore Database** and create a database.
4. Publish these rules under **Firestore → Rules**:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    match /tasks/{taskId} {
      allow create: if request.auth != null && request.resource.data.userId == request.auth.uid;
      allow read, delete: if request.auth != null && resource.data.userId == request.auth.uid;
      allow update: if request.auth != null
        && resource.data.userId == request.auth.uid
        && request.resource.data.userId == request.auth.uid;
    }
  }
}
```

### 3. Add your environment variables

Create a `.env` file next to `package.json`. Every name must start with `VITE_`, with no quotes and no spaces around `=`:

```
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

`.env` is listed in `.gitignore`, so it is not uploaded. Restart the dev server after editing it.

### 4. Run

```bash
npm run dev
```

Open the address the terminal prints (usually `http://localhost:5173`).

### Other scripts

```bash
npm run build     # production build
npm run preview   # preview the production build
```

## Pictures and icons

All pictures and icons are plain `<img>` tags that load from the `public/` folder (for example `/hero-banner.png`). Put your own files there with the same names, or change the `src` paths in the components.

## Routes

| Path | Page | Login needed |
| --- | --- | --- |
| `/` | Home | No |
| `/signup` | Sign Up | No |
| `/signin` | Sign In | No |
| `/dashboard` | Dashboard | Yes |
| `/vital-task` | Vital Task | Yes |
| `/my-task` | My Task | Yes |
| `/settings` | Account Information | Yes |
| `/change-password` | Change Password | Yes |

## Data model (Firestore)

**`users/{uid}`**: `firstName`, `lastName`, `username`, `email`, `contact`, `position`, `createdAt`

**`tasks/{id}`**: `userId`, `title`, `date`, `priority` (Extreme, Moderate or Low), `description`, `image`, `status` (Not Started, In Progress or Completed), `createdAt`, `completedAt`

Passwords are never stored in Firestore. Firebase Authentication keeps only a hash.

## Project structure

```
src/
├── main.jsx                 # waits for Firebase login, loads data, starts the app
├── App.jsx                  # routes
├── App.css                  # home page styles
├── firebase.js              # Firebase setup (reads .env)
├── tasks.js                 # task list and add / edit / delete / status functions
├── profile.js               # saved profile and update function
├── imageUtils.js            # shrinks pictures before saving
├── data/
│   └── dashboardData.js     # sidebar items
├── components/
│   ├── TopBar.jsx, Navbar.jsx, Hero.jsx, FlashSales.jsx, Categories.jsx,
│   │   BestSelling.jsx, NewArrival.jsx, Footer.jsx, ProtectedRoute.jsx
│   ├── dashboard/           # header, sidebar, cards, task items, Add / Edit dialogs
│   ├── settings/            # Account Information and Change Password parts
│   ├── vital/               # Vital Task list and detail panel
│   └── mytask/              # My Task list and detail panel
└── pages/
    ├── SignUp.jsx, SignIn.jsx, Dashboard.jsx, VitalTask.jsx,
    │   MyTask.jsx, Settings.jsx, ChangePassword.jsx
    └── matching .css files
```

## Code rules used in this project

- Only `useState` is used for state, plus `useNavigate` for page changes. There is no `useEffect` and no `useContext`.
- Each part of the dashboard is its own small component.
- Shared data lives in `tasks.js` and `profile.js`. A component calls `watchTasks` or `watchProfile` to re-render when the data changes.

## Known limitations

- Task Categories and Help in the sidebar do not open a page yet.
- The Flash Sales countdown is a fixed display, because a ticking timer needs `useEffect`.
- Tasks load once when the app starts and when the user logs in, so a task added in another tab appears after a reload.
- Task pictures are shrunk and saved inside the Firestore document, since Firebase Storage is not set up.
- The username is saved but is not checked for duplicates, and login uses email.
- The layout is built for a 1440px desktop width and is not responsive for small screens.

## Author

**ABDULREHMAN**

- GitHub: https://github.com/abdulrehman0772
- LinkedIn: www.linkedin.com/in/abdul-rehman-66a2493b3
- Email: abdulrehmaan685@gmail.com