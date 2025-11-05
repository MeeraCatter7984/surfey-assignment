// Application State
let state = {
  data: [],
  filteredData: [],
  columns: [
    { name: 'Name', key: 'name', visible: true, sortable: true },
    { name: 'Email', key: 'email', visible: true, sortable: true },
    { name: 'Age', key: 'age', visible: true, sortable: true },
    { name: 'Role', key: 'role', visible: true, sortable: true },
    { name: 'Department', key: 'department', visible: false, sortable: true },
    { name: 'Location', key: 'location', visible: false, sortable: true }
  ],
  currentPage: 1,
  rowsPerPage: 10,
  searchQuery: '',
  sortColumn: null,
  sortDirection: null, // null, 'asc', 'desc'
  editingRows: new Set(),
  theme: 'light',
  deleteRowIndex: null
};

// Sample Data with Avatar Colors
const sampleData = [
  { name: "Alice Johnson", email: "alice.johnson@techcorp.com", age: 28, role: "Senior Developer", department: "Engineering", location: "San Francisco", avatar_bg: "#6366F1" },
  { name: "Bob Smith", email: "bob.smith@techcorp.com", age: 34, role: "Product Manager", department: "Product", location: "New York", avatar_bg: "#F59E0B" },
  { name: "Carol Williams", email: "carol.williams@techcorp.com", age: 26, role: "UI/UX Designer", department: "Design", location: "Austin", avatar_bg: "#EC4899" },
  { name: "David Chen", email: "david.chen@techcorp.com", age: 31, role: "QA Engineer", department: "Quality", location: "Seattle", avatar_bg: "#06B6D4" },
  { name: "Emma Davis", email: "emma.davis@techcorp.com", age: 35, role: "Engineering Manager", department: "Engineering", location: "Boston", avatar_bg: "#8B5CF6" },
  { name: "Frank Martinez", email: "frank.martinez@techcorp.com", age: 27, role: "Frontend Developer", department: "Engineering", location: "Los Angeles", avatar_bg: "#10B981" },
  { name: "Grace Lee", email: "grace.lee@techcorp.com", age: 29, role: "Backend Developer", department: "Engineering", location: "Denver", avatar_bg: "#F59E0B" },
  { name: "Henry Brown", email: "henry.brown@techcorp.com", age: 33, role: "DevOps Engineer", department: "Infrastructure", location: "Chicago", avatar_bg: "#EC4899" },
  { name: "Isabella Garcia", email: "isabella.garcia@techcorp.com", age: 30, role: "Data Scientist", department: "Analytics", location: "Miami", avatar_bg: "#06B6D4" },
  { name: "Jack Taylor", email: "jack.taylor@techcorp.com", age: 28, role: "Product Designer", department: "Design", location: "Portland", avatar_bg: "#8B5CF6" },
  { name: "Karen White", email: "karen.white@techcorp.com", age: 32, role: "Full Stack Developer", department: "Engineering", location: "Vancouver", avatar_bg: "#10B981" },
  { name: "Leo Anderson", email: "leo.anderson@techcorp.com", age: 25, role: "Junior Developer", department: "Engineering", location: "Toronto", avatar_bg: "#F59E0B" },
  { name: "Mia Thompson", email: "mia.thompson@techcorp.com", age: 29, role: "HR Manager", department: "Human Resources", location: "Phoenix", avatar_bg: "#EC4899" },
  { name: "Nathan Harris", email: "nathan.harris@techcorp.com", age: 36, role: "Engineering Lead", department: "Engineering", location: "Atlanta", avatar_bg: "#06B6D4" },
  { name: "Olivia Clark", email: "olivia.clark@techcorp.com", age: 27, role: "Marketing Manager", department: "Marketing", location: "Dallas", avatar_bg: "#8B5CF6" },
  { name: "Peter Lewis", email: "peter.lewis@techcorp.com", age: 31, role: "Security Engineer", department: "Security", location: "Washington DC", avatar_bg: "#10B981" },
  { name: "Quinn Martinez", email: "quinn.martinez@techcorp.com", age: 26, role: "UX Researcher", department: "Design", location: "San Diego", avatar_bg: "#F59E0B" },
  { name: "Rachel Green", email: "rachel.green@techcorp.com", age: 34, role: "Sales Director", department: "Sales", location: "Houston", avatar_bg: "#EC4899" },
  { name: "Samuel King", email: "samuel.king@techcorp.com", age: 28, role: "Scrum Master", department: "Product", location: "Philadelphia", avatar_bg: "#06B6D4" },
  { name: "Tanya Patel", email: "tanya.patel@techcorp.com", age: 30, role: "Business Analyst", department: "Operations", location: "Memphis", avatar_bg: "#8B5CF6" }
];

