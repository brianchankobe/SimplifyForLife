// --- Constants & State ---
const STORAGE_KEY = 'declutter_list_data';
let currentData = [];
let currentFilter = 'all'; // 'all', 'core', 'waiting'

// --- DOM Elements ---
const form = document.getElementById('add-form');
const urlInput = document.getElementById('url-input');
const reasonInput = document.getElementById('reason-input');
const tableBody = document.getElementById('table-body');
const emptyState = document.getElementById('empty-state');
const dataTable = document.getElementById('data-table');
const filterBtns = document.querySelectorAll('.filter-btn');
const exportBtn = document.getElementById('export-btn');
const importBtn = document.getElementById('import-btn');
const fileInput = document.getElementById('file-input');

// --- Modal Elements ---
const confirmModal = document.getElementById('confirm-modal');
const modalConfirmBtn = document.getElementById('modal-confirm-btn');
const modalCancelBtn = document.getElementById('modal-cancel-btn');
let pendingDeleteId = null;

// --- Storage Functions ---
function loadData() {
  const data = localStorage.getItem(STORAGE_KEY);
  if (data) {
    try {
      currentData = JSON.parse(data);
    } catch (e) {
      console.error('Failed to parse local storage data', e);
      currentData = [];
    }
  } else {
    currentData = [];
  }
}

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(currentData));
}

// --- Render Functions ---
function updateUIState(hasData) {
  if (hasData) {
    dataTable.style.display = 'table';
    emptyState.style.display = 'none';
  } else {
    dataTable.style.display = 'none';
    emptyState.style.display = 'block';
  }
}

function renderTable() {
  tableBody.innerHTML = '';
  
  const filteredData = currentData.filter(item => {
    if (currentFilter === 'all') return true;
    return item.status === currentFilter;
  });

  updateUIState(filteredData.length > 0);

  if (filteredData.length === 0) return;

  filteredData.forEach(item => {
    const tr = document.createElement('tr');
    tr.setAttribute('data-id', item.id);
    
    // URL cell
    const tdUrl = document.createElement('td');
    const a = document.createElement('a');
    a.href = item.url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = item.url.length > 50 ? item.url.substring(0, 50) + '...' : item.url;
    tdUrl.appendChild(a);
    
    // Reason cell
    const tdReason = document.createElement('td');
    tdReason.textContent = item.reason;
    
    // Status cell
    const tdStatus = document.createElement('td');
    const select = document.createElement('select');
    select.className = 'status-select';
    select.innerHTML = `
      <option value="core" ${item.status === 'core' ? 'selected' : ''}>核心任务</option>
      <option value="waiting" ${item.status === 'waiting' ? 'selected' : ''}>等待列表</option>
    `;
    select.addEventListener('change', (e) => updateStatus(item.id, e.target.value));
    tdStatus.appendChild(select);
    
    // Actions cell
    const tdActions = document.createElement('td');
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = '删除';
    deleteBtn.type = 'button'; // 明确指定为 button 类型，防止在表单中触发默认提交
    deleteBtn.addEventListener('click', () => deleteItem(item.id));
    tdActions.appendChild(deleteBtn);
    
    tr.appendChild(tdUrl);
    tr.appendChild(tdReason);
    tr.appendChild(tdStatus);
    tr.appendChild(tdActions);
    
    tableBody.appendChild(tr);
  });
}

// --- Action Functions ---
function isValidUrl(string) {
  const s = string.trim().toLowerCase();
  return s.startsWith('http://') || s.startsWith('https://');
}

function addItem(url, reason) {
  const trimmedUrl = url.trim();
  if (!isValidUrl(trimmedUrl)) {
    console.error('Invalid URL:', trimmedUrl);
    return;
  }

  const newItem = {
    id: Date.now().toString(),
    url: trimmedUrl,
    reason: reason.trim(),
    status: 'core', // Default status
    createdAt: new Date().toISOString()
  };
  
  currentData.unshift(newItem); // Add to beginning
  saveData();
  renderTable();
}

function updateStatus(id, newStatus) {
  const item = currentData.find(i => i.id === id);
  if (item) {
    item.status = newStatus;
    saveData();
    // Re-render if current filter hides the item
    if (currentFilter !== 'all' && currentFilter !== newStatus) {
      renderTable();
    }
  }
}

function deleteItem(id) {
  pendingDeleteId = id;
  confirmModal.classList.add('active');
  // Focus the cancel button for accessibility when modal opens
  modalCancelBtn.focus();
}

// Modal actions
function closeModal() {
  pendingDeleteId = null;
  confirmModal.classList.remove('active');
}

modalCancelBtn.addEventListener('click', closeModal);

modalConfirmBtn.addEventListener('click', () => {
  if (pendingDeleteId) {
    currentData = currentData.filter(i => i.id !== pendingDeleteId);
    saveData();
    renderTable();
  }
  closeModal();
});

// Close modal on background click
confirmModal.addEventListener('click', (e) => {
  if (e.target === confirmModal) {
    closeModal();
  }
});

// Close modal on ESC key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && confirmModal.classList.contains('active')) {
    closeModal();
  }
});

// --- Event Listeners ---
form.addEventListener('submit', (e) => {
  e.preventDefault();
  addItem(urlInput.value, reasonInput.value);
  urlInput.value = '';
  reasonInput.value = '';
});

filterBtns.forEach(btn => {
  btn.addEventListener('click', (e) => {
    filterBtns.forEach(b => b.classList.remove('active'));
    e.target.classList.add('active');
    currentFilter = e.target.getAttribute('data-filter');
    renderTable();
  });
});

// --- Export / Import JSON ---
exportBtn.addEventListener('click', () => {
  const dataStr = JSON.stringify(currentData, null, 2);
  const blob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  
  const a = document.createElement('a');
  a.href = url;
  a.download = `declutter_list_${new Date().toISOString().slice(0,10)}.json`;
  document.body.appendChild(a);
  a.click();
  
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
});

importBtn.addEventListener('click', () => {
  fileInput.click();
});

fileInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  
  const reader = new FileReader();
  reader.onload = (event) => {
    try {
      const importedData = JSON.parse(event.target.result);
      if (Array.isArray(importedData)) {
        // Validate data structure
        const isValid = importedData.every(item => 
          item.id && 
          item.url && 
          isValidUrl(item.url) && 
          item.reason !== undefined && 
          ['core', 'waiting'].includes(item.status)
        );

        if (!isValid) {
          alert('导入失败：JSON 数据格式不正确或包含无效链接。');
          return;
        }

        if (confirm(`成功解析 ${importedData.length} 条数据。要覆盖当前数据吗？`)) {
          currentData = importedData;
          saveData();
          renderTable();
        }
      } else {
        alert('JSON 格式不正确，期望一个数组。');
      }
    } catch (err) {
      alert('解析 JSON 文件失败: ' + err.message);
    }
    // Reset file input so the same file can be selected again
    fileInput.value = '';
  };
  reader.readAsText(file);
});

// --- Initialization ---
function init() {
  loadData();
  renderTable();
}

init();