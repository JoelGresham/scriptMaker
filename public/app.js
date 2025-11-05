// API Base URL
const API_BASE = 'http://localhost:3001/api';

// State
let currentConfig = null;
let configs = [];

// DOM Elements
const configForm = document.getElementById('configForm');
const projectNameInput = document.getElementById('projectName');
const terminalTabsContainer = document.getElementById('terminalTabs');
const chromeUrlsContainer = document.getElementById('chromeUrls');
const configList = document.getElementById('configList');
const statusMessage = document.getElementById('statusMessage');

const addTabBtn = document.getElementById('addTabBtn');
const addUrlBtn = document.getElementById('addUrlBtn');
const generateBtn = document.getElementById('generateBtn');
const shortcutBtn = document.getElementById('shortcutBtn');
const deleteBtn = document.getElementById('deleteBtn');
const newConfigBtn = document.getElementById('newConfigBtn');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadConfigs();
    setupEventListeners();
    addTerminalTab(); // Add initial tab
    addChromeUrl(); // Add initial URL field
});

// Event Listeners
function setupEventListeners() {
    configForm.addEventListener('submit', handleSaveConfig);
    addTabBtn.addEventListener('click', addTerminalTab);
    addUrlBtn.addEventListener('click', addChromeUrl);
    generateBtn.addEventListener('click', handleGenerateScript);
    shortcutBtn.addEventListener('click', handleCreateShortcut);
    deleteBtn.addEventListener('click', handleDeleteConfig);
    newConfigBtn.addEventListener('click', handleNewConfig);
    projectNameInput.addEventListener('input', handleProjectNameChange);
}

// Load all configurations
async function loadConfigs() {
    try {
        const response = await fetch(`${API_BASE}/configs`);
        const data = await response.json();
        configs = data.configs;
        renderConfigList();
    } catch (error) {
        showStatus('Failed to load configurations', 'error');
    }
}

// Render configuration list
function renderConfigList() {
    if (configs.length === 0) {
        configList.innerHTML = '<p class="empty-state">No configurations yet</p>';
        return;
    }

    configList.innerHTML = configs.map(name => `
        <div class="config-item" data-name="${name}">
            ${name}
        </div>
    `).join('');

    // Add click handlers
    document.querySelectorAll('.config-item').forEach(item => {
        item.addEventListener('click', () => loadConfig(item.dataset.name));
    });
}

// Load a specific configuration
async function loadConfig(name) {
    try {
        const response = await fetch(`${API_BASE}/configs/${name}`);
        const config = await response.json();
        currentConfig = name;

        // Populate form
        projectNameInput.value = config.name;

        // Clear and populate terminal tabs
        terminalTabsContainer.innerHTML = '';
        (config.terminal.tabs || []).forEach(tab => {
            addTerminalTab(tab);
        });

        // Clear and populate Chrome URLs
        chromeUrlsContainer.innerHTML = '';
        (config.chrome.urls || []).forEach(url => {
            addChromeUrl(url);
        });

        // Update UI state
        document.querySelectorAll('.config-item').forEach(item => {
            item.classList.toggle('active', item.dataset.name === name);
        });

        enableActionButtons();
        showStatus(`Loaded configuration: ${name}`, 'success');
    } catch (error) {
        showStatus('Failed to load configuration', 'error');
    }
}

// Helper function to escape HTML attributes
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Add terminal tab (simplified - just a name)
function addTerminalTab(data = {}) {
    const tabIndex = terminalTabsContainer.children.length + 1;
    const tabElement = document.createElement('div');
    tabElement.className = 'tab-item';
    tabElement.innerHTML = `
        <div class="tab-header">
            <input
                type="text"
                placeholder="Tab name (e.g., Claude, Dev Server, Terminal)"
                data-field="name"
                style="flex: 1; margin-right: 10px;"
            >
            <button type="button" class="btn btn-remove btn-small" onclick="this.parentElement.parentElement.remove()">
                Remove
            </button>
        </div>
    `;

    // Set value if data provided
    if (data.name) {
        tabElement.querySelector('[data-field="name"]').value = data.name;
    }

    terminalTabsContainer.appendChild(tabElement);
}

// Add Chrome URL
function addChromeUrl(url = '') {
    const urlElement = document.createElement('div');
    urlElement.className = 'url-item';
    urlElement.innerHTML = `
        <input
            type="url"
            placeholder="https://example.com"
            data-field="url"
        >
        <button type="button" class="btn btn-remove btn-small" onclick="this.parentElement.remove()">
            Remove
        </button>
    `;

    // Set value after creating element to avoid escaping issues
    if (url) {
        urlElement.querySelector('[data-field="url"]').value = url;
    }

    chromeUrlsContainer.appendChild(urlElement);
}