// Role Colors
const roleColors = {
  "Senior Developer": "#6366F1",
  "Product Manager": "#F59E0B",
  "UI/UX Designer": "#EC4899",
  "QA Engineer": "#06B6D4",
  "Engineering Manager": "#8B5CF6",
  "Frontend Developer": "#10B981",
  "Backend Developer": "#F59E0B",
  "DevOps Engineer": "#EC4899",
  "Data Scientist": "#06B6D4",
  "Product Designer": "#8B5CF6",
  "Full Stack Developer": "#10B981",
  "Junior Developer": "#F59E0B",
  "HR Manager": "#EC4899",
  "Engineering Lead": "#06B6D4",
  "Marketing Manager": "#8B5CF6",
  "Security Engineer": "#10B981",
  "UX Researcher": "#F59E0B",
  "Sales Director": "#EC4899",
  "Scrum Master": "#06B6D4",
  "Business Analyst": "#8B5CF6"
};

// Department Emojis
const departmentEmojis = {
  "Engineering": "🧑‍💻",
  "Product": "📦",
  "Design": "🎨",
  "Quality": "✅",
  "Infrastructure": "🔧",
  "Analytics": "📊",
  "Human Resources": "👥",
  "Marketing": "📢",
  "Security": "🔒",
  "Sales": "💼",
  "Operations": "⚙️"
};

// Initialize App
function init() {
  // Load saved theme
  const savedTheme = state.theme;
  document.documentElement.setAttribute('data-color-scheme', savedTheme);
  updateThemeIcon();

  // Load data
  state.data = [...sampleData];
  state.filteredData = [...state.data];

  // Setup event listeners
  setupEventListeners();

  // Initial render
  render();
}

// Setup Event Listeners
function setupEventListeners() {
  // Theme toggle
  document.getElementById('themeToggle').addEventListener('click', toggleTheme);

  // Search
  let searchTimeout;
  document.getElementById('searchInput').addEventListener('input', (e) => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
      state.searchQuery = e.target.value;
      state.currentPage = 1;
      applyFiltersAndSort();
      render();
    }, 300);
  });

  // Pagination
  document.getElementById('prevBtn').addEventListener('click', () => {
    if (state.currentPage > 1) {
      state.currentPage--;
      render();
    }
  });

  document.getElementById('nextBtn').addEventListener('click', () => {
    const totalPages = Math.ceil(state.filteredData.length / state.rowsPerPage);
    if (state.currentPage < totalPages) {
      state.currentPage++;
      render();
    }
  });

  // Manage Columns
  document.getElementById('manageColumnsBtn').addEventListener('click', openColumnsModal);
  document.getElementById('closeModal').addEventListener('click', closeColumnsModal);
  document.getElementById('closeModalBtn').addEventListener('click', closeColumnsModal);
  document.getElementById('addColumnBtn').addEventListener('click', addCustomColumn);

  // Import/Export
  document.getElementById('importBtn').addEventListener('click', () => {
    document.getElementById('csvFileInput').click();
  });
  document.getElementById('csvFileInput').addEventListener('change', handleFileImport);
  document.getElementById('exportBtn').addEventListener('click', exportCSV);

  // Delete Modal
  document.getElementById('closeDeleteModal').addEventListener('click', closeDeleteModal);
  document.getElementById('cancelDeleteBtn').addEventListener('click', closeDeleteModal);
  document.getElementById('confirmDeleteBtn').addEventListener('click', confirmDelete);

  // Click outside modal to close
  document.getElementById('columnsModal').addEventListener('click', (e) => {
    if (e.target.id === 'columnsModal') {
      closeColumnsModal();
    }
  });

  document.getElementById('deleteModal').addEventListener('click', (e) => {
    if (e.target.id === 'deleteModal') {
      closeDeleteModal();
    }
  });
}

