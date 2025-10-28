import React, { useState } from 'react';
import { Card, Button, Form, Badge } from 'react-bootstrap';
import { FaEdit, FaTrash, FaSave, FaTimes, FaCheck } from 'react-icons/fa';

function TaskItem({ task, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    title: task.title,
    description: task.description,
    status: task.status
  });

  /**
   * Handle edit mode toggle
   */
  const handleEditToggle = () => {
    if (isEditing) {
      // Reset to original values if canceling
      setEditData({
        title: task.title,
        description: task.description,
        status: task.status
      });
    }
    setIsEditing(!isEditing);
  };

  /**
   * Handle save changes
   */
  const handleSave = () => {
    // Validation
    if (!editData.title.trim()) {
      alert('Task title cannot be empty');
      return;
    }

    // Update task
    onUpdate(task._id, editData);
    setIsEditing(false);
  };

  /**
   * Handle input changes
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  /**
   * Toggle task status
   */
  const handleToggleStatus = () => {
    const newStatus = task.status === 'Pending' ? 'Completed' : 'Pending';
    onUpdate(task._id, { status: newStatus });
  };

  /**
   * Format date
   */
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <Card className={`task-item mb-3 ${task.status === 'Completed' ? 'completed' : ''}`}>
      <Card.Body>
        {isEditing ? (
          // Edit Mode
          <div className="edit-mode">
            <Form.Group className="mb-2">
              <Form.Label>Title</Form.Label>
              <Form.Control
                type="text"
                name="title"
                value={editData.title}
                onChange={handleChange}
                maxLength={100}
              />
            </Form.Group>

            <Form.Group className="mb-2">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={2}
                name="description"
                value={editData.description}
                onChange={handleChange}
                maxLength={500}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Status</Form.Label>
              <Form.Select
                name="status"
                value={editData.status}
                onChange={handleChange}
              >
                <option value="Pending">Pending</option>
                <option value="Completed">Completed</option>
              </Form.Select>
            </Form.Group>

            <div className="d-flex gap-2">
              <Button
                variant="success"
                size="sm"
                onClick={handleSave}
              >
                <FaSave /> Save
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={handleEditToggle}
              >
                <FaTimes /> Cancel
              </Button>
            </div>
          </div>
        ) : (
          // View Mode
          <div className="view-mode">
            <div className="d-flex justify-content-between align-items-start mb-2">
              <h5 className="task-title mb-0">
                {task.title}
              </h5>
              <Badge bg={task.status === 'Pending' ? 'warning' : 'success'}>
                {task.status}
              </Badge>
            </div>

            {task.description && (
              <p className="task-description text-muted">
                {task.description}
              </p>
            )}

            <div className="task-meta">
              <small className="text-muted">
                Created: {formatDate(task.createdAt)}
              </small>
            </div>

            <div className="task-actions mt-3">
              <Button
                variant={task.status === 'Pending' ? 'success' : 'warning'}
                size="sm"
                onClick={handleToggleStatus}
                className="me-2"
              >
                <FaCheck /> {task.status === 'Pending' ? 'Mark Complete' : 'Mark Pending'}
              </Button>
              
              <Button
                variant="primary"
                size="sm"
                onClick={handleEditToggle}
                className="me-2"
              >
                <FaEdit /> Edit
              </Button>
              
              <Button
                variant="danger"
                size="sm"
                onClick={() => onDelete(task._id)}
              >
                <FaTrash /> Delete
              </Button>
            </div>
          </div>
        )}
      </Card.Body>
    </Card>
  );
}

export default TaskItem;
