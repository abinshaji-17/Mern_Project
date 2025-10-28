const mongoose = require('mongoose');

/**
 * Task Schema Definition
 * Defines the structure of task documents in MongoDB
 */
const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Task title is required'],
      trim: true,
      minlength: [3, 'Title must be at least 3 characters long'],
      maxlength: [100, 'Title cannot exceed 100 characters']
    },
    
    description: {
      type: String,
      trim: true,
      maxlength: [500, 'Description cannot exceed 500 characters'],
      default: ''
    },
    
    status: {
      type: String,
      enum: {
        values: ['Pending', 'Completed'],
        message: 'Status must be either Pending or Completed'
      },
      default: 'Pending'
    },
    
    createdAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt fields
    collection: 'tasks' // Explicitly set collection name
  }
);

// Index for better query performance
taskSchema.index({ status: 1, createdAt: -1 });

/**
 * Instance method to toggle task status
 */
taskSchema.methods.toggleStatus = function() {
  this.status = this.status === 'Pending' ? 'Completed' : 'Pending';
  return this.save();
};

/**
 * Static method to get task count by status
 */
taskSchema.statics.getTaskCount = async function() {
  const pending = await this.countDocuments({ status: 'Pending' });
  const completed = await this.countDocuments({ status: 'Completed' });
  return { pending, completed, total: pending + completed };
};

// Create and export the Task model
const Task = mongoose.model('Task', taskSchema);

module.exports = Task;