// Theme Management
function toggleTheme() {
  state.theme = state.theme === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-color-scheme', state.theme);
  updateThemeIcon();
}

function updateThemeIcon() {
  const icon = document.querySelector('.theme-icon');
  icon.textContent = state.theme === 'light' ? '🌙' : '☀️';
}

// Filter and Sort
function applyFiltersAndSort() {
  let data = [...state.data];

  // Apply search filter
  if (state.searchQuery) {
    const query = state.searchQuery.toLowerCase();
    data = data.filter(row => {
      return Object.values(row).some(value => 
        String(value).toLowerCase().includes(query)
      );
    });
  }

  // Apply sorting
  if (state.sortColumn && state.sortDirection) {
    data.sort((a, b) => {
      const aVal = a[state.sortColumn];
      const bVal = b[state.sortColumn];

      let comparison = 0;
      if (typeof aVal === 'number' && typeof bVal === 'number') {
        comparison = aVal - bVal;
      } else {
        comparison = String(aVal).localeCompare(String(bVal));
      }

      return state.sortDirection === 'asc' ? comparison : -comparison;
    });
  }

  state.filteredData = data;
}

// Sorting
function handleSort(columnKey) {
  if (state.editingRows.size > 0) {
    showToast('⚠️ Please save or cancel editing before sorting', 'error');
    return;
  }

  if (state.sortColumn === columnKey) {
    // Toggle through: asc -> desc -> null
    if (state.sortDirection === 'asc') {
      state.sortDirection = 'desc';
    } else if (state.sortDirection === 'desc') {
      state.sortColumn = null;
      state.sortDirection = null;
    }
  } else {
    state.sortColumn = columnKey;
    state.sortDirection = 'asc';
  }

  applyFiltersAndSort();
  render();
}

// Render Functions
function render() {
  renderTable();
  renderCardView();
  renderPagination();
  renderResultsCount();
}

