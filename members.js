// Member Management Module
class MemberManager {
  constructor() {
    this.setupMembersPage();
  }

  setupMembersPage() {
    const addMemberBtn = document.querySelector('.add-member-btn');
    if (addMemberBtn) {
      addMemberBtn.addEventListener('click', () => this.openAddMemberDialog());
    }
    
    this.renderMembers();
  }

  renderMembers() {
    const membersList = document.querySelector('.members ul');
    if (!membersList) return;

    membersList.innerHTML = '';
    const members = app.getMembers();

    if (members.length === 0) {
      membersList.innerHTML = '<li style="text-align: center; color: #999;">No members yet. Add one to get started!</li>';
      return;
    }

    members.forEach(member => {
      const team = member.teamId ? app.getTeamById(member.teamId) : null;
      const memberItem = document.createElement('li');
      memberItem.className = 'member-item';
      memberItem.innerHTML = `
        <div class="member-header">
          <span class="member-name">${this.escapeHtml(member.name)}</span>
          <span class="member-role">${this.escapeHtml(member.role)}</span>
        </div>
        <div class="member-info">
          <span class="member-email">📧 ${this.escapeHtml(member.email)}</span>
          ${team ? `<span class="member-team">👥 ${this.escapeHtml(team.name)}</span>` : ''}
          <span class="member-status" data-status="${member.status.toLowerCase()}">${member.status}</span>
        </div>
        <div class="member-actions">
          <button class="btn-small btn-view" data-member-id="${member.id}">View</button>
          <button class="btn-small btn-edit" data-member-id="${member.id}">Edit</button>
          <button class="btn-small btn-delete" data-member-id="${member.id}">Delete</button>
        </div>
      `;
      membersList.appendChild(memberItem);
    });

    // Add event listeners to action buttons
    document.querySelectorAll('.btn-view').forEach(btn => {
      btn.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-view')) {
          this.viewMember(e.target.dataset.memberId);
        }
      });
    });

    document.querySelectorAll('.btn-edit').forEach(btn => {
      btn.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-edit')) {
          this.openEditMemberDialog(e.target.dataset.memberId);
        }
      });
    });

    document.querySelectorAll('.btn-delete').forEach(btn => {
      btn.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-delete')) {
          const memberId = e.target.dataset.memberId;
          if (confirm('Are you sure you want to delete this member?')) {
            this.deleteMember(memberId);
          }
        }
      });
    });
  }

  openAddMemberDialog() {
    const memberName = prompt('Enter member name:');
    if (memberName === null) return;

    const memberEmail = prompt('Enter member email:');
    if (memberEmail === null) return;

    const memberRole = prompt('Enter member role (e.g., Team Lead, Developer):') || 'Team Member';
    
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

    if (app.addMember(memberName, memberEmail, memberRole, teamId)) {
      this.renderMembers();
    }
  }

  openEditMemberDialog(memberId) {
    const member = app.getMemberById(parseInt(memberId));
    if (!member) return;

    const newName = prompt('Edit member name:', member.name);
    if (newName === null) return;

    const newEmail = prompt('Edit member email:', member.email);
    if (newEmail === null) return;

    const newRole = prompt('Edit member role:', member.role);
    if (newRole === null) return;

    const newStatus = prompt('Edit member status (Active/Inactive):', member.status);
    if (newStatus === null) return;

    app.editMember(member.id, {
      name: newName,
      email: newEmail,
      role: newRole,
      status: newStatus,
    });
    this.renderMembers();
  }

  viewMember(memberId) {
    const member = app.getMemberById(parseInt(memberId));
    if (!member) return;

    const team = member.teamId ? app.getTeamById(member.teamId) : null;
    const memberTasks = app.getTasksByMember(member.id);
    const completedTasks = memberTasks.filter(t => t.status === 'Completed').length;

    const infoMessage = `
Member: ${member.name}
Email: ${member.email}
Role: ${member.role}
Team: ${team ? team.name : 'Not assigned'}
Status: ${member.status}
Join Date: ${member.joinDate}
Assigned Tasks: ${memberTasks.length}
Completed Tasks: ${completedTasks}
Task Completion Rate: ${memberTasks.length > 0 ? Math.round((completedTasks / memberTasks.length) * 100) : 0}%
    `;

    alert(infoMessage);
  }

  deleteMember(memberId) {
    if (app.deleteMember(parseInt(memberId))) {
      this.renderMembers();
    }
  }

  escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}

// Initialize Member Manager when page loads
document.addEventListener('DOMContentLoaded', () => {
  if (document.querySelector('.members')) {
    new MemberManager();
  }
});
