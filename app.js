const socket = io();
const logs = document.getElementById('logs');

socket.on('newLog', log => {
  const li = document.createElement('li');
  li.textContent = `[${log.type}] ${log.user} → ${log.action}`;
  logs.prepend(li);
});