function renderTable() {
  const visibleColumns = state.columns.filter(col => col.visible);
  const thead = document.getElementById('tableHead');
  const tbody = document.getElementById('tableBody');

  // Render header
  thead.innerHTML = `
    <tr>
      <th style="width: 50px;">#</th>
      ${visibleColumns.map(col => `
        <th class="${col.sortable ? 'sortable' : ''}" onclick="handleSort('${col.key}')">
          ${col.name}
          ${col.sortable ? renderSortIndicator(col.key) : ''}
        </th>
      `).join('')}
      <th style="width: 120px; text-align: right;">Actions</th>
    </tr>
  `;

  // Render body
  const startIndex = (state.currentPage - 1) * state.rowsPerPage;
  const endIndex = startIndex + state.rowsPerPage;
  const pageData = state.filteredData.slice(startIndex, endIndex);

  if (pageData.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="${visibleColumns.length + 2}" style="text-align: center; padding: 48px;">
          <div class="empty-state">
            <div class="empty-state-icon">👋</div>
            <div class="empty-state-message" style="font-size: 18px; font-weight: 600; margin-bottom: 8px;">Looks like your team hasn't arrived yet!</div>
            <p style="color: var(--color-text-secondary); margin-bottom: 16px;">Ready to add some records?</p>
            <button class="btn btn--primary" onclick="document.getElementById('importBtn').click()">📥 Import CSV</button>
          </div>
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = pageData.map((row, idx) => {
    const globalIndex = startIndex + idx;
    const isEditing = state.editingRows.has(globalIndex);

    return `
      <tr class="${isEditing ? 'editing' : ''}">
        <td class="row-index">${globalIndex + 1}</td>
        ${visibleColumns.map(col => renderCell(row, col, globalIndex, isEditing)).join('')}
        <td>${renderActionButtons(globalIndex, isEditing)}</td>
      </tr>
    `;
  }).join('');
}

function renderSortIndicator(columnKey) {
  if (state.sortColumn !== columnKey) {
    return '<span class="sort-indicator">⇅</span>';
  }
  return state.sortDirection === 'asc' 
    ? '<span class="sort-indicator">↑</span>'
    : '<span class="sort-indicator">↓</span>';
}

function renderCell(row, column, rowIndex, isEditing) {
  const value = row[column.key] || '';
  
  if (isEditing) {
    return `
      <td>
        <input 
          type="text" 
          class="cell-input" 
          value="${escapeHtml(String(value))}" 
          data-row="${rowIndex}" 
          data-key="${column.key}"
          onchange="updateCellValue(${rowIndex}, '${column.key}', this.value)"
        />
      </td>
    `;
  }

  // Special rendering for specific columns
  if (column.key === 'name') {
    const initials = getInitials(value);
    const avatarBg = row.avatar_bg || '#6366F1';
    return `
      <td class="cell-editable" ondblclick="startEditingCell(${rowIndex})">
        <div class="user-info">
          <div class="user-avatar" style="background: ${avatarBg};">${initials}</div>
          <span>${escapeHtml(String(value))}</span>
        </div>
      </td>
    `;
  }
  
  if (column.key === 'role') {
    const roleColor = roleColors[value] || '#6366F1';
    return `
      <td class="cell-editable" ondblclick="startEditingCell(${rowIndex})">
        <span class="role-chip" style="background: ${roleColor};">${escapeHtml(String(value))}</span>
      </td>
    `;
  }
  
  if (column.key === 'department') {
    const emoji = departmentEmojis[value] || '🏪';
    return `
      <td class="cell-editable" ondblclick="startEditingCell(${rowIndex})">
        <span class="department-text"><span class="emoji">${emoji}</span>${escapeHtml(String(value))}</span>
      </td>
    `;
  }

  return `
    <td class="cell-editable" ondblclick="startEditingCell(${rowIndex})">
      ${escapeHtml(String(value))}
    </td>
  `;
}

function renderActionButtons(rowIndex, isEditing) {
  if (isEditing) {
    return `
      <div class="action-buttons">
        <button class="action-btn action-btn--save" onclick="saveRow(${rowIndex})">Save</button>
        <button class="action-btn action-btn--cancel" onclick="cancelEdit(${rowIndex})">Cancel</button>
      </div>
    `;
  }

  return `
    <div class="action-buttons">
      <button class="action-btn action-btn--edit" onclick="startEditingCell(${rowIndex})" title="Edit">✎</button>
      <button class="action-btn action-btn--delete" onclick="deleteRow(${rowIndex})" title="Delete">🗑</button>
    </div>
  `;
}

function renderCardView() {
  const visibleColumns = state.columns.filter(col => col.visible);
  const cardView = document.getElementById('cardView');

  const startIndex = (state.currentPage - 1) * state.rowsPerPage;
  const endIndex = startIndex + state.rowsPerPage;
  const pageData = state.filteredData.slice(startIndex, endIndex);

  if (pageData.length === 0) {
    cardView.innerHTML = `
      <div class="empty-state" style="padding: 48px 24px;">
        <div class="empty-state-icon">👋</div>
        <div class="empty-state-message" style="font-size: 18px; font-weight: 600; margin-bottom: 8px;">Looks like your team hasn't arrived yet!</div>
        <p style="color: var(--color-text-secondary); margin-bottom: 16px;">Ready to add some records?</p>
        <button class="btn btn--primary" onclick="document.getElementById('importBtn').click()">📥 Import CSV</button>
      </div>
    `;
    return;
  }

  cardView.innerHTML = pageData.map((row, idx) => {
    const globalIndex = startIndex + idx;
    const isEditing = state.editingRows.has(globalIndex);

    return `
      <div class="data-card ${isEditing ? 'editing' : ''}">
        ${visibleColumns.map(col => {
          const value = row[col.key] || '';
          if (isEditing) {
            return `
              <div class="card-row">
                <span class="card-label">${col.name}:</span>
                <input 
                  type="text" 
                  class="cell-input" 
                  value="${escapeHtml(String(value))}" 
                  data-row="${globalIndex}" 
                  data-key="${col.key}"
                  onchange="updateCellValue(${globalIndex}, '${col.key}', this.value)"
                  style="max-width: 60%;"
                />
              </div>
            `;
          }
          
          // Special rendering for mobile cards
          let displayValue = escapeHtml(String(value));
          if (col.key === 'name') {
            const initials = getInitials(value);
            const avatarBg = row.avatar_bg || '#6366F1';
            displayValue = `<div class="user-info"><div class="user-avatar" style="background: ${avatarBg};">${initials}</div><span>${escapeHtml(String(value))}</span></div>`;
          } else if (col.key === 'role') {
            const roleColor = roleColors[value] || '#6366F1';
            displayValue = `<span class="role-chip" style="background: ${roleColor};">${escapeHtml(String(value))}</span>`;
          } else if (col.key === 'department') {
            const emoji = departmentEmojis[value] || '🏪';
            displayValue = `<span class="department-text"><span class="emoji">${emoji}</span>${escapeHtml(String(value))}</span>`;
          }
          
          return `
            <div class="card-row" ondblclick="startEditingCell(${globalIndex})">
              <span class="card-label">${col.name}:</span>
              <span class="card-value">${displayValue}</span>
            </div>
          `;
        }).join('')}
        <div class="card-actions">
          ${isEditing ? `
            <button class="btn btn--primary btn--sm" onclick="saveRow(${globalIndex})" style="flex: 1;">Save</button>
            <button class="btn btn--secondary btn--sm" onclick="cancelEdit(${globalIndex})" style="flex: 1;">Cancel</button>
          ` : `
            <button class="btn btn--secondary btn--sm" onclick="startEditingCell(${globalIndex})" style="flex: 1;">Edit</button>
            <button class="btn btn--secondary btn--sm" onclick="deleteRow(${globalIndex})" style="flex: 1; background: var(--color-error); color: var(--color-btn-primary-text);">Delete</button>
          `}
        </div>
      </div>
    `;
  }).join('');
}

function renderPagination() {
  const totalPages = Math.ceil(state.filteredData.length / state.rowsPerPage);
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const pageNumber = document.getElementById('pageNumber');
  const paginationInfo = document.getElementById('paginationInfo');

  prevBtn.disabled = state.currentPage === 1;
  nextBtn.disabled = state.currentPage >= totalPages || totalPages === 0;
  pageNumber.textContent = state.currentPage;
  paginationInfo.textContent = `Page ${state.currentPage} of ${totalPages || 1}`;
}

function renderResultsCount() {
  const startIndex = (state.currentPage - 1) * state.rowsPerPage + 1;
  const endIndex = Math.min(startIndex + state.rowsPerPage - 1, state.filteredData.length);
  const total = state.filteredData.length;

  document.getElementById('resultsCount').textContent = 
    total === 0 ? 'No entries found 🔍' : `Showing ${startIndex}-${endIndex} of ${total} • Ready to explore? 🚀`;
}

// Get user initials from name
function getInitials(name) {
  if (!name) return '?';
  const parts = name.trim().split(' ');
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  return name.substring(0, 2).toUpperCase();
}

// Show toast notification
function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast toast--${type}`;
  toast.innerHTML = `
    <span>${type === 'success' ? '✅' : '❌'}</span>
    <span>${message}</span>
  `;
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.style.animation = 'slideOut 0.3s ease-in';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// Cell Editing
window.startEditingCell = function(rowIndex) {
  state.editingRows.add(rowIndex);
  render();
};

window.updateCellValue = function(rowIndex, key, value) {
  // Store the edited value temporarily
  const startIndex = (state.currentPage - 1) * state.rowsPerPage;
  const dataIndex = state.filteredData.indexOf(state.data[rowIndex]);
  
  // Validate based on column type
  if (key === 'age') {
    const age = parseInt(value);
    if (isNaN(age) || age < 0 || age > 120) {
      const input = document.querySelector(`input[data-row="${rowIndex}"][data-key="${key}"]`);
      if (input) input.classList.add('invalid');
      return;
    }
    state.filteredData[dataIndex][key] = age;
  } else if (key === 'email') {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      const input = document.querySelector(`input[data-row="${rowIndex}"][data-key="${key}"]`);
      if (input) input.classList.add('invalid');
      return;
    }
    state.filteredData[dataIndex][key] = value;
  } else {
    state.filteredData[dataIndex][key] = value;
  }

  // Remove invalid class
  const input = document.querySelector(`input[data-row="${rowIndex}"][data-key="${key}"]`);
  if (input) input.classList.remove('invalid');
};

window.saveRow = function(rowIndex) {
  // Validate all inputs
  const inputs = document.querySelectorAll(`input[data-row="${rowIndex}"]`);
  let hasErrors = false;

  inputs.forEach(input => {
    const key = input.dataset.key;
    const value = input.value;

    if (key === 'age') {
      const age = parseInt(value);
      if (isNaN(age) || age < 0 || age > 120) {
        input.classList.add('invalid');
        hasErrors = true;
      }
    } else if (key === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        input.classList.add('invalid');
        hasErrors = true;
      }
    }
  });

  if (hasErrors) {
    showToast('❌ Please fix validation errors before saving', 'error');
    return;
  }

  // Update the main data array
  const dataIndex = state.filteredData.indexOf(state.data[rowIndex]);
  state.data[rowIndex] = { ...state.filteredData[dataIndex] };

  state.editingRows.delete(rowIndex);
  render();
  showToast('✅ Awesome! Changes saved successfully!', 'success');
};

window.cancelEdit = function(rowIndex) {
  // Revert changes
  const dataIndex = state.filteredData.findIndex(row => state.data.indexOf(row) === rowIndex);
  if (dataIndex >= 0) {
    state.filteredData[dataIndex] = { ...state.data[rowIndex] };
  }

  state.editingRows.delete(rowIndex);
  render();
};

// Row Actions
window.deleteRow = function(rowIndex) {
  state.deleteRowIndex = rowIndex;
  const rowName = state.data[rowIndex]?.name || 'this record';
  const message = document.getElementById('deleteMessage');
  if (message) {
    message.textContent = `Are you sure you want to delete ${rowName}'s data? This action will permanently remove their record. 🗑️`;
  }
  document.getElementById('deleteModal').classList.add('active');
};

