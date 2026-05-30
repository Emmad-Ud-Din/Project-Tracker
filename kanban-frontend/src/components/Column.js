import React from 'react';
import { Droppable } from '@hello-pangea/dnd';
import TicketCard from './TicketCard';

const COLUMN_COLORS = {
  'To Do': { header: '#f5f5f5', accent: '#8c8c8c' },
  'In Progress': { header: '#e6f4ff', accent: '#1976d2' },
  'Done': { header: '#f6ffed', accent: '#52c41a' }
}

function Column({ title, tasks, onDelete }) {
  const colors = COLUMN_COLORS[title] || { header: '#f5f5f5', accent: '#8c8c8c' }

  return (
    <div style={{ background: 'white', borderRadius: '8px', flex: 1, minWidth: '220px', display: 'flex', flexDirection: 'column', boxShadow: '0 1px 4px rgba(0,0,0,0.08)', overflow: 'hidden' }}>
      <div style={{ background: colors.header, padding: '12px 16px', borderBottom: `3px solid ${colors.accent}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ margin: 0, fontSize: '14px', fontWeight: '600', color: '#333', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{title}</h2>
        <span style={{ background: colors.accent, color: 'white', borderRadius: '12px', padding: '1px 8px', fontSize: '12px', fontWeight: '600' }}>{tasks.length}</span>
      </div>
      <Droppable droppableId={title}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            style={{
              minHeight: '200px',
              flexGrow: 1,
              padding: '12px',
              background: snapshot.isDraggingOver ? '#f0f7ff' : 'transparent',
              transition: 'background 0.15s ease'
            }}
          >
            {tasks.map((task, index) => (
              <TicketCard key={task._id} task={task} index={index} onDelete={onDelete} />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
}

export default Column;
