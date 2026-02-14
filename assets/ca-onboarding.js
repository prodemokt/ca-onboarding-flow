/* CA Onboarding — Shared JavaScript */

// Sidebar toggle
function toggleSidebar() {
  const isMobile = window.innerWidth <= 1024;
  if (isMobile) {
    document.body.classList.toggle('sidebar-open');
    const overlay = document.getElementById('sidebarOverlay');
    if (overlay) overlay.classList.toggle('visible', document.body.classList.contains('sidebar-open'));
  } else {
    document.body.classList.toggle('sidebar-collapsed');
  }
}

// Tab switching
function switchTab(el) {
  document.querySelectorAll('.panel-tabs .tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('tab-' + el.dataset.tab).classList.add('active');
}

// Filter chips
function setFilter(el) {
  el.parentElement.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
}

// Action plan expand/collapse
function toggleAction(el) {
  el.classList.toggle('expanded');
}

// Slide pane (right side)
function openModal() {
  document.getElementById('editModal').classList.add('open');
}
function closeModal() {
  document.getElementById('editModal').classList.remove('open');
}

// Mobile panel switching
function showMobilePanel(panel, btn) {
  document.querySelectorAll('.panel-a,.panel-b,.panel-c').forEach(p => p.classList.remove('mobile-active'));
  document.querySelector('.panel-' + panel).classList.add('mobile-active');
  document.querySelectorAll('#mobileTabs button').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

// Chat
function sendMessage() {
  const input = document.getElementById('chatInput');
  const text = input.value.trim();
  if (!text) return;

  const container = document.getElementById('chatMessages');

  // User message
  const msgDiv = document.createElement('div');
  msgDiv.className = 'chat-msg user';
  msgDiv.innerHTML = '<div class="chat-bubble">' + escapeHtml(text) + '</div>';
  container.appendChild(msgDiv);

  // Timestamp
  const tsDiv = document.createElement('div');
  tsDiv.className = 'chat-timestamp';
  tsDiv.style.textAlign = 'right';
  tsDiv.style.paddingRight = '8px';
  tsDiv.style.paddingLeft = '0';
  const now = new Date();
  tsDiv.textContent = now.toLocaleDateString('en-US', {weekday:'long'}) + ' ' + now.toLocaleTimeString('en-US', {hour:'numeric',minute:'2-digit'});
  container.appendChild(tsDiv);

  input.value = '';
  container.scrollTop = container.scrollHeight;

  // Simulated AI response
  setTimeout(() => {
    const aiDiv = document.createElement('div');
    aiDiv.className = 'chat-msg ai';
    aiDiv.innerHTML = '<div class="bot-avatar"><span class="mi mi-sm" style="color:#666">smart_toy</span></div><div class="chat-bubble">I\'ve noted your input. Let me process that and update the action plans accordingly.</div>';
    container.appendChild(aiDiv);
    const ts2 = document.createElement('div');
    ts2.className = 'chat-timestamp';
    ts2.textContent = now.toLocaleDateString('en-US', {weekday:'long'}) + ' ' + now.toLocaleTimeString('en-US', {hour:'numeric',minute:'2-digit'});
    container.appendChild(ts2);
    container.scrollTop = container.scrollHeight;
  }, 800);
}

function setSuggestion(el) {
  document.getElementById('chatInput').value = el.textContent;
  document.getElementById('chatInput').focus();
}

function escapeHtml(text) {
  const d = document.createElement('div');
  d.textContent = text;
  return d.innerHTML;
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', function() {
  // Sidebar toggle via menu icon
  const menuIcon = document.querySelector('.menu-icon');
  if (menuIcon) menuIcon.addEventListener('click', toggleSidebar);

  // Modal overlay click to close
  const modal = document.getElementById('editModal');
  if (modal) modal.addEventListener('click', function(e) {
    if (e.target === this) closeModal();
  });

  // Set panel-a as active on mobile
  const panelA = document.querySelector('.panel-a');
  if (panelA) panelA.classList.add('mobile-active');

  // Scroll chat to bottom
  const chat = document.getElementById('chatMessages');
  if (chat) chat.scrollTop = chat.scrollHeight;
});
