import React, { useState } from 'react';
import { Card, Form, Button, Alert } from 'react-bootstrap';
import { createTask } from '../services/Abin_Shaji-api';

function TaskForm({ onTaskAdded }) {
  // Form state
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'Pending'
  });
  
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  /**
   * Handle input changes
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear messages when user starts typing
    setError(null);
    setSuccess(false);
  };

  /**
   * Handle form submission
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.title.trim()) {
      setError('Task title is required');
      return;
    }

    if (formData.title.trim().length < 3) {
      setError('Task title must be at least 3 characters');
      return;
    }

    try {
      setSubmitting(true);
      setError(null);
      
      const response = await createTask(formData);
      
      if (response.success) {
        setSuccess(true);
        
        // Call parent callback to add task to list
        onTaskAdded(response.data);
        
        // Reset form
        setFormData({
          title: '',
          description: '',
          status: 'Pending'
        });
        
        // Clear success message after 3 seconds
        setTimeout(() => setSuccess(false), 3000);
      } else {
        setError(response.message || 'Failed to create task');
      }
    } catch (err) {
      console.error('Error creating task:', err);
      setError('Unable to create task. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Card className="task-form-card">
      <Card.Header className="bg-primary text-white">
        <h5 className="mb-0">➕ Add New Task</h5>
      </Card.Header>
      <Card.Body>
        {/* Success Message */}
        {success && (
          <Alert variant="success" className="mb-3">
            ✅ Task created successfully!
          </Alert>
        )}
        
        {/* Error Message */}
        {error && (
          <Alert variant="danger" className="mb-3">
            {error}
          </Alert>
        )}

        {/* Form */}
        <Form onSubmit={handleSubmit}>
          {/* Title Field */}
          <Form.Group className="mb-3">
            <Form.Label>
              Task Title <span className="text-danger">*</span>
            </Form.Label>
            <Form.Control
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter task title"
              maxLength={100}
              required
            />
            <Form.Text className="text-muted">
              {formData.title.length}/100 characters
            </Form.Text>
          </Form.Group>

          {/* Description Field */}
          <Form.Group className="mb-3">
            <Form.Label>Description (Optional)</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter task description"
              maxLength={500}
            />
            <Form.Text className="text-muted">
              {formData.description.length}/500 characters
            </Form.Text>
          </Form.Group>

          {/* Status Field */}
          <Form.Group className="mb-3">
            <Form.Label>Status</Form.Label>
            <Form.Select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="Pending">Pending</option>
              <option value="Completed">Completed</option>
            </Form.Select>
          </Form.Group>

          {/* Submit Button */}
          <Button
            variant="primary"
            type="submit"
            className="w-100"
            disabled={submitting}
          >
            {submitting ? 'Creating...' : 'Create Task'}
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
}

export default TaskForm;