function confirmDelete() {
  if (state.deleteRowIndex !== null) {
    const deletedName = state.data[state.deleteRowIndex]?.name || 'Record';
    state.data.splice(state.deleteRowIndex, 1);
    applyFiltersAndSort();
    
    // Adjust current page if needed
    const totalPages = Math.ceil(state.filteredData.length / state.rowsPerPage);
    if (state.currentPage > totalPages && totalPages > 0) {
      state.currentPage = totalPages;
    }
    
    render();
    showToast(`👋 ${deletedName} removed successfully`, 'success');
  }
  closeDeleteModal();
}

function closeDeleteModal() {
  state.deleteRowIndex = null;
  document.getElementById('deleteModal').classList.remove('active');
}

// Column Management
function openColumnsModal() {
  renderColumnList();
  document.getElementById('columnsModal').classList.add('active');
}

function closeColumnsModal() {
  document.getElementById('columnsModal').classList.remove('active');
  render();
}

function renderColumnList() {
  const columnList = document.getElementById('columnList');
  
  columnList.innerHTML = state.columns.map((col, idx) => `
    <div class="column-item">
      <input 
        type="checkbox" 
        id="col-${idx}" 
        ${col.visible ? 'checked' : ''}
        onchange="toggleColumn(${idx})"
      />
      <label for="col-${idx}">${col.name}</label>
    </div>
  `).join('');
}

