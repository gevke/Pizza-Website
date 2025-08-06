import React from 'react';

const ReviewForm = ({ onSubmit, onCancel }) => (
  <form onSubmit={onSubmit}>
    <div style={{ marginBottom: 8 }}>
      <label>Name: <input name="name" required /></label>
    </div>
    <div style={{ marginBottom: 8 }}>
      <label>Rating: <input name="rating" type="number" min="1" max="5" required /></label>
    </div>
    <div style={{ marginBottom: 8 }}>
      <label>Title: <input name="title" required /></label>
    </div>
    <div style={{ marginBottom: 8 }}>
      <label>Text: <textarea name="text" required /></label>
    </div>
    <button type="submit">Submit</button>
    <button type="button" onClick={onCancel} style={{ marginLeft: 8 }}>Cancel</button>
  </form>
);

export default ReviewForm;
