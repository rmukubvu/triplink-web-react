# Scheduled Reports Component

This document describes the ScheduledReports component created to support task 3.4 in WEB_FEATURES_TASKS.md - "Add scheduled report generation and email delivery".

## Files Created

### 1. Main Component
- `/src/pages/dashboard/ScheduledReports.tsx` - The main scheduled reports management component
- `/src/pages/dashboard/ScheduledReports.css` - Custom styles for the component

### 2. Service Extensions
- Extended `/src/services/customReportsService.ts` with:
  - `getMockScheduledReports()` - Mock data for development
  - `getScheduleExecutions()` - Fetch execution history
  - `executeScheduleNow()` - Manual execution trigger
  - Updated `getScheduledReports()` to use mock data in development

### 3. Navigation Updates
- Updated `/src/App.tsx` to include the scheduled reports route
- Updated `/src/components/navigation/Sidebar.tsx` to include navigation link

### 4. Dependencies Added
- `date-fns` - For date/time formatting and manipulation

## Component Features

The ScheduledReports component provides comprehensive scheduled report management with the following features:

### 1. Schedule Management
- **List View**: Display all scheduled reports with status, frequency, and next run time
- **Filtering**: Filter by status (active, paused, error) and frequency
- **Search**: Search by report name or recipient email
- **Status Management**: Enable/disable schedules with toggle functionality

### 2. Schedule Creation & Editing
- **Report Selection**: Choose from available reports
- **Frequency Options**: Daily, Weekly, Monthly, Quarterly, Yearly, or Custom (Cron)
- **Timezone Support**: Multiple timezone options
- **Date Range**: Start date and optional end date configuration
- **Recipient Management**: Add multiple email recipients with names

### 3. Delivery Configuration
- **Export Formats**: PDF, Excel, CSV support
- **Delivery Methods**: Email or download link
- **Email Templates**: Customizable subject and body with template variables
- **Template Variables**: Support for `{{reportName}}` dynamic substitution

### 4. Execution Management
- **Manual Execution**: "Run Now" functionality for immediate report generation
- **Execution History**: View past executions with status, duration, and error details
- **Status Monitoring**: Real-time status indicators (success, failed, running)
- **Performance Metrics**: Track execution time, record counts, and file sizes

### 5. User Interface
- **Bootstrap Integration**: Consistent with existing dashboard design
- **Responsive Design**: Mobile-friendly interface
- **Modal Dialogs**: Create/edit schedules in modal windows
- **Tabbed Interface**: Organized settings into Basic and Delivery tabs
- **Action Dropdowns**: Contextual actions for each scheduled report

## Usage Instructions

### Accessing the Component
Navigate to `/dashboard/scheduled-reports` to access the scheduled reports management interface.

### Creating a Scheduled Report
1. Click the "Schedule Report" button
2. Select a report from the dropdown
3. Configure frequency and timezone settings
4. Add recipient email addresses
5. Choose export format and delivery method
6. Customize email subject and body (if using email delivery)
7. Click "Create Schedule" to save

### Managing Existing Schedules
- **Edit**: Click Actions → Edit to modify schedule settings
- **Pause/Resume**: Click Actions → Pause/Resume to control execution
- **Run Now**: Click Actions → Run Now for immediate execution
- **View History**: Click Actions → View History to see execution logs
- **Delete**: Click Actions → Delete to remove the schedule

## API Integration

The component integrates with the existing `customReportsService` and expects the following endpoints:

- `GET /api/scheduled-reports` - List all scheduled reports
- `POST /api/reports/{reportId}/schedule` - Create new schedule
- `PUT /api/scheduled-reports/{scheduleId}` - Update existing schedule
- `DELETE /api/scheduled-reports/{scheduleId}` - Delete schedule
- `GET /api/scheduled-reports/{scheduleId}/executions` - Get execution history
- `POST /api/scheduled-reports/{scheduleId}/execute` - Manual execution

## Mock Data

For development purposes, the component includes comprehensive mock data showing:
- 3 sample scheduled reports with different statuses and configurations
- Execution history with success and failure examples
- Various frequency types and delivery methods

## Styling

Custom CSS provides:
- Consistent styling with the dashboard theme
- Status indicators with color coding
- Responsive table layout
- Modal dialog styling
- Form input enhancements

## Dependencies

The component relies on the following existing dependencies:
- `react-bootstrap` - UI components
- `react-icons/fa` - Font Awesome icons
- `date-fns` - Date formatting
- `react-toastify` - Notifications
- Existing type definitions from `customReports.ts`

## Future Enhancements

Potential improvements for future versions:
1. **Advanced Scheduling**: More complex cron expressions with visual builder
2. **Conditional Execution**: Skip execution if no data or based on conditions
3. **Report Bursting**: Send different portions to different recipients
4. **Distribution Lists**: Manage recipient groups
5. **Execution Queuing**: Better handling of concurrent executions
6. **Notification Preferences**: SMS, Slack, Teams integration
7. **Report Thumbnails**: Preview images in the schedule list
8. **Performance Analytics**: Execution time trends and optimization suggestions

## Notes

- The component follows the existing codebase patterns and conventions
- All TypeScript interfaces are properly defined
- Error handling is implemented with user-friendly messages
- The component is fully accessible and keyboard navigable
- Mock data is used for development testing