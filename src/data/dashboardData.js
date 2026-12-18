export const navItems = [
  { label: "Dashboard", icon: "/sidebar1-active.png", activeIcon: "/sidebar1.png", path: "/dashboard" },
  { label: "Vital Task", icon: "/sidebar2.png" },
  { label: "My Task", icon: "/sidebar3.png" },
  { label: "Task Categories", icon: "/sidebar4.png" },
  { label: "Settings", icon: "/sidebar5.png", activeIcon: "/sidebar5.png", color:"rgba(255, 103, 103, 1)", path: "/settings" },
  { label: "Help", icon: "/sidebar6.png" },
];


export const todoTasks = [
  {
    id: 1,
    title: "Attend Nischal’s Birthday Party",
    text: "Buy gifts on the way and pick up cake from the bakery. (6 PM | Fresh Elements).....",
    priority: "Moderate",
    status: "Not Started",
    created: "20/06/2023",
    image: "/t-image.png",
  },
  {
    id: 2,
    title: "Landing Page Design for TravelDays",
    text: "Get the work done by EOD and discuss with client before leaving. (4 PM | Meeting Room)",
    priority: "Moderate",
    status: "In Progress",
    created: "20/06/2023",
    image: "/t-image.png",
  },
  {
    id: 3,
    title: "Presentation on Final Product",
    text: "Make sure everything is functioning and all the necessities are properly met. Prepare the team and get the documents ready for...",
    priority: "Moderate",
    status: "In Progress",
    created: "19/06/2023",
    image: "/t-image.png",
  },
];

export const completedTasks = [
  {
    id: 1,
    title: "Walk the dog",
    text: "Take the dog to the park and bring treats as well.",
    done: "2 days ago.",
    image: "/t-image.png",
  },
  {
    id: 2,
    title: "Conduct meeting",
    text: "Meet with the client and finalize requirements.",
    done: "2 days ago.",
    image: "/t-image.png",
  },
];

export const stats = [
  { label: "Completed", value: 84, color: "#05A301" },
  { label: "In Progress", value: 46, color: "#0225FF" },
  { label: "Not Started", value: 13, color: "#F21E1E" },
];