import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Alert, Spinner } from 'react-bootstrap';
import TaskForm from './components/Abin_Shaji-TaskForm';
import TaskList from './components/Abin_Shaji-TaskList';
import { getAllTasks, deleteTask, updateTask } from './services/Abin_Shaji-api';

function App() {
  // State management
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('All');
  const [taskStats, setTaskStats] = useState({ pending: 0, completed: 0, total: 0 });

  /**
   * Fetch all tasks from the backend
   */
  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await getAllTasks();
      
      if (response.success) {
        setTasks(response.data);
        setTaskStats(response.statistics);
      } else {
        setError('Failed to load tasks');
      }
    } catch (err) {
      console.error('Error fetching tasks:', err);
      setError('Unable to connect to server. Please check if backend is running.');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Load tasks on component mount
   */
  useEffect(() => {
    fetchTasks();
  }, []);

  /**
   * Handle task deletion with confirmation
   * @param {string} id - Task ID to delete
   */
  const handleDelete = async (id) => {
    // Confirmation dialog
    const confirmDelete = window.confirm('Are you sure you want to delete this task?');
    
    if (!confirmDelete) return;

    try {
      const response = await deleteTask(id);
      
      if (response.success) {
        // Remove task from state
        setTasks(tasks.filter(task => task._id !== id));
        
        // Update statistics
        const deletedTask = tasks.find(task => task._id === id);
        if (deletedTask) {
          setTaskStats(prev => ({
            ...prev,
            [deletedTask.status.toLowerCase()]: prev[deletedTask.status.toLowerCase()] - 1,
            total: prev.total - 1
          }));
        }
      }
    } catch (err) {
      console.error('Error deleting task:', err);
      setError('Failed to delete task');
    }
  };

  /**
   * Handle task update (edit or toggle status)
   * @param {string} id - Task ID
   * @param {Object} updates - Updated task data
   */
  const handleUpdate = async (id, updates) => {
    try {
      const response = await updateTask(id, updates);
      
      if (response.success) {
        // Update task in state
        setTasks(tasks.map(task => 
          task._id === id ? response.data : task
        ));
        
        // Refresh to update statistics
        fetchTasks();
      }
    } catch (err) {
      console.error('Error updating task:', err);
      setError('Failed to update task');
    }
  };

  /**
   * Handle new task creation
   * @param {Object} newTask - New task object
   */
  const handleTaskAdded = (newTask) => {
    setTasks([newTask, ...tasks]);
    fetchTasks(); // Refresh to update statistics
  };

  /**
   * Filter tasks based on selected filter
   */
  const getFilteredTasks = () => {
    if (filter === 'All') return tasks;
    return tasks.filter(task => task.status === filter);
  };

  return (
    <div className="App">
      {/* Header */}
      <div className="app-header">
        <Container>
          <h1 className="text-center py-4">
            📝 Task Manager Application
          </h1>
          <p className="text-center text-muted">
            Manage your tasks efficiently with MERN Stack
          </p>
        </Container>
      </div>

      {/* Main Content */}
      <Container className="my-4">
        {/* Error Alert */}
        {error && (
          <Alert variant="danger" onClose={() => setError(null)} dismissible>
            {error}
          </Alert>
        )}

        {/* Task Statistics */}
        <Row className="mb-4">
          <Col md={12}>
            <div className="task-stats">
              <div className="stat-card total">
                <h3>{taskStats.total}</h3>
                <p>Total Tasks</p>
              </div>
              <div className="stat-card pending">
                <h3>{taskStats.pending}</h3>
                <p>Pending</p>
              </div>
              <div className="stat-card completed">
                <h3>{taskStats.completed}</h3>
                <p>Completed</p>
              </div>
            </div>
          </Col>
        </Row>

        {/* Task Form and List */}
        <Row>
          {/* Task Creation Form */}
          <Col md={4}>
            <TaskForm onTaskAdded={handleTaskAdded} />
          </Col>

          {/* Task List */}
          <Col md={8}>
            {loading ? (
              <div className="text-center py-5">
                <Spinner animation="border" variant="primary" />
                <p className="mt-3">Loading tasks...</p>
              </div>
            ) : (
              <TaskList
                tasks={getFilteredTasks()}
                onDelete={handleDelete}
                onUpdate={handleUpdate}
                filter={filter}
                onFilterChange={setFilter}
              />
            )}
          </Col>
        </Row>
      </Container>

      {/* Footer */}
      <footer className="app-footer mt-5">
        <Container>
          <p className="text-center text-muted py-3">
            &copy; 2025 Task Manager - Built with MERN Stack by Abin Shaji
          </p>
        </Container>
      </footer>
    </div>
  );
}

export default App;