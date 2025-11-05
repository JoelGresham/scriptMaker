# Script Maker - Task List

## Status Legend
- [ ] Pending
- [x] Completed
- [~] In Progress

## Phase 1: Project Setup & Documentation
- [x] Create README.md
- [x] Create REQUIREMENTS.md
- [x] Create TODO.md
- [ ] Set up project directory structure
- [ ] Initialize Node.js project with package.json

## Phase 2: Backend Development
- [ ] Create Express server
- [ ] Implement file system structure (configs/, scripts/ directories)
- [ ] Create API endpoints:
  - [ ] GET /api/configs - List all configurations
  - [ ] GET /api/configs/:name - Get specific configuration
  - [ ] POST /api/configs - Save/update configuration
  - [ ] DELETE /api/configs/:name - Delete configuration
  - [ ] POST /api/generate/:name - Generate PowerShell script
  - [ ] POST /api/shortcut/:name - Create desktop shortcut
- [ ] Implement PowerShell script generator
- [ ] Implement desktop shortcut creator

## Phase 3: Frontend Development
- [ ] Create HTML structure (index.html)
- [ ] Create CSS styling (style.css)
- [ ] Create JavaScript app logic (app.js)
- [ ] Implement configuration form:
  - [ ] Project name input
  - [ ] Terminal tabs configuration (add/remove)
  - [ ] Chrome URLs configuration (add/remove)
- [ ] Implement configuration management UI:
  - [ ] Load existing configurations
  - [ ] Save configuration
  - [ ] Generate script button
  - [ ] Create shortcut button
  - [ ] Delete configuration
- [ ] Add form validation
- [ ] Add user feedback (success/error messages)

## Phase 4: PowerShell Script Generation
- [ ] Research Windows Terminal command-line arguments
- [ ] Create PowerShell script template
- [ ] Implement multi-tab terminal launch logic
- [ ] Implement Chrome launch with multiple URLs
- [ ] Add error handling in generated scripts
- [ ] Test script execution from desktop shortcut

## Phase 5: Desktop Shortcut Creation
- [ ] Research Windows shortcut creation from WSL
- [ ] Implement shortcut creation logic
- [ ] Test shortcut creation on Windows desktop
- [ ] Add custom icon support (optional)

## Phase 6: Testing & Refinement
- [ ] Create test configuration for "makeforme" project
- [ ] Test complete workflow:
  - [ ] Create configuration via web UI
  - [ ] Save to JSON
  - [ ] Generate PowerShell script
  - [ ] Create desktop shortcut
  - [ ] Execute shortcut and verify all apps launch correctly
- [ ] Test edge cases:
  - [ ] Invalid paths
  - [ ] Missing commands
  - [ ] Empty configurations
- [ ] Add input validation and error messages

## Phase 7: Documentation & Polish
- [ ] Update README with installation instructions
- [ ] Add usage examples
- [ ] Create example configuration files
- [ ] Add screenshots to documentation
- [ ] Final testing

## Current Session Progress
**Last Updated**: 2025-11-05

**Completed This Session**:
- Created project documentation (README, REQUIREMENTS, TODO)

**Next Steps**:
- Set up project structure
- Initialize Node.js project
- Create Express server skeleton

## Notes
- WSL path for project: `/home/gresh/projects/scriptMaker`
- Windows path for shortcuts: `%USERPROFILE%\Desktop`
- Windows Terminal uses PowerShell profile
- Chrome uses default profile
