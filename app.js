// Team Management System - Main Application Logic
class TeamManagementSystem {
  constructor() {
    this.teams = this.loadFromStorage('teams') || [];
    this.members = this.loadFromStorage('members') || [];
    this.tasks = this.loadFromStorage('tasks') || [];
    this.teamIdCounter = this.loadFromStorage('teamIdCounter') || 1;
    this.memberIdCounter = this.loadFromStorage('memberIdCounter') || 1;
    this.taskIdCounter = this.loadFromStorage('taskIdCounter') || 1;
    this.currentTheme = this.loadFromStorage('theme') || 'light';
    this.notificationsEnabled = this.loadFromStorage('notifications') === true;
    
    this.init();
  }

  // Initialize the application
  init() {
    this.applyTheme();
    this.setupEventListeners();
    this.loadInitialData();
  }

  // Local Storage Methods
  saveToStorage(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
  }

  loadFromStorage(key) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
  }

  // Theme Management
  applyTheme() {
    const body = document.body;
    if (this.currentTheme === 'dark') {
      body.classList.add('dark-theme');
      body.classList.remove('light-theme');
    } else {
      body.classList.add('light-theme');
      body.classList.remove('dark-theme');
    }
  }

  setTheme(theme) {
    this.currentTheme = theme;
    this.saveToStorage('theme', theme);
    this.applyTheme();
  }

  // Team Management Methods
  addTeam(teamName) {
    if (!teamName || teamName.trim() === '') {
      alert('Please enter a team name');
      return false;
    }

    const newTeam = {
      id: this.teamIdCounter++,
      name: teamName.trim(),
      description: '',
      members: [],
      createdDate: new Date().toLocaleDateString(),
    };

    this.teams.push(newTeam);
    this.saveToStorage('teams', this.teams);
    this.saveToStorage('teamIdCounter', this.teamIdCounter);
    this.notify(`Team "${teamName}" created successfully!`);
    return newTeam;
  }

  editTeam(teamId, newName, newDescription) {
    const team = this.teams.find(t => t.id === teamId);
    if (team) {
      team.name = newName || team.name;
      team.description = newDescription || team.description;
      this.saveToStorage('teams', this.teams);
      this.notify(`Team "${newName}" updated successfully!`);
      return team;
    }
    return null;
  }

  deleteTeam(teamId) {
    const index = this.teams.findIndex(t => t.id === teamId);
    if (index > -1) {
      const teamName = this.teams[index].name;
      this.teams.splice(index, 1);
      this.saveToStorage('teams', this.teams);
      this.notify(`Team "${teamName}" deleted successfully!`);
      return true;
    }
    return false;
  }

  getTeams() {
    return this.teams;
  }

  getTeamById(teamId) {
    return this.teams.find(t => t.id === teamId);
  }

  // Member Management Methods
  addMember(memberName, email, role, teamId) {
    if (!memberName || memberName.trim() === '' || !email) {
      alert('Please enter member name and email');
      return false;
    }

    const newMember = {
      id: this.memberIdCounter++,
      name: memberName.trim(),
      email: email.trim(),
      role: role || 'Team Member',
      teamId: teamId,
      joinDate: new Date().toLocaleDateString(),
      status: 'Active',
    };

    this.members.push(newMember);
    
    // Add member to team
    if (teamId) {
      const team = this.getTeamById(teamId);
      if (team && !team.members.includes(newMember.id)) {
        team.members.push(newMember.id);
        this.saveToStorage('teams', this.teams);
      }
    }

    this.saveToStorage('members', this.members);
    this.saveToStorage('memberIdCounter', this.memberIdCounter);
    this.notify(`Member "${memberName}" added successfully!`);
    return newMember;
  }

  editMember(memberId, updates) {
    const member = this.members.find(m => m.id === memberId);
    if (member) {
      Object.assign(member, updates);
      this.saveToStorage('members', this.members);
      this.notify(`Member updated successfully!`);
      return member;
    }
    return null;
  }

  deleteMember(memberId) {
    const index = this.members.findIndex(m => m.id === memberId);
    if (index > -1) {
      const memberName = this.members[index].name;
      const member = this.members[index];
      
      // Remove from team
      if (member.teamId) {
        const team = this.getTeamById(member.teamId);
        if (team) {
          team.members = team.members.filter(id => id !== memberId);
          this.saveToStorage('teams', this.teams);
        }
      }

      this.members.splice(index, 1);
      this.saveToStorage('members', this.members);
      this.notify(`Member "${memberName}" deleted successfully!`);
      return true;
    }
    return false;
  }

  getMembers() {
    return this.members;
  }

  getMemberById(memberId) {
    return this.members.find(m => m.id === memberId);
  }

  getMembersByTeam(teamId) {
    return this.members.filter(m => m.teamId === teamId);
  }

  // Task Management Methods
  addTask(taskName, description, assignedTo, dueDate, priority, teamId) {
    if (!taskName || taskName.trim() === '') {
      alert('Please enter a task name');
      return false;
    }

    const newTask = {
      id: this.taskIdCounter++,
      name: taskName.trim(),
      description: description.trim(),
      assignedTo: assignedTo,
      dueDate: dueDate,
      priority: priority || 'Medium',
      status: 'Pending',
      teamId: teamId,
      createdDate: new Date().toLocaleDateString(),
      completedDate: null,
      progress: 0,
    };

    this.tasks.push(newTask);
    this.saveToStorage('tasks', this.tasks);
    this.saveToStorage('taskIdCounter', this.taskIdCounter);
    this.notify(`Task "${taskName}" created successfully!`);
    return newTask;
  }

  editTask(taskId, updates) {
    const task = this.tasks.find(t => t.id === taskId);
    if (task) {
      Object.assign(task, updates);
      this.saveToStorage('tasks', this.tasks);
      this.notify(`Task updated successfully!`);
      return task;
    }
    return null;
  }

  deleteTask(taskId) {
    const index = this.tasks.findIndex(t => t.id === taskId);
    if (index > -1) {
      const taskName = this.tasks[index].name;
      this.tasks.splice(index, 1);
      this.saveToStorage('tasks', this.tasks);
      this.notify(`Task "${taskName}" deleted successfully!`);
      return true;
    }
    return false;
  }

  updateTaskStatus(taskId, newStatus) {
    const task = this.tasks.find(t => t.id === taskId);
    if (task) {
      task.status = newStatus;
      if (newStatus === 'Completed') {
        task.completedDate = new Date().toLocaleDateString();
        task.progress = 100;
      }
      this.saveToStorage('tasks', this.tasks);
      this.notify(`Task status updated to ${newStatus}!`);
      return task;
    }
    return null;
  }

  updateTaskProgress(taskId, progress) {
    const task = this.tasks.find(t => t.id === taskId);
    if (task) {
      task.progress = Math.min(100, Math.max(0, progress));
      this.saveToStorage('tasks', this.tasks);
      return task;
    }
    return null;
  }

  getTasks() {
    return this.tasks;
  }

  getTaskById(taskId) {
    return this.tasks.find(t => t.id === taskId);
  }

  getTasksByTeam(teamId) {
    return this.tasks.filter(t => t.teamId === teamId);
  }

  getTasksByStatus(status) {
    return this.tasks.filter(t => t.status === status);
  }

  getTasksByMember(memberId) {
    return this.tasks.filter(t => t.assignedTo === memberId);
  }

  // Reports and Analytics
  getTeamReport(teamId) {
    const team = this.getTeamById(teamId);
    const teamMembers = this.getMembersByTeam(teamId);
    const teamTasks = this.getTasksByTeam(teamId);
    
    const completedTasks = teamTasks.filter(t => t.status === 'Completed').length;
    const pendingTasks = teamTasks.filter(t => t.status === 'Pending').length;
    const inProgressTasks = teamTasks.filter(t => t.status === 'In Progress').length;

    return {
      team: team,
      memberCount: teamMembers.length,
      taskCount: teamTasks.length,
      completedTasks: completedTasks,
      pendingTasks: pendingTasks,
      inProgressTasks: inProgressTasks,
      productivity: teamTasks.length > 0 ? Math.round((completedTasks / teamTasks.length) * 100) : 0,
    };
  }

  getOverallReport() {
    const totalTeams = this.teams.length;
    const totalMembers = this.members.length;
    const totalTasks = this.tasks.length;
    const completedTasks = this.tasks.filter(t => t.status === 'Completed').length;
    const overallProductivity = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

    return {
      totalTeams: totalTeams,
      totalMembers: totalMembers,
      totalTasks: totalTasks,
      completedTasks: completedTasks,
      pendingTasks: this.tasks.filter(t => t.status === 'Pending').length,
      inProgressTasks: this.tasks.filter(t => t.status === 'In Progress').length,
      overallProductivity: overallProductivity,
    };
  }

  // Notification System
  notify(message) {
    if (this.notificationsEnabled) {
      console.log(`[NOTIFICATION] ${message}`);
      
      // Show browser notification if permission granted
      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification('Team Management System', {
          body: message,
          icon: '📋',
        });
      }

      // Show in-page notification
      this.showInPageNotification(message);
    }
  }

  showInPageNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification-toast';
    notification.textContent = message;
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background-color: #4caf50;
      color: white;
      padding: 15px 20px;
      border-radius: 5px;
      box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
      z-index: 10000;
      animation: slideIn 0.3s ease-in-out;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
      notification.style.animation = 'slideOut 0.3s ease-in-out';
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  }

  // Event Listeners
  setupEventListeners() {
    // Setup global error handler
    window.addEventListener('error', (event) => {
      console.error('Application error:', event.error);
    });
  }

  // Load initial demo data
  loadInitialData() {
    if (this.teams.length === 0) {
      this.addTeam('Development Team');
      this.addTeam('Design Team');
      this.addTeam('Marketing Team');
    }

    if (this.members.length === 0) {
      this.addMember('John Doe', 'john@example.com', 'Team Lead', 1);
      this.addMember('Jane Smith', 'jane@example.com', 'Developer', 1);
      this.addMember('Bob Johnson', 'bob@example.com', 'Designer', 2);
      this.addMember('Alice Brown', 'alice@example.com', 'Manager', 3);
    }

    if (this.tasks.length === 0) {
      this.addTask('Setup Project', 'Initialize project structure', 1, '2025-12-20', 'High', 1);
      this.addTask('Create UI Design', 'Design user interface mockups', 3, '2025-12-25', 'High', 2);
      this.addTask('Marketing Campaign', 'Plan Q1 marketing strategy', 4, '2025-12-30', 'Medium', 3);
    }
  }

  // Utility Methods
  logout() {
    // Clear all data or perform logout actions
    alert('Logout successful!');
    window.location.href = 'home.html';
  }

  clearAllData() {
    if (confirm('Are you sure you want to clear all data? This action cannot be undone.')) {
      localStorage.clear();
      this.teams = [];
      this.members = [];
      this.tasks = [];
      this.teamIdCounter = 1;
      this.memberIdCounter = 1;
      this.taskIdCounter = 1;
      alert('All data cleared!');
      window.location.reload();
    }
  }
}

// Initialize the application
let app;

document.addEventListener('DOMContentLoaded', () => {
  app = new TeamManagementSystem();
});

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }

  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(400px);
      opacity: 0;
    }
  }

  .dark-theme {
    background-color: #1a1a1a;
    color: #f0f0f0;
  }

  .dark-theme header {
    background-color: #0d0d0d;
  }

  .dark-theme section {
    background-color: #2a2a2a;
    color: #f0f0f0;
  }

  .dark-theme nav ul li a:hover {
    background-color: #444;
  }

  .dark-theme table {
    background-color: #2a2a2a;
    color: #f0f0f0;
  }

  .dark-theme th, .dark-theme td {
    border-color: #444;
  }

  .dark-theme th {
    background-color: #333;
  }

  .dark-theme tbody tr:nth-child(even) {
    background-color: #333;
  }
`;
document.head.appendChild(style);

// Logout function
function handleLogout() {
  if (confirm('Are you sure you want to logout?')) {
    // Clear all local storage data
    localStorage.clear();
    // Redirect to home page
    window.location.href = 'home.html';
  }
}
