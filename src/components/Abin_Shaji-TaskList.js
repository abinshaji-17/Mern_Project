import React from 'react';
import { Card, ButtonGroup, Button } from 'react-bootstrap';
import TaskItem from './Abin_Shaji-TaskItem';

function TaskList({ tasks, onDelete, onUpdate, filter, onFilterChange }) {
  return (
    <Card className="task-list-card">
      <Card.Header>
        <div className="d-flex justify-content-between align-items-center">
          <h5 className="mb-0">📋 Task List ({tasks.length})</h5>
          
          {/* Filter Buttons */}
          <ButtonGroup size="sm">
            <Button
              variant={filter === 'All' ? 'primary' : 'outline-primary'}
              onClick={() => onFilterChange('All')}
            >
              All
            </Button>
            <Button
              variant={filter === 'Pending' ? 'warning' : 'outline-warning'}
              onClick={() => onFilterChange('Pending')}
            >
              Pending
            </Button>
            <Button
              variant={filter === 'Completed' ? 'success' : 'outline-success'}
              onClick={() => onFilterChange('Completed')}
            >
              Completed
            </Button>
          </ButtonGroup>
        </div>
      </Card.Header>
      
      <Card.Body className="task-list-body">
        {tasks.length === 0 ? (
          <div className="text-center py-5 text-muted">
            <h3>📭</h3>
            <p>No tasks found</p>
            <small>Create a new task to get started!</small>
          </div>
        ) : (
          <div className="task-items">
            {tasks.map(task => (
              <TaskItem
                key={task._id}
                task={task}
                onDelete={onDelete}
                onUpdate={onUpdate}
              />
            ))}
          </div>
        )}
      </Card.Body>
    </Card>
  );
}

export default TaskList;
