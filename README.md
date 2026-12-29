# Exclusive: TO-DO WEB APP

> A React shop home page with a personal task dashboard, powered by Firebase.

**Built by:** Abdulrehman · [GitHub](https://github.com/abdulrehman0772) ·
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
- **Sign Up** (`/signup`): creates the account and saves first name, last name, username and email
- **Sign In** (`/signin`): email and password, then opens the dashboard
- **Protected pages:** users who are not logged in are sent to `/signin`
- **Not Found page:** any unknown address shows a 404 page with a button to Sign In

### Task dashboard
- **Dashboard** (`/dashboard`): To-Do list, Task Status donut charts and Completed Task list. The percentages are worked out from the real tasks.
- **Add Task** dialog: title, date, priority (only one can be selected), description and picture (drag and drop or Browse)
- **My Task** (`/my-task`): all tasks, with a detail panel
- **Vital Task** (`/vital-task`): only Extreme priority tasks, with a detail panel
- **Task Categories** (`/task-categories`): a dropdown to choose Not Started, In Progress or Completed, and the tasks of that status, with a detail panel
- **Detail panel buttons:** delete, edit (Edit Task dialog), mark as Completed and mark as In Progress
- Task circle color follows the status (red for Not Started, blue for In Progress, green for Completed)
- Long descriptions are cut short on the cards and shown in full in the detail panel
- Tasks are saved per user, so each person only sees their own

### Account pages
- **Settings** (`/settings`): update first name, last name, contact number and position. The email is read-only.
- **Change Password** (`/change-password`): checks the current password again, then sets the new one
- **Help** (`/help`): topics on the left and the answer on the right. The text is in `src/data/helpData.js`.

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
| `/my-task` | My Task | Yes |
| `/vital-task` | Vital Task | Yes |
| `/task-categories` | Task Categories | Yes |
| `/settings` | Account Information | Yes |
| `/change-password` | Change Password | Yes |
| `/help` | Help | Yes |
| any other address | Not Found (404) | No |

## Data model (Firestore)

**`users/{uid}`**: `firstName`, `lastName`, `username`, `email`, `contact`, `position`, `createdAt`

**`tasks/{id}`**: `userId`, `title`, `date`, `priority` (Extreme, Moderate or Low), `description`, `image`, `status` (Not Started, In Progress or Completed), `createdAt`, `completedAt`

Passwords are never stored in Firestore. Firebase Authentication keeps only a hash.

## Project structure

```
src/
├── main.jsx                 # waits for the Firebase login, loads profile and tasks, starts the app
├── App.jsx                  # routes
├── App.css                  # home page styles
├── firebase.js              # Firebase setup (reads .env)
├── tasks.js                 # task list, selected task, category, and add / edit / delete / status functions
├── profile.js               # saved profile and the update function
├── helpState.js             # selected Help topic
├── imageUtils.js            # shrinks pictures before saving
├── data/
│   ├── dashboardData.js     # sidebar items
│   └── helpData.js          # Help topics and answers
├── components/
│   ├── TopBar.jsx, Navbar.jsx, Hero.jsx, FlashSales.jsx, Categories.jsx,
│   │   BestSelling.jsx, NewArrival.jsx, Footer.jsx, ProtectedRoute.jsx
│   ├── dashboard/           # header, sidebar, cards, task items, Add and Edit dialogs
│   ├── mytask/              # My Task list and detail panel
│   ├── vital/               # Vital Task list and detail panel
│   ├── categories/          # Task Categories dropdown, list and detail panel
│   ├── settings/            # Account Information and Change Password parts
│   └── help/                # Help topics, answer panel and contact card
└── pages/
    ├── SignUp.jsx, SignIn.jsx, Dashboard.jsx, MyTask.jsx, VitalTask.jsx,
    │   TaskCategories.jsx, Settings.jsx, ChangePassword.jsx, Help.jsx, NotFound.jsx
    └── matching .css files
```

## Code rules used in this project

- Only `useState` is used for state, plus `useNavigate` for page changes. There is no `useEffect` and no `useContext`.
- Each part of the dashboard is its own small component.
- Shared data lives in plain files (`tasks.js`, `profile.js`, `helpState.js`). A component calls `watchTasks`, `watchProfile` or `watchHelp` to re-render when the data changes.

## Known limitations

- Login uses email. The username is saved but is not checked for duplicates.
- There is no "Forgot password" yet. Passwords can only be changed from the Settings pages while logged in.
- The email address cannot be changed.
- The Flash Sales countdown is a fixed display, because a ticking timer needs `useEffect`.
- Tasks load once when the app starts and when the user logs in, so a task added in another tab appears after a reload.
- Task pictures are shrunk and saved inside the Firestore document, since Firebase Storage is not set up.
- Task Categories and Help use sample-free, real data, but the shop pages (Flash Sales, Best Selling and so on) show static pictures.
- The layout is built for a 1440px desktop width and is not responsive for small screens.

## Author

**Abdulrehman**

- GitHub: [github.com/your-username](https://github.com/abdulrehman0772)
- LinkedIn: [linkedin.com/in/your-profile](www.linkedin.com/in/abdul-rehman-66a2493b3)
- Email: [your-email@gmail.com](mailto:abdulrehmaan685@gmail.com)