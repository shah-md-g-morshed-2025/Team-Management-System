// Team Management Module
class TeamManager {
  constructor() {
    this.setupTeamsPage();
  }

  setupTeamsPage() {
    const addTeamBtn = document.querySelector('.add-team-btn');
    if (addTeamBtn) {
      addTeamBtn.addEventListener('click', () => this.openAddTeamDialog());
    }
    
    this.renderTeams();
  }

  renderTeams() {
    const teamsList = document.querySelector('.teams ul');
    if (!teamsList) return;

    teamsList.innerHTML = '';
    const teams = app.getTeams();

    if (teams.length === 0) {
      teamsList.innerHTML = '<li style="text-align: center; color: #999;">No teams yet. Create one to get started!</li>';
      return;
    }

    teams.forEach(team => {
      const teamItem = document.createElement('li');
      teamItem.className = 'team-item';
      teamItem.innerHTML = `
        <div class="team-header">
          <span class="team-name">${this.escapeHtml(team.name)}</span>
          <span class="team-date">${team.createdDate}</span>
        </div>
        <div class="team-info">
          <span class="member-count">${team.members.length} members</span>
        </div>
        ${team.description ? `<p class="team-description">${this.escapeHtml(team.description)}</p>` : ''}
        <div class="team-actions">
          <button class="btn-small btn-view" data-team-id="${team.id}">View</button>
          <button class="btn-small btn-edit" data-team-id="${team.id}">Edit</button>
          <button class="btn-small btn-delete" data-team-id="${team.id}">Delete</button>
        </div>
      `;
      teamsList.appendChild(teamItem);
    });

    // Add event listeners to action buttons
    document.querySelectorAll('.btn-view').forEach(btn => {
      btn.addEventListener('click', (e) => this.viewTeam(e.target.dataset.teamId));
    });

    document.querySelectorAll('.btn-edit').forEach(btn => {
      btn.addEventListener('click', (e) => this.openEditTeamDialog(e.target.dataset.teamId));
    });

    document.querySelectorAll('.btn-delete').forEach(btn => {
      btn.addEventListener('click', (e) => {
        if (confirm('Are you sure you want to delete this team?')) {
          this.deleteTeam(e.target.dataset.teamId);
        }
      });
    });
  }

  openAddTeamDialog() {
    const teamName = prompt('Enter team name:');
    if (teamName === null) return;

    const teamDescription = prompt('Enter team description (optional):');
    
    if (app.addTeam(teamName)) {
      const team = app.teams[app.teams.length - 1];
      if (teamDescription) {
        app.editTeam(team.id, teamName, teamDescription);
      }
      this.renderTeams();
    }
  }

  openEditTeamDialog(teamId) {
    const team = app.getTeamById(parseInt(teamId));
    if (!team) return;

    const newName = prompt('Edit team name:', team.name);
    if (newName === null) return;

    const newDescription = prompt('Edit team description:', team.description || '');
    
    app.editTeam(team.id, newName, newDescription);
    this.renderTeams();
  }

  viewTeam(teamId) {
    const team = app.getTeamById(parseInt(teamId));
    if (!team) return;

    const members = app.getMembersByTeam(team.id);
    const tasks = app.getTasksByTeam(team.id);
    const report = app.getTeamReport(team.id);

    const infoMessage = `
Team: ${team.name}
Description: ${team.description || 'No description'}
Created: ${team.createdDate}
Members: ${members.length}
  ${members.map(m => `- ${app.getMemberById(m).name}`).join('\n  ')}
Tasks: ${tasks.length}
  Total: ${tasks.length}
  Completed: ${report.completedTasks}
  In Progress: ${report.inProgressTasks}
  Pending: ${report.pendingTasks}
Productivity: ${report.productivity}%
    `;

    alert(infoMessage);
  }

  deleteTeam(teamId) {
    if (app.deleteTeam(parseInt(teamId))) {
      this.renderTeams();
    }
  }

  escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}

// Initialize Team Manager when page loads
document.addEventListener('DOMContentLoaded', () => {
  if (document.querySelector('.teams')) {
    new TeamManager();
  }
});
