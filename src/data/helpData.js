export const helpTopics = [
  {
    id: "start",
    title: "Getting started",
    intro: "Create an account once, then log in whenever you want to manage your tasks.",
    steps: [
      "Open the Sign Up page and fill in your first name, last name, username, email and password.",
      "Tick “I agree to all terms” and press Register.",
      "Next time, open the Sign In page, enter your email and password, and press Login.",
      "After you log in, you land on the Dashboard, where your tasks live.",
    ],
  },
  {
    id: "dashboard",
    title: "Understanding the Dashboard",
    intro: "The Dashboard gives you a quick view of everything you are working on.",
    steps: [
      "The To-Do card lists the tasks that are not completed yet.",
      "The Task Status card shows three charts with the percentage of tasks that are Completed, In Progress and Not Started.",
      "The Completed Task card lists the tasks you have finished.",
      "The percentages update by themselves whenever you add, delete or change a task.",
    ],
  },
  {
    id: "add",
    title: "Add a task",
    intro: "You create tasks from the To-Do card on the Dashboard.",
    steps: [
      "Press “Add task” on the To-Do card.",
      "Enter a title and pick a date with the calendar icon.",
      "Choose one priority: Extreme, Moderate or Low. Only one can be selected at a time.",
      "Write a description if you want, and add a picture by dragging it in or pressing Browse.",
      "Press Done to save the task.",
    ],
    tip: "The title, date and priority are required. The description and the picture are optional.",
  },
  {
    id: "status",
    title: "Change a task's status",
    intro: "Every new task starts as Not Started. You move it forward from the detail panel.",
    steps: [
      "Open My Task, Vital Task or Task Categories and click a task on the left.",
      "The task opens on the right with four buttons at the bottom.",
      "Press the tick button to mark it as Completed.",
      "Press the last button to mark it as In Progress. You can also use it to move a completed task back.",
      "The small circle on each card shows the status: red for Not Started, blue for In Progress and green for Completed.",
    ],
  },
  {
    id: "edit",
    title: "Edit or delete a task",
    intro: "Both actions are in the detail panel on the right side of the task pages.",
    steps: [
      "Open My Task, Vital Task or Task Categories and click the task you want.",
      "To change it, press the middle icon. Update the title, date, priority, description or picture, then press Done.",
      "To remove it, press the first icon (the bin) and confirm.",
    ],
    tip: "Editing a task does not change its status, and a deleted task cannot be brought back.",
  },
  {
    id: "pages",
    title: "My Task, Vital Task and Task Categories",
    intro: "These three pages show your tasks in different ways. They all work the same way: pick a task on the left and read it on the right.",
    steps: [
      "My Task shows all of your tasks.",
      "Vital Task shows only the tasks with Extreme priority.",
      "Task Categories shows the tasks of one status. Click the “Task Categories” heading and choose Not Started, In Progress or Completed.",
      "On every page, a long description is cut short on the card. Open the task to read all of it.",
    ],
  },
  {
    id: "account",
    title: "Update your account details",
    intro: "You can change your personal details on the Settings page.",
    steps: [
      "Press Settings in the sidebar.",
      "Change your first name, last name, contact number or position.",
      "Press Update Info. A green message confirms that it was saved.",
    ],
    tip: "Your email address is shown in grey because it cannot be changed. It is the address you log in with.",
  },
  {
    id: "password",
    title: "Change your password",
    intro: "You need to know your current password to set a new one.",
    steps: [
      "Press Settings in the sidebar, then press Change Password.",
      "Enter your current password.",
      "Enter your new password twice. It needs at least 6 characters and must be different from the current one.",
      "Press Update Password.",
    ],
  },
  {
    id: "privacy",
    title: "Privacy of your tasks",
    intro: "Your tasks belong to your account only.",
    steps: [
      "Each task is saved with your account, and only you can read, change or delete it.",
      "Other users cannot see your tasks, even if they use the same browser after you log out.",
      "Press Logout in the sidebar when you finish, especially on a shared computer.",
    ],
  },
];