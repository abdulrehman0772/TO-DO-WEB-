import { useState } from "react";
import PriorityPicker from "./PriorityPicker";
import ImageUpload from "./ImageUpload";
import { addTask } from "../../tasks";
import { resizeImage } from "../../imageUtils";
import "./AddTaskDialog.css";

export default function AddTaskDialog({ onClose }) {
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData(e.currentTarget);
    const title = data.get("title").trim();
    const date = data.get("date");
    const priority = data.get("priority");
    const description = data.get("description").trim();
    const file = data.get("image");

    if (!title || !date || !priority) {
      setError("Please enter a title, a date and a priority.");
      return;
    }

    try {
      setSaving(true);
      setError("");
      const image = file && file.size > 0 ? await resizeImage(file) : "";
      await addTask({ title, date, priority, description, image });
      onClose();
    } catch (err) {
      console.error(err);
      setError(`Could not save the task (${err.code || "error"}).`);
      setSaving(false);
    }
  };

  return (
    <div className="atd__overlay" onClick={onClose}>
      <div
        className="atd"
        role="dialog"
        aria-modal="true"
        aria-labelledby="atd-heading"
        onClick={(e) => e.stopPropagation()}
      >
       <form onSubmit={handleSubmit} noValidate>
          <div className="atd__top">
            <h2 className="atd__title" id="atd-heading">Add New Task</h2>
            <button className="atd__back" type="button" onClick={onClose}>
              Go Back
            </button>
          </div>

          <div className="atd__box">
            <div className="atd__field">
              <label className="atd__label" htmlFor="atd-title">Title</label>
              <input className="atd__input" id="atd-title" name="title" type="text" />
            </div>

            <div className="atd__field">
  <label className="atd__label" htmlFor="atd-date">Date</label>
  <div className="atd__date">
    <input className="atd__input" id="atd-date" name="date" type="date" required />
    <img src="/calendar-dialog.png" alt="" width="20" height="20" />
  </div>
</div>

            <PriorityPicker />

            <div className="atd__lower">
              <div>
                <label className="atd__label" htmlFor="atd-desc">Task Description</label>
                <textarea
                  className="atd__textarea"
                  id="atd-desc"
                  name="description"
                  placeholder="Start writing here....."
                />
              </div>
              <ImageUpload />
            </div>
          </div>

          {error && <p className="atd__error" role="alert">{error}</p>}

          <button className="atd__done" type="submit" disabled={saving}>
            {saving ? "Saving..." : "Done"}
            
          </button>
        </form>
      </div>
    </div>
  );
}