const express = require('express');
const router = express.Router();
const {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask
} = require('../controllers/Abin_Shaji-taskController');

/**
 * Route: /api/tasks
 * Methods: GET, POST
 */
router.route('/')
  .get(getAllTasks)     // Get all tasks
  .post(createTask);    // Create a new task

/**
 * Route: /api/tasks/:id
 * Methods: GET, PUT, DELETE
 */
router.route('/:id')
  .get(getTaskById)     // Get single task by ID
  .put(updateTask)      // Update task by ID
  .delete(deleteTask);  // Delete task by ID

module.exports = router;
