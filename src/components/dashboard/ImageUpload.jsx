import { useState } from "react";

export default function ImageUpload({ initial = "" }) {
  const [preview, setPreview] = useState(initial);
  const [dragging, setDragging] = useState(false);

  const showPreview = (file) => {
    setPreview(
      file && file.type.startsWith("image/") ? URL.createObjectURL(file) : initial
    );
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);

    const input = e.currentTarget.querySelector("input[type='file']");
    input.files = e.dataTransfer.files;

    if (input.files[0] && !input.files[0].type.startsWith("image/")) {
      input.value = ""; // not a picture
    }
    showPreview(input.files[0]);
  };

  return (
    <div>
      <span className="atd__label">Upload Image</span>

      <div
        className={dragging ? "atd__drop is-dragging" : "atd__drop"}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
      >
        {preview ? (
          <img className="atd__preview" src={preview} alt="Selected" />
        ) : (
          <>
            <img src="/browse-img.png" alt="" width="56" height="56" />
            <p>Drag&amp;Drop files here</p>
            <p>or</p>
          </>
        )}

        <label className="atd__browse">
          Browse
          <input
            type="file"
            name="image"
            accept="image/*"
            hidden
            onChange={(e) => showPreview(e.target.files[0])}
          />
        </label>
      </div>
    </div>
  );
}