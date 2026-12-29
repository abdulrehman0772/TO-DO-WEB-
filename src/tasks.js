
import { addDoc, collection, deleteDoc, doc, getDocs, query, updateDoc, where } from "firebase/firestore";
import { auth, db } from "./firebase";

let tasks = [];
let selectedId = null;
let category = "Not Started";
const refreshers = new Set();

// re-renders every card that called watchTasks
function notify() {
  refreshers.forEach((refresh) => refresh((n) => n + 1));
}

export function watchTasks(setTick) {
  refreshers.add(setTick);
}

export function getTasks() {
  return tasks;
}

export function clearTasks() {
  tasks = [];
  selectedId = null;
  notify();
}

export async function loadTasks() {
  const user = auth.currentUser;
  tasks = [];

  if (user) {
    try {
      const snap = await getDocs(
        query(collection(db, "tasks"), where("userId", "==", user.uid))
      );
      tasks = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => b.createdAt - a.createdAt);
    } catch (err) {
      console.error(err);
    }
  }
  notify();
}

export async function addTask({ title, date, priority, description, image }) {
  const user = auth.currentUser;
  if (!user) throw new Error("Not logged in");

  const data = {
    userId: user.uid,
    title,
    date,
    priority,
    description,
    image,
    status: "Not Started",
    createdAt: Date.now(),
    completedAt: null,
  };

  const ref = await addDoc(collection(db, "tasks"), data);
  tasks = [{ id: ref.id, ...data }, ...tasks];
  notify();
}

const NEXT = { "Not Started": "In Progress", "In Progress": "Completed" };

// Not Started -> In Progress -> Completed
export async function advanceTask(id) {
  const task = tasks.find((t) => t.id === id);
  const status = NEXT[task?.status];
  if (!status) return;

  const changes =
    status === "Completed" ? { status, completedAt: Date.now() } : { status };

  await updateDoc(doc(db, "tasks", id), changes);
  tasks = tasks.map((t) => (t.id === id ? { ...t, ...changes } : t));
  notify();
}

export async function deleteTask(id) {
  await deleteDoc(doc(db, "tasks", id));
  tasks = tasks.filter((t) => t.id !== id);
  notify();
}

export const formatDate = (iso) =>
  iso ? iso.split("-").reverse().join("/") : "";

export function timeAgo(ms) {
  const mins = (Date.now() - ms) / 60000;
  const minutes = mins - (mins % 1);

  if (mins < 1) return "just now";
  if (mins < 60)
    return `${minutes} minute${minutes === 1 ? "" : "s"} ago`;

  const hrs = minutes / 60;
  const hours = hrs - (hrs % 1);

  if (mins < 1440)
    return `${hours} hour${hours === 1 ? "" : "s"} ago`;

  const dys = hours / 24;
  const days = dys - (dys % 1);

  return `${days} day${days === 1 ? "" : "s"} ago`;
}
export function selectTask(id) {
  selectedId = id;
  notify();
}

// only tasks with Extreme priority
export function getVitalTasks() {
  return tasks.filter((t) => t.priority === "Extreme");
}

function pickSelected(list) {
  return list.find((t) => t.id === selectedId) || list[0] || null;
}

// selected task among the Extreme ones (Vital Task page)
export function getSelectedTask() {
  return pickSelected(getVitalTasks());
}

// selected task among all tasks (My Task page)
export function getSelectedAnyTask() {
  return pickSelected(tasks);
}
export async function updateTask(id, changes) {
  await updateDoc(doc(db, "tasks", id), changes);
  tasks = tasks.map((t) => (t.id === id ? { ...t, ...changes } : t));
  notify();
}
export async function setTaskStatus(id, status) {
  const changes = {
    status,
    completedAt: status === "Completed" ? Date.now() : null,
  };

  await updateDoc(doc(db, "tasks", id), changes);
  tasks = tasks.map((t) => (t.id === id ? { ...t, ...changes } : t));
  notify();
}
export function selectCategory(name) {
  category = name;
  selectedId = null; // show the first task of the new category
  notify();
}

export function getCategory() {
  return category;
}

// tasks whose status matches the chosen category
export function getCategoryTasks() {
  return tasks.filter((t) => t.status === category);
}

export function getSelectedCategoryTask() {
  return pickSelected(getCategoryTasks());
}