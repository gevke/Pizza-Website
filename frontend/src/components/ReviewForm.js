import React from 'react';

const ReviewForm = ({ onSubmit, onCancel }) => (
  <form
    onSubmit={onSubmit}
    style={{
      width: 420,
      maxWidth: '90vw',
      background: '#fff',
      borderRadius: 16,
      boxShadow: '0 8px 32px #0002',
      padding: '2.5em 2em 1.5em 2em',
      display: 'flex',
      flexDirection: 'column',
      fontSize: '1.1em',
      gap: 18,
      boxSizing: 'border-box',
    }}
  >
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <label style={{ fontWeight: 500, marginBottom: 2 }}>Name:
        <input
          name="name"
          required
          style={{
            width: '100%',
            padding: '0.7em',
            borderRadius: 8,
            border: '1px solid #ccc',
            marginTop: 4,
            fontSize: '1em',
            outline: 'none',
            boxSizing: 'border-box',
          }}
        />
      </label>
      <label style={{ fontWeight: 500, marginBottom: 2 }}>Rating:
        <input
          name="rating"
          type="number"
          min="1"
          max="5"
          required
          style={{
            width: '100%',
            padding: '0.7em',
            borderRadius: 8,
            border: '1px solid #ccc',
            marginTop: 4,
            fontSize: '1em',
            outline: 'none',
            boxSizing: 'border-box',
          }}
        />
      </label>
      <label style={{ fontWeight: 500, marginBottom: 2 }}>Title:
        <input
          name="title"
          required
          style={{
            width: '100%',
            padding: '0.7em',
            borderRadius: 8,
            border: '1px solid #ccc',
            marginTop: 4,
            fontSize: '1em',
            outline: 'none',
            boxSizing: 'border-box',
          }}
        />
      </label>
      <label style={{ fontWeight: 500, marginBottom: 2 }}>Text:
        <textarea
          name="text"
          required
          rows={4}
          style={{
            width: '100%',
            padding: '0.7em',
            borderRadius: 8,
            border: '1px solid #ccc',
            marginTop: 4,
            fontSize: '1em',
            outline: 'none',
            boxSizing: 'border-box',
            resize: 'vertical',
          }}
        />
      </label>
    </div>
    <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', marginTop: 16, gap: 16 }}>
      <button
        type="button"
        onClick={onCancel}
        style={{
          padding: '0.8em 2.2em',
          borderRadius: 8,
          border: 'none',
          background: '#eee',
          color: '#444',
          fontWeight: 600,
          fontSize: '1em',
          cursor: 'pointer',
          boxShadow: '0 2px 6px #0001',
          transition: 'background 0.2s',
        }}
      >
        Cancel
      </button>
      <button
        type="submit"
        style={{
          padding: '0.8em 2.2em',
          borderRadius: 8,
          border: 'none',
          background: '#ff5722',
          color: 'white',
          fontWeight: 600,
          fontSize: '1em',
          cursor: 'pointer',
          boxShadow: '0 2px 6px #0001',
          transition: 'background 0.2s',
        }}
      >
        Submit
      </button>
    </div>
  </form>
);

export default ReviewForm;