window.toggleColumn = function(columnIndex) {
  state.columns[columnIndex].visible = !state.columns[columnIndex].visible;
};

function addCustomColumn() {
  const input = document.getElementById('newColumnName');
  const columnName = input.value.trim();

  if (!columnName) {
    alert('Please enter a column name');
    return;
  }

  // Check if column already exists
  const exists = state.columns.some(col => 
    col.name.toLowerCase() === columnName.toLowerCase()
  );

  if (exists) {
    alert('Column already exists');
    return;
  }

  // Create column key from name
  const key = columnName.toLowerCase().replace(/\s+/g, '_');

  // Add column to state
  state.columns.push({
    name: columnName,
    key: key,
    visible: true,
    sortable: true
  });

  // Add empty values to all rows
  state.data.forEach(row => {
    if (!(key in row)) {
      row[key] = '';
    }
  });

  input.value = '';
  renderColumnList();
  showToast(`✨ Column "${columnName}" added successfully!`, 'success');
}

// CSV Import/Export
function handleFileImport(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const csv = e.target.result;
      const rows = parseCSV(csv);
      
      if (rows.length === 0) {
        alert('CSV file is empty');
        return;
      }

      // Add imported data to existing data
      state.data.push(...rows);
      applyFiltersAndSort();
      render();
      
      showToast(`✅ Perfect! Added ${rows.length} new records to your table!`, 'success');
    } catch (error) {
      showToast('❌ Oops! CSV format issue detected. Please check your file.', 'error');
    }
  };
  
  reader.readAsText(file);
  event.target.value = ''; // Reset file input
}

function parseCSV(csv) {
  const lines = csv.split('\n').filter(line => line.trim());
  if (lines.length < 2) {
    throw new Error('CSV must have at least a header row and one data row');
  }

  const headers = lines[0].split(',').map(h => h.trim());
  const rows = [];

  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(',').map(v => v.trim());
    const row = {};
    
    headers.forEach((header, idx) => {
      const key = header.toLowerCase().replace(/\s+/g, '_');
      let value = values[idx] || '';
      
      // Try to parse as number
      const num = parseFloat(value);
      if (!isNaN(num) && value !== '') {
        value = num;
      }
      
      row[key] = value;
    });
    
    rows.push(row);
  }

  return rows;
}

function exportCSV() {
  const visibleColumns = state.columns.filter(col => col.visible);
  
  // Create CSV header
  const header = visibleColumns.map(col => col.name).join(',');
  
  // Create CSV rows
  const rows = state.filteredData.map(row => {
    return visibleColumns.map(col => {
      const value = row[col.key] || '';
      // Escape commas and quotes
      const escaped = String(value).replace(/"/g, '""');
      return escaped.includes(',') ? `"${escaped}"` : escaped;
    }).join(',');
  });
  
  const csv = [header, ...rows].join('\n');
  
  // Create download link
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `data-export-${new Date().toISOString().split('T')[0]}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.URL.revokeObjectURL(url);
  
  showToast('✅ Your data is ready! Download starting...', 'success');
}

// Utility Functions
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Initialize the app when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}