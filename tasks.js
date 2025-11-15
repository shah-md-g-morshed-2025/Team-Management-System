// Task Management Module
class TaskManager {
  constructor() {
    this.setupTasksPage();
  }

  setupTasksPage() {
    const addTaskBtn = document.querySelector('.add-task-btn');
    if (addTaskBtn) {
      addTaskBtn.addEventListener('click', () => this.openAddTaskDialog());
    }
    
    this.renderTasks();
  }

  renderTasks() {
    const tasksContainer = document.querySelector('.tasks');
    if (!tasksContainer) return;

    tasksContainer.innerHTML = '';
    const tasks = app.getTasks();

    if (tasks.length === 0) {
      tasksContainer.innerHTML = '<div style="text-align: center; color: #999; padding: 40px;">No tasks yet. Create one to get started!</div>';
      return;
    }

    tasks.forEach(task => {
      const assignedMember = task.assignedTo ? app.getMemberById(task.assignedTo) : null;
      const taskCard = document.createElement('div');
      taskCard.className = `task-card task-${task.status.toLowerCase().replace(' ', '-')}`;
      
      const statusColor = this.getStatusColor(task.status);
      
      taskCard.innerHTML = `
        <div class="task-header">
          <h4 class="task-title">${this.escapeHtml(task.name)}</h4>
          <span class="task-status" style="background-color: ${statusColor};">${task.status}</span>
        </div>
        <div class="task-description">
          ${task.description ? `<p>${this.escapeHtml(task.description)}</p>` : '<p style="color: #999;">No description</p>'}
        </div>
        <div class="task-meta">
          <div class="task-meta-row">
            <span class="label">Priority:</span>
            <span class="priority priority-${task.priority.toLowerCase()}">${task.priority}</span>
          </div>
          <div class="task-meta-row">
            <span class="label">Assigned to:</span>
            <span>${assignedMember ? this.escapeHtml(assignedMember.name) : 'Unassigned'}</span>
          </div>
          <div class="task-meta-row">
            <span class="label">Due Date:</span>
            <span>${task.dueDate || 'No due date'}</span>
          </div>
          <div class="task-meta-row">
            <span class="label">Progress:</span>
            <div class="progress-bar">
              <div class="progress-fill" style="width: ${task.progress}%">${task.progress}%</div>
            </div>
          </div>
        </div>
        <div class="task-actions">
          <button class="btn-small btn-view" data-task-id="${task.id}">View</button>
          <button class="btn-small btn-edit" data-task-id="${task.id}">Edit</button>
          <button class="btn-small btn-progress" data-task-id="${task.id}">Update Progress</button>
          <button class="btn-small btn-status" data-task-id="${task.id}">Update Status</button>
          <button class="btn-small btn-delete" data-task-id="${task.id}">Delete</button>
        </div>
      `;
      tasksContainer.appendChild(taskCard);
    });

    // Add event listeners to action buttons
    document.querySelectorAll('.btn-view').forEach(btn => {
      btn.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-view')) {
          this.viewTask(e.target.dataset.taskId);
        }
      });
    });

    document.querySelectorAll('.btn-edit').forEach(btn => {
      btn.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-edit')) {
          this.openEditTaskDialog(e.target.dataset.taskId);
        }
      });
    });

    document.querySelectorAll('.btn-progress').forEach(btn => {
      btn.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-progress')) {
          this.updateTaskProgress(e.target.dataset.taskId);
        }
      });
    });

    document.querySelectorAll('.btn-status').forEach(btn => {
      btn.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-status')) {
          this.updateTaskStatus(e.target.dataset.taskId);
        }
      });
    });

    document.querySelectorAll('.btn-delete').forEach(btn => {
      btn.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-delete')) {
          const taskId = e.target.dataset.taskId;
          if (confirm('Are you sure you want to delete this task?')) {
            this.deleteTask(taskId);
          }
        }
      });
    });
  }

  openAddTaskDialog() {
    const taskName = prompt('Enter task name:');
    if (taskName === null) return;

    const taskDescription = prompt('Enter task description (optional):');
    if (taskDescription === null) return;

    const teams = app.getTeams();
    let teamId = null;
    
    if (teams.length > 0) {
      const teamList = teams.map((t, i) => `${i + 1}. ${t.name}`).join('\n');
      const teamChoice = prompt(`Select team (or leave blank):\n${teamList}`);
      
      if (teamChoice) {
        const selectedTeam = teams[parseInt(teamChoice) - 1];
        if (selectedTeam) {
          teamId = selectedTeam.id;
        }
      }
    }

    const members = app.getMembers();
    let assignedTo = null;

    if (members.length > 0) {
      const memberList = members.map((m, i) => `${i + 1}. ${m.name}`).join('\n');
      const memberChoice = prompt(`Select assigned member (or leave blank):\n${memberList}`);
      
      if (memberChoice) {
        const selectedMember = members[parseInt(memberChoice) - 1];
        if (selectedMember) {
          assignedTo = selectedMember.id;
        }
      }
    }

    const dueDate = prompt('Enter due date (YYYY-MM-DD):');
    if (dueDate === null) return;

    const priorityChoice = prompt('Enter priority (High/Medium/Low):') || 'Medium';

    if (app.addTask(taskName, taskDescription, assignedTo, dueDate, priorityChoice, teamId)) {
      this.renderTasks();
    }
  }

  openEditTaskDialog(taskId) {
    const task = app.getTaskById(parseInt(taskId));
    if (!task) return;

    const newName = prompt('Edit task name:', task.name);
    if (newName === null) return;

    const newDescription = prompt('Edit task description:', task.description);
    if (newDescription === null) return;

    const newDueDate = prompt('Edit due date (YYYY-MM-DD):', task.dueDate);
    if (newDueDate === null) return;

    const newPriority = prompt('Edit priority (High/Medium/Low):', task.priority);
    if (newPriority === null) return;

    app.editTask(task.id, {
      name: newName,
      description: newDescription,
      dueDate: newDueDate,
      priority: newPriority,
    });

    this.renderTasks();
  }

  updateTaskProgress(taskId) {
    const task = app.getTaskById(parseInt(taskId));
    if (!task) return;

    const progressStr = prompt('Enter progress percentage (0-100):', task.progress);
    if (progressStr === null) return;

    const progress = parseInt(progressStr);
    if (isNaN(progress) || progress < 0 || progress > 100) {
      alert('Please enter a valid number between 0 and 100');
      return;
    }

    app.updateTaskProgress(task.id, progress);
    this.renderTasks();
  }

  updateTaskStatus(taskId) {
    const task = app.getTaskById(parseInt(taskId));
    if (!task) return;

    const statuses = ['Pending', 'In Progress', 'Completed', 'On Hold', 'Cancelled'];
    const statusList = statuses.map((s, i) => `${i + 1}. ${s}`).join('\n');
    const statusChoice = prompt(`Select new status:\n${statusList}`);
    
    if (statusChoice) {
      const selectedStatus = statuses[parseInt(statusChoice) - 1];
      if (selectedStatus) {
        app.updateTaskStatus(task.id, selectedStatus);
        this.renderTasks();
      }
    }
  }

  viewTask(taskId) {
    const task = app.getTaskById(parseInt(taskId));
    if (!task) return;

    const assignedMember = task.assignedTo ? app.getMemberById(task.assignedTo) : null;
    const team = task.teamId ? app.getTeamById(task.teamId) : null;

    const infoMessage = `
Task: ${task.name}
Description: ${task.description || 'No description'}
Status: ${task.status}
Priority: ${task.priority}
Progress: ${task.progress}%
Assigned to: ${assignedMember ? assignedMember.name : 'Unassigned'}
Team: ${team ? team.name : 'Not assigned'}
Due Date: ${task.dueDate || 'No due date'}
Created: ${task.createdDate}
${task.completedDate ? `Completed: ${task.completedDate}` : ''}
    `;

    alert(infoMessage);
  }

  deleteTask(taskId) {
    if (app.deleteTask(parseInt(taskId))) {
      this.renderTasks();
    }
  }

  getStatusColor(status) {
    const colors = {
      'pending': '#FFC107',
      'in progress': '#2196F3',
      'completed': '#4CAF50',
      'on hold': '#FF9800',
      'cancelled': '#F44336',
    };
    return colors[status.toLowerCase()] || '#999';
  }

  escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}

// Initialize Task Manager when page loads
document.addEventListener('DOMContentLoaded', () => {
  if (document.querySelector('.task-board')) {
    new TaskManager();
  }
});
