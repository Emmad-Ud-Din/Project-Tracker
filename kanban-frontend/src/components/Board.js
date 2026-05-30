import React from 'react';
import { DragDropContext } from '@hello-pangea/dnd';
import Column from './Column';

const STATUSES = ['To Do', 'In Progress', 'Done'];

function Board({ tickets, onDragEnd, onDelete }) {
  const getTicketsByStatus = (status) => tickets.filter(t => t.status === status);

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div style={{ display: 'flex', gap: '16px', height: '100%', alignItems: 'flex-start' }}>
        {STATUSES.map(status => (
          <Column
            key={status}
            title={status}
            tasks={getTicketsByStatus(status)}
            onDelete={onDelete}
          />
        ))}
      </div>
    </DragDropContext>
  );
}

export default Board;
