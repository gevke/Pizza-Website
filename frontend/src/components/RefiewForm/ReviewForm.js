import React from 'react';
import styles from './ReviewForm.module.css';

const ReviewForm = ({ onSubmit, onCancel }) => (
  <form
    onSubmit={onSubmit}
    className={styles.form}
  >
    <div className={styles.formGroup}>
      <label className={styles.label}>Name:
        <input
          name="name"
          required
          className={styles.input}
        />
      </label>
      <label className={styles.label}>Rating:
        <input
          name="rating"
          type="number"
          min="1"
          max="5"
          required
          className={styles.input}
        />
      </label>
      <label className={styles.label}>Title:
        <input
          name="title"
          required
          className={styles.input}
        />
      </label>
      <label className={styles.label}>Text:
        <textarea
          name="text"
          required
          rows={4}
          className={styles.textarea}
        />
      </label>
    </div>
    <div className={styles.buttonRow}>
      <button
        type="button"
        onClick={onCancel}
        className={styles.buttonCancel}
      >
        Cancel
      </button>
      <button
        type="submit"
        className={styles.buttonSubmit}
      >
        Submit
      </button>
    </div>
  </form>
);

export default ReviewForm;