// Get form data
function getFormData() {
    const tabs = [];
    // Get tab names
    terminalTabsContainer.querySelectorAll('.tab-item').forEach(tabElement => {
        const name = tabElement.querySelector('[data-field="name"]').value;
        tabs.push({ name: name || '', directory: '', command: '' }); // Store name for display
    });

    const urls = [];
    chromeUrlsContainer.querySelectorAll('[data-field="url"]').forEach(input => {
        if (input.value) {
            urls.push(input.value);
        }
    });

    return {
        name: projectNameInput.value,
        terminal: { tabs },
        chrome: { urls }
    };
}

// Handle save configuration
async function handleSaveConfig(e) {
    e.preventDefault();

    const config = getFormData();

    if (!config.name) {
        showStatus('Please enter a project name', 'error');
        return;
    }

    try {
        const response = await fetch(`${API_BASE}/configs`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(config)
        });

        const result = await response.json();

        if (result.success) {
            currentConfig = config.name;
            await loadConfigs();
            enableActionButtons();
            showStatus('Configuration saved successfully!', 'success');
        } else {
            showStatus(result.error || 'Failed to save configuration', 'error');
        }
    } catch (error) {
        showStatus('Failed to save configuration', 'error');
    }
}

// Handle generate script
async function handleGenerateScript() {
    if (!currentConfig) {
        showStatus('Please save configuration first', 'error');
        return;
    }

    try {
        const response = await fetch(`${API_BASE}/generate/${currentConfig}`, {
            method: 'POST'
        });

        const result = await response.json();

        if (result.success) {
            showStatus(`PowerShell script generated successfully!<br>Path: ${result.windowsPath}`, 'success');
        } else {
            showStatus(result.error || 'Failed to generate script', 'error');
        }
    } catch (error) {
        showStatus('Failed to generate script', 'error');
    }
}

// Handle create shortcut
async function handleCreateShortcut() {
    if (!currentConfig) {
        showStatus('Please save configuration first', 'error');
        return;
    }

    try {
        const response = await fetch(`${API_BASE}/shortcut/${currentConfig}`, {
            method: 'POST'
        });

        const result = await response.json();

        if (result.success) {
            showStatus(`Desktop shortcut created successfully!<br>Path: ${result.shortcutPath}`, 'success');
        } else {
            showStatus(result.error || 'Failed to create shortcut', 'error');
        }
    } catch (error) {
        showStatus('Failed to create shortcut', 'error');
    }
}

// Handle delete configuration
async function handleDeleteConfig() {
    if (!currentConfig) {
        showStatus('No configuration selected', 'error');
        return;
    }

    if (!confirm(`Are you sure you want to delete "${currentConfig}"?`)) {
        return;
    }

    try {
        const response = await fetch(`${API_BASE}/configs/${currentConfig}`, {
            method: 'DELETE'
        });

        const result = await response.json();

        if (result.success) {
            showStatus('Configuration deleted successfully', 'success');
            handleNewConfig();
            await loadConfigs();
        } else {
            showStatus(result.error || 'Failed to delete configuration', 'error');
        }
    } catch (error) {
        showStatus('Failed to delete configuration', 'error');
    }
}

// Handle new configuration
function handleNewConfig() {
    currentConfig = null;
    configForm.reset();
    terminalTabsContainer.innerHTML = '';
    chromeUrlsContainer.innerHTML = '';
    addTerminalTab();
    addChromeUrl();
    disableActionButtons();
    document.querySelectorAll('.config-item').forEach(item => {
        item.classList.remove('active');
    });
    showStatus('Ready to create new configuration', 'success');
}

// Handle project name change
function handleProjectNameChange() {
    const hasName = projectNameInput.value.trim() !== '';
    if (!hasName) {
        disableActionButtons();
    }
}

// Enable action buttons
function enableActionButtons() {
    generateBtn.disabled = false;
    shortcutBtn.disabled = false;
    deleteBtn.disabled = false;
}

// Disable action buttons
function disableActionButtons() {
    generateBtn.disabled = true;
    shortcutBtn.disabled = true;
    deleteBtn.disabled = true;
}

// Show status message
function showStatus(message, type) {
    statusMessage.innerHTML = message;
    statusMessage.className = `status-message ${type}`;
    setTimeout(() => {
        statusMessage.className = 'status-message hidden';
    }, 5000);
}
