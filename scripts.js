const togglerInput = document.querySelector('.themeSwitch input');
const headerElement = document.querySelector('header');
const navLinks = document.querySelectorAll('header a');
const newTaskInput = document.getElementById('NewTask');
const taskAdderBtn = document.getElementById('TaskAdder');
const clearCompletedBtn = document.getElementById('clearCompletedBtn');
const footerElement = document.querySelector('.footer');
const gmailLink = document.querySelector('.gmail');

if (togglerInput) {
  togglerInput.addEventListener('change', function() {
    if (this.checked) {
      document.body.style.backgroundColor = '#0F172A';
      document.body.style.color = '#f9fafb';
      if (headerElement) headerElement.style.backgroundColor = '#1E293B';
      navLinks.forEach(link => link.style.color = '#f9fafb');

      if (newTaskInput) {
        newTaskInput.style.backgroundColor = '#1E293B';
        newTaskInput.style.color = '#f9fafb';
        newTaskInput.style.borderColor = '#334155';
      }
      if (taskAdderBtn) {
        taskAdderBtn.style.backgroundColor = '#7c3aed';
        taskAdderBtn.style.color = '#f9fafb';
      }
      if (clearCompletedBtn) {
        clearCompletedBtn.style.backgroundColor = '#1E293B';
        clearCompletedBtn.style.color = '#f9fafb';
        clearCompletedBtn.style.borderColor = '#334155';
      }
      if (footerElement) {
        footerElement.style.color = '#f9fafb';
        footerElement.style.borderColor = '#334155';
      }
      if (gmailLink) {
        gmailLink.style.color = '#38bdf8'; // Nice accent blue for dark mode
      }
    } else {
      document.body.style.backgroundColor = '#ffffff';
      document.body.style.color = '#111827';
      if (headerElement) headerElement.style.backgroundColor = '#ffffff';
      navLinks.forEach(link => link.style.color = '#111827');

      if (newTaskInput) {
        newTaskInput.style.backgroundColor = '#ffffff';
        newTaskInput.style.color = '#111827';
        newTaskInput.style.borderColor = '#ccc';
      }
      if (taskAdderBtn) {
        taskAdderBtn.style.backgroundColor = '#333';
        taskAdderBtn.style.color = '#fff';
      }
      if (clearCompletedBtn) {
        clearCompletedBtn.style.backgroundColor = 'transparent';
        clearCompletedBtn.style.color = '#666';
        clearCompletedBtn.style.borderColor = '#ccc';
      }
      if (footerElement) {
        footerElement.style.color = '#111827';
        footerElement.style.borderColor = '#ccc';
      }
      if (gmailLink) {
        gmailLink.style.color = '#000000';
      }
    }
  });
}

function showTime() {
  const timeElement = document.getElementById('currentTime');
  if (timeElement) {
    timeElement.innerHTML = new Date().toDateString();
  }
}
showTime();
setInterval(showTime, 1000);

const taskForm = document.querySelector('.taskAdding') || document.querySelector('form');
const taskPane = document.getElementById('taskPane');
const taskList = document.getElementById('taskList') || document.getElementById('listShower');
const incompletedSpan = document.getElementById('incompleted');
const completedSpan = document.getElementById('completed');
const taskLeftSpan = document.querySelector('.taskLeft, #taskLeft') || document.querySelector('.scoreshower + div span');

let totalTasks = 0;
let totalCompleted = 0;

function updateCounters() {
  const incompletedCount = totalTasks - totalCompleted;
  
  if (incompletedSpan) incompletedSpan.textContent = incompletedCount;
  if (completedSpan) completedSpan.textContent = totalCompleted;
  
  if (taskLeftSpan) {
    taskLeftSpan.textContent = incompletedCount;
  }
}

function handleTaskAddition(e) {
  if (e) e.preventDefault();
  if (!newTaskInput) return;
  
  const taskText = newTaskInput.value.trim();
  if (taskText === "") return;

  const li = document.createElement('li');
  li.className = 'task-item';
  li.style.display = 'flex';
  li.style.justifyContent = 'space-between';
  li.style.alignItems = 'center';
  li.style.padding = '6px 0';

  li.innerHTML = `
    <span class="task-text" style="flex: 1; word-break: break-all;">${taskText}</span>
    <div class="task-actions" style="display: flex; gap: 8px;">
      <button class="complete-btn" title="Mark Complete" style="background:none; border:none; color:green; cursor:pointer; font-size: 15px;">✓</button>
      <button class="delete-btn" title="Delete Task" style="background:none; border:none; color:red; cursor:pointer; font-size: 15px;">✕</button>
    </div>
  `;

  if (taskList) {
    taskList.appendChild(li);
  }

  if (taskPane) {
    taskPane.classList.add('active');
  }

  totalTasks++;
  updateCounters();
  newTaskInput.value = "";

  li.querySelector('.complete-btn').addEventListener('click', function() {
    li.classList.toggle('completed');
    if (li.classList.contains('completed')) {
      li.style.textDecoration = 'line-through';
      li.style.opacity = '0.5';
      totalCompleted++;
    } else {
      li.style.textDecoration = 'none';
      li.style.opacity = '1';
      totalCompleted = Math.max(0, totalCompleted - 1);
    }
    updateCounters();
  });

  li.querySelector('.delete-btn').addEventListener('click', function() {
    if (li.classList.contains('completed')) {
      totalCompleted = Math.max(0, totalCompleted - 1);
    }
    totalTasks = Math.max(0, totalTasks - 1);
    li.remove();
    updateCounters();

    if (taskList && taskList.children.length === 0 && taskPane) {
      taskPane.classList.remove('active');
    }
  });
}

if (taskForm) taskForm.addEventListener('submit', handleTaskAddition);
if (taskAdderBtn) taskAdderBtn.addEventListener('click', handleTaskAddition);

const globalTickBtn = document.getElementById('globalTickBtn') || document.querySelector('.mark-all-btn');
if (globalTickBtn) {
  globalTickBtn.addEventListener('click', function() {
    if (!taskList) return;
    const allItems = taskList.querySelectorAll('li');
    
    allItems.forEach(item => {
      if (!item.classList.contains('completed')) {
        item.classList.add('completed');
        item.style.textDecoration = 'line-through';
        item.style.opacity = '0.5';
      }
    });

    totalCompleted = totalTasks;
    updateCounters();
  });
}

if (clearCompletedBtn) {
  clearCompletedBtn.addEventListener('click', function() {
    if (!taskList) return;
    const completedItems = taskList.querySelectorAll('li.completed');
    
    completedItems.forEach(item => {
      item.remove();
      totalTasks = Math.max(0, totalTasks - 1);
    });

    totalCompleted = 0;
    updateCounters();

    if (taskList.children.length === 0 && taskPane) {
      taskPane.classList.remove('active');
    }
  });
}