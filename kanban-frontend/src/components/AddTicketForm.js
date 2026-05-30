import React from 'react';

function AddTicketForm({ newTask, onChange, onSubmit, submitting }) {
  return (
    <div style={{ background: '#f8f9fa', padding: '16px', borderRadius: '8px', border: '1px solid #e8e8e8' }}>
      <h3 style={{ margin: '0 0 16px 0', fontSize: '15px', fontWeight: '600', color: '#333' }}>Create New Task</h3>
      <form onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <label htmlFor="task-title" style={{ fontSize: '13px', fontWeight: '500', color: '#555' }}>Title</label>
        <input
          id="task-title"
          type="text"
          placeholder="What needs to be done?"
          value={newTask.title}
          onChange={(e) => onChange({ ...newTask, title: e.target.value })}
          required
          style={{ padding: '8px 10px', borderRadius: '4px', border: '1px solid #d9d9d9', fontSize: '14px', outline: 'none' }}
        />
        <label htmlFor="task-description" style={{ fontSize: '13px', fontWeight: '500', color: '#555' }}>Description</label>
        <input
          id="task-description"
          type="text"
          placeholder="Optional details"
          value={newTask.description}
          onChange={(e) => onChange({ ...newTask, description: e.target.value })}
          style={{ padding: '8px 10px', borderRadius: '4px', border: '1px solid #d9d9d9', fontSize: '14px', outline: 'none' }}
        />
        <button
          type="submit"
          disabled={submitting}
          style={{ padding: '9px', marginTop: '4px', background: submitting ? '#90caf9' : '#1976d2', color: 'white', border: 'none', borderRadius: '4px', cursor: submitting ? 'not-allowed' : 'pointer', fontWeight: '500', fontSize: '14px' }}
        >
          {submitting ? 'Adding...' : '+ Add Task'}
        </button>
      </form>
    </div>
  );
}

export default AddTicketForm;
