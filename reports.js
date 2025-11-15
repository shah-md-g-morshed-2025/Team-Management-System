// Reports Management Module
class ReportsManager {
  constructor() {
    this.setupReportsPage();
  }

  setupReportsPage() {
    this.renderReports();
  }

  renderReports() {
    const reportsTable = document.querySelector('.reports-table');
    if (!reportsTable) return;

    const table = reportsTable.querySelector('table tbody');
    if (table) {
      // Clear existing data rows but keep header
      const rows = table.querySelectorAll('tr');
      rows.forEach(row => row.remove());

      // Generate report data for each team
      const teams = app.getTeams();
      
      if (teams.length === 0) {
        table.innerHTML = '<tr><td colspan="4" style="text-align: center; color: #999;">No teams to report on. Create teams first.</td></tr>';
        return;
      }

      teams.forEach(team => {
        const report = app.getTeamReport(team.id);
        const row = document.createElement('tr');
        row.innerHTML = `
          <td>${report.team.createdDate}</td>
          <td>${this.escapeHtml(report.team.name)}</td>
          <td>${report.completedTasks} / ${report.taskCount}</td>
          <td>${report.productivity}%</td>
        `;
        table.appendChild(row);
      });
    }

    // Add summary section
    this.addReportsSummary(reportsTable);
  }

  addReportsSummary(reportsTable) {
    // Remove old summary if exists
    const oldSummary = reportsTable.querySelector('.report-summary');
    if (oldSummary) oldSummary.remove();

    const report = app.getOverallReport();

    const summaryDiv = document.createElement('div');
    summaryDiv.className = 'report-summary';
    summaryDiv.innerHTML = `
      <h3 style="margin-top: 30px;">Overall Summary</h3>
      <div class="summary-cards">
        <div class="summary-card">
          <span class="summary-label">Total Teams</span>
          <span class="summary-value">${report.totalTeams}</span>
        </div>
        <div class="summary-card">
          <span class="summary-label">Total Members</span>
          <span class="summary-value">${report.totalMembers}</span>
        </div>
        <div class="summary-card">
          <span class="summary-label">Total Tasks</span>
          <span class="summary-value">${report.totalTasks}</span>
        </div>
        <div class="summary-card">
          <span class="summary-label">Completed Tasks</span>
          <span class="summary-value">${report.completedTasks}</span>
        </div>
        <div class="summary-card">
          <span class="summary-label">Pending Tasks</span>
          <span class="summary-value">${report.pendingTasks}</span>
        </div>
        <div class="summary-card">
          <span class="summary-label">In Progress</span>
          <span class="summary-value">${report.inProgressTasks}</span>
        </div>
        <div class="summary-card">
          <span class="summary-label">Overall Productivity</span>
          <span class="summary-value">${report.overallProductivity}%</span>
        </div>
      </div>
    `;

    reportsTable.appendChild(summaryDiv);
  }

  escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}

// Initialize Reports Manager when page loads
document.addEventListener('DOMContentLoaded', () => {
  if (document.querySelector('.reports-table')) {
    new ReportsManager();
  }
});

// Add CSS styles for reports
const reportsStyle = document.createElement('style');
reportsStyle.textContent = `
  .report-summary {
    margin-top: 30px;
    padding: 20px;
    background-color: #f9f9f9;
    border-radius: 5px;
    border: 1px solid #ddd;
  }

  .summary-cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 15px;
    margin-top: 20px;
  }

  .summary-card {
    background-color: #213b56;
    color: #fff;
    padding: 20px;
    border-radius: 5px;
    text-align: center;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }

  .summary-label {
    display: block;
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 1px;
    margin-bottom: 10px;
    opacity: 0.9;
  }

  .summary-value {
    display: block;
    font-size: 32px;
    font-weight: bold;
  }

  .summary-card:nth-child(1) {
    background-color: #2196F3;
  }

  .summary-card:nth-child(2) {
    background-color: #4CAF50;
  }

  .summary-card:nth-child(3) {
    background-color: #FF9800;
  }

  .summary-card:nth-child(4) {
    background-color: #9C27B0;
  }

  .summary-card:nth-child(5) {
    background-color: #F44336;
  }

  .summary-card:nth-child(6) {
    background-color: #00BCD4;
  }

  .summary-card:nth-child(7) {
    background-color: #8BC34A;
  }
`;
document.head.appendChild(reportsStyle);
