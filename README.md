# Team Management System

A complete web-based Team Management System built with HTML, CSS, and JavaScript. This application allows you to manage teams, members, tasks, and generate reports efficiently.

## Features

### 1. **Team Management**
- Create, edit, and delete teams
- View team details and member count
- Track team productivity
- Add descriptions to teams

### 2. **Member Management**
- Add and manage team members
- Assign members to teams
- Set member roles and status
- View member details and task completion rates
- Track member join dates

### 3. **Task Management**
- Create, edit, and delete tasks
- Assign tasks to team members
- Set task priorities (High, Medium, Low)
- Update task status (Pending, In Progress, Completed, On Hold, Cancelled)
- Track task progress with percentage indicators
- Set due dates for tasks
- View task descriptions

### 4. **Reports & Analytics**
- Overall system productivity reports
- Team-specific reports
- Task completion statistics
- Team performance metrics
- Summary cards with key metrics

### 5. **Settings**
- Theme selector (Light/Dark mode)
- Enable/Disable notifications
- Export data as JSON backup
- Clear all data option
- System configuration

## Project Structure

```
Team Management System/
├── home.html                 # Home page
├── teams.html               # Teams management page
├── members.html             # Members management page
├── tasks.html               # Tasks management page
├── reports.html             # Reports and analytics page
├── settings.html            # Settings and preferences page
├── member_panel.html        # Member panel for task updates
├── styles.css               # Global styles
├── app.js                   # Core application logic
├── teams.js                 # Team management module
├── members.js               # Member management module
├── tasks.js                 # Task management module
├── settings.js              # Settings management module
├── reports.js               # Reports management module
└── [Image files]            # Background images
```

## Getting Started

### Requirements
- Any modern web browser (Chrome, Firefox, Safari, Edge)
- No server required - runs entirely in the browser

### Installation
1. Download or clone the project files
2. Open `home.html` in your web browser
3. The application will automatically load with demo data

### Usage

#### Creating a Team
1. Go to the Teams page
2. Click "Add Team" button
3. Enter the team name and description
4. The team will be created and stored locally

#### Adding Members
1. Go to the Members page
2. Click "Add Member" button
3. Enter member details (name, email, role, team)
4. Select the team to assign the member to

#### Creating Tasks
1. Go to the Tasks page
2. Click "Add Task" button
3. Enter task details:
   - Task name and description
   - Select a team
   - Assign to a member
   - Set priority and due date
4. Tasks will appear as cards on the page

#### Viewing Reports
1. Go to the Reports page
2. View team-specific task completion data
3. See overall system statistics
4. Monitor overall productivity

#### Adjusting Settings
1. Go to the Settings page
2. Select your preferred theme (Light/Dark)
3. Enable or disable notifications
4. Export your data as a JSON backup
5. View system reports

## Data Storage

All data is stored locally in your browser using **LocalStorage**. This means:
- Data persists between browser sessions
- No server is required
- No internet connection needed after first load
- Data is private and never sent to external servers

### Backing Up Data
- Use the "Export Data as JSON" button in Settings
- This creates a downloadable JSON file with all your data
- Keep backups for safety

### Clearing Data
- Use the "Clear All Data" button in Settings (if needed)
- This will permanently delete all teams, members, and tasks
- Always export your data before clearing

## Keyboard Shortcuts

- Dialogs will appear as browser prompts for input
- Confirmations will be requested for destructive actions
- Navigation links in the header allow quick access to all pages

## Features in Detail

### Task Statuses
- **Pending**: Task is waiting to be started
- **In Progress**: Task is currently being worked on
- **Completed**: Task has been finished
- **On Hold**: Task is paused temporarily
- **Cancelled**: Task has been abandoned

### Priority Levels
- **High**: Urgent, needs immediate attention
- **Medium**: Important but not urgent
- **Low**: Can be done when time permits

### Member Status
- **Active**: Member is currently part of the team
- **Inactive**: Member is no longer active

### Notifications
- Browser notifications (if enabled)
- In-page toast notifications
- All actions generate notifications for confirmation

## Productivity Metrics

The system calculates productivity based on:
- Completed tasks / Total tasks × 100
- Team productivity reflects individual member performance
- Overall productivity shows system-wide task completion rate

## Customization

### Changing Colors
Edit `styles.css` to modify:
- Header color: `#213b56`
- Accent color: `#2196F3`
- Success color: `#4CAF50`
- Error color: `#F44336`

### Adding New Fields
Edit `app.js` to add properties to:
- Teams: Add new properties in `addTeam()` method
- Members: Add new properties in `addMember()` method
- Tasks: Add new properties in `addTask()` method

## Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Troubleshooting

### Data Not Saving
- Check if browser allows LocalStorage
- Clear cache and reload the page
- Try a different browser

### Export Not Working
- Ensure pop-ups are not blocked
- Check if browser allows downloads
- Verify JavaScript is enabled

### Dark Theme Not Applying
- Refresh the page
- Clear browser cache
- Check browser console for errors

## Future Enhancements

Potential features for future versions:
- User authentication and login
- Database backend for server storage
- Real-time collaboration
- Email notifications
- Team member permissions
- Gantt charts and timeline views
- File attachments to tasks
- Comments and discussions
- Mobile app version

## License

This project is open-source and free to use and modify.

## Support

For issues or questions:
1. Check the Troubleshooting section
2. Clear browser cache and reload
3. Export data before making major changes
4. Review browser console for error messages

## Version

**Team Management System v1.0**
- Initial release with core functionality
- Local storage based data persistence
- Full CRUD operations for teams, members, and tasks
- Comprehensive reporting and analytics

---

**Created**: 2025
**Last Updated**: November 15, 2025
