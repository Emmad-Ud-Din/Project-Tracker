import React from 'react';
import { Draggable } from '@hello-pangea/dnd';

function TicketCard({ task, index, onDelete }) {
  return (
    <Draggable key={task._id} draggableId={task._id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className="task-card"
          style={{
            background: snapshot.isDragging ? '#e6f4ff' : 'white',
            padding: '12px',
            marginBottom: '8px',
            borderRadius: '6px',
            boxShadow: snapshot.isDragging ? '0 4px 12px rgba(0,0,0,0.15)' : '0 1px 3px rgba(0,0,0,0.08)',
            border: '1px solid #f0f0f0',
            position: 'relative',
            transition: 'box-shadow 0.15s ease',
            ...provided.draggableProps.style
          }}
        >
          <button
            aria-label="Delete ticket"
            onClick={() => onDelete(task._id)}
            style={{
              position: 'absolute',
              top: '10px',
              right: '10px',
              background: 'none',
              color: '#bfbfbf',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              padding: '2px 6px',
              fontSize: '16px',
              lineHeight: 1,
              fontWeight: 'bold'
            }}
            onMouseOver={e => e.currentTarget.style.color = '#ff4d4f'}
            onMouseOut={e => e.currentTarget.style.color = '#bfbfbf'}
          >
            ×
          </button>
          <h4 style={{ margin: '0 0 4px 0', paddingRight: '24px', fontSize: '14px', fontWeight: '500', color: '#262626' }}>{task.title}</h4>
          {task.description && <p style={{ fontSize: '13px', color: '#8c8c8c', margin: 0 }}>{task.description}</p>}
        </div>
      )}
    </Draggable>
  );
}

export default TicketCard;
