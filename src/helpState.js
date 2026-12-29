import { helpTopics } from "./data/helpData";

let selectedId = helpTopics[0].id;
const refreshers = new Set();

export function watchHelp(setTick) {
  refreshers.add(setTick);
}

export function selectTopic(id) {
  selectedId = id;
  refreshers.forEach((refresh) => refresh((n) => n + 1));
}

export function getSelectedTopic() {
  return helpTopics.find((t) => t.id === selectedId) || helpTopics[0];
}