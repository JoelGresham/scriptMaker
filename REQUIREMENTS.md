# Script Maker - Requirements Document

## Core Requirements

### 1. Web-Based Configuration Interface

**Purpose**: Provide a user-friendly interface to create and manage script configurations.

**Features**:
- Create new script configurations
- Edit existing configurations
- Delete configurations
- Export configurations as JSON
- Generate PowerShell scripts from configurations
- Create Windows desktop shortcuts

**Interface Elements**:
- Project name input
- Terminal tab configuration:
  - Working directory path
  - Command to execute
  - Add/remove tabs dynamically
- Chrome URL configuration:
  - URL input
  - Add/remove URLs dynamically
- Action buttons:
  - Save configuration
  - Generate script
  - Create desktop shortcut

### 2. Configuration Storage

**Format**: JSON files stored in `/configs` directory

**Schema**:
```json
{
  "name": "string",           // Project name (used for file naming)
  "terminal": {
    "tabs": [
      {
        "directory": "string", // Absolute Windows path
        "command": "string"    // Command to execute (optional)
      }
    ]
  },
  "chrome": {
    "urls": ["string"]        // Array of URLs to open
  }
}
```

### 3. PowerShell Script Generation

**Output**: `.ps1` files in `/scripts` directory

**Script Behavior**:
1. Launch Windows Terminal with multiple tabs
   - Each tab navigates to specified directory
   - Each tab executes specified command (if provided)
   - All tabs open in a single Windows Terminal window
2. Wait for terminal commands to initialize
3. Launch Chrome with specified URLs
   - Uses default Chrome profile
   - Opens all URLs as tabs in a single window

**Technical Approach**:
- Use `wt.exe` (Windows Terminal) command-line arguments
- Use `Start-Process` for Chrome with URL list
- Include error handling and logging

### 4. Desktop Shortcut Creation

**Location**: Windows Desktop (`%USERPROFILE%\Desktop`)

**Shortcut Properties**:
- Name: `[ProjectName].lnk`
- Target: PowerShell script path
- Icon: Windows Terminal or custom icon
- Run as: Normal window

**Creation Method**:
- Use PowerShell `WScript.Shell` COM object
- Or use Node.js `windows-shortcuts` package from server

### 5. Web Server

**Technology**: Node.js with Express

**Port**: 3000 (configurable)

**Endpoints**:
- `GET /` - Serve web UI
- `GET /api/configs` - List all configurations
- `GET /api/configs/:name` - Get specific configuration
- `POST /api/configs` - Save/update configuration
- `DELETE /api/configs/:name` - Delete configuration
- `POST /api/generate/:name` - Generate PowerShell script
- `POST /api/shortcut/:name` - Create desktop shortcut

**Static Files**: Serve from `/public` directory

## Technical Constraints

1. **Platform**: Windows 11
2. **Terminal**: Windows Terminal (PowerShell profile)
3. **Browser**: Google Chrome (default profile)
4. **Script Language**: PowerShell (.ps1)
5. **WSL Integration**: Server runs in WSL, scripts execute in Windows

## Launch Order Requirements

1. **Phase 1**: Launch Windows Terminal with all tabs
   - All terminal tabs should open simultaneously
   - Commands execute in each respective tab

2. **Phase 2**: Launch Chrome (after terminal initialization)
   - Optional delay (e.g., 2-3 seconds) to ensure terminal is ready
   - All URLs open in one Chrome window

## Future Enhancements (Not in Scope for MVP)

- Support for additional applications (VS Code, Slack, etc.)
- Custom launch delays per application
- Script scheduling/automation
- Template configurations
- Import/export of multiple configs
- Script execution logging/monitoring
- Custom icons per project

## Success Criteria

1. User can create a script configuration via web UI
2. Configuration is saved as JSON in `/configs` directory
3. PowerShell script is generated in `/scripts` directory
4. Desktop shortcut is created on Windows desktop
5. Clicking shortcut launches all configured applications correctly
6. Terminal tabs open in correct directories with correct commands
7. Chrome opens with all specified URLs

## User Workflow

1. Start Script Maker web server
2. Navigate to `http://localhost:3000` in browser
3. Fill out configuration form:
   - Enter project name (e.g., "makeforme")
   - Add terminal tabs with directories and commands
   - Add Chrome URLs
4. Click "Save Configuration"
5. Click "Generate Script"
6. Click "Create Desktop Shortcut"
7. Close Script Maker
8. Double-click desktop shortcut to launch project environment
