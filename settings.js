// Settings Management Module
class SettingsManager {
  constructor() {
    this.setupSettingsPage();
  }

  setupSettingsPage() {
    this.setupThemeSelector();
    this.setupNotificationsCheckbox();
    this.setupLogoutButton();
    this.setupReportSection();
  }

  setupThemeSelector() {
    const themeSelector = document.getElementById('theme');
    if (themeSelector) {
      // Set current theme
      themeSelector.value = app.currentTheme;

      themeSelector.addEventListener('change', (e) => {
        const selectedTheme = e.target.value;
        app.setTheme(selectedTheme);
        app.notify(`Theme changed to ${selectedTheme} mode!`);
      });
    }
  }

  setupNotificationsCheckbox() {
    const notificationsCheckbox = document.getElementById('notifications');
    if (notificationsCheckbox) {
      notificationsCheckbox.checked = app.notificationsEnabled;

      notificationsCheckbox.addEventListener('change', (e) => {
        app.notificationsEnabled = e.target.checked;
        app.saveToStorage('notifications', app.notificationsEnabled);
        
        if (app.notificationsEnabled) {
          app.notify('Notifications enabled!');
          
          // Request permission for browser notifications
          if ('Notification' in window && Notification.permission === 'default') {
            Notification.requestPermission();
          }
        } else {
          alert('Notifications disabled');
        }
      });
    }
  }

  setupLogoutButton() {
    const logoutBtn = document.querySelector('.logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => this.logout());
    }
  }

  setupReportSection() {
    const settingsSection = document.querySelector('.settings');
    if (settingsSection) {
      // Add reports section
      const reportsDiv = document.createElement('div');
      reportsDiv.className = 'settings-reports';
      reportsDiv.innerHTML = `
        <h3>System Reports</h3>
        <button class="btn-report" id="view-overall-report">View Overall Report</button>
        <button class="btn-report" id="export-data">Export Data as JSON</button>
        <button class="btn-report" id="clear-data">Clear All Data</button>
        <div id="report-content" class="report-content"></div>
      `;

      settingsSection.appendChild(reportsDiv);

      // Setup report buttons
      document.getElementById('view-overall-report').addEventListener('click', () => this.viewOverallReport());
      document.getElementById('export-data').addEventListener('click', () => this.exportData());
      document.getElementById('clear-data').addEventListener('click', () => this.clearAllData());
    }
  }

  viewOverallReport() {
    const report = app.getOverallReport();
    const reportContent = document.getElementById('report-content');

    const reportHTML = `
      <div class="report">
        <h4>Overall System Report</h4>
        <table class="report-table">
          <tr>
            <th>Metric</th>
            <th>Value</th>
          </tr>
          <tr>
            <td>Total Teams</td>
            <td>${report.totalTeams}</td>
          </tr>
          <tr>
            <td>Total Members</td>
            <td>${report.totalMembers}</td>
          </tr>
          <tr>
            <td>Total Tasks</td>
            <td>${report.totalTasks}</td>
          </tr>
          <tr>
            <td>Completed Tasks</td>
            <td>${report.completedTasks}</td>
          </tr>
          <tr>
            <td>In Progress Tasks</td>
            <td>${report.inProgressTasks}</td>
          </tr>
          <tr>
            <td>Pending Tasks</td>
            <td>${report.pendingTasks}</td>
          </tr>
          <tr>
            <td>Overall Productivity</td>
            <td>${report.overallProductivity}%</td>
          </tr>
        </table>
      </div>
    `;

    reportContent.innerHTML = reportHTML;
  }

  exportData() {
    const data = {
      teams: app.teams,
      members: app.members,
      tasks: app.tasks,
      exportDate: new Date().toISOString(),
    };

    const dataStr = JSON.stringify(data, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `team_management_backup_${new Date().getTime()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    app.notify('Data exported successfully!');
  }

  clearAllData() {
    if (confirm('Are you sure you want to clear all data? This action cannot be undone. Consider exporting your data first.')) {
      if (confirm('Really? This will delete all teams, members, and tasks!')) {
        app.clearAllData();
      }
    }
  }

  logout() {
    if (confirm('Are you sure you want to logout?')) {
      app.notify('Logging out...');
      setTimeout(() => {
        window.location.href = 'home.html';
      }, 500);
    }
  }
}

// Initialize Settings Manager when page loads
document.addEventListener('DOMContentLoaded', () => {
  if (document.querySelector('.settings')) {
    new SettingsManager();
  }
});

// Add CSS styles for report section
const settingsStyle = document.createElement('style');
settingsStyle.textContent = `
  .settings-reports {
    margin-top: 40px;
    padding: 20px;
    background-color: #f9f9f9;
    border-radius: 5px;
    border: 1px solid #ddd;
  }

  .settings-reports h3 {
    margin-bottom: 20px;
    color: #213b56;
  }

  .btn-report {
    background-color: #213b56;
    color: #fff;
    padding: 10px 20px;
    margin: 10px 5px;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    transition: background-color 0.3s ease;
  }

  .btn-report:hover {
    background-color: #0056b3;
  }

  .report-content {
    margin-top: 20px;
  }

  .report {
    background-color: #fff;
    padding: 20px;
    border-radius: 5px;
    border: 1px solid #ddd;
  }

  .report h4 {
    margin-bottom: 15px;
    color: #213b56;
  }

  .report-table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 10px;
  }

  .report-table th, .report-table td {
    padding: 10px;
    text-align: left;
    border-bottom: 1px solid #ddd;
  }

  .report-table th {
    background-color: #f4f4f4;
    font-weight: bold;
  }

  .report-table tbody tr:nth-child(even) {
    background-color: #f9f9f9;
  }

  .setting-item {
    margin-bottom: 20px;
    padding: 15px;
    background-color: #f9f9f9;
    border-radius: 5px;
    border: 1px solid #ddd;
  }

  .setting-item label {
    display: block;
    margin-bottom: 8px;
    font-weight: 500;
    color: #333;
  }

  .setting-item select,
  .setting-item input[type="checkbox"] {
    padding: 8px 10px;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-size: 14px;
  }

  .setting-item input[type="checkbox"] {
    margin-right: 10px;
    cursor: pointer;
  }
`;
document.head.appendChild(settingsStyle);
