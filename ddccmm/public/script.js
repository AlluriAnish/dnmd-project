document.getElementById('dataForm').addEventListener('submit', async event => {
  event.preventDefault();
  const value = document.getElementById('value').value;
  const res = await fetch('/api/data', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ value })
  });
  document.getElementById('value').value = '';
  loadData();
});

async function loadData() {
  const res = await fetch('/api/data');
  const items = await res.json();
  const list = document.getElementById('list');
  list.innerHTML = '';
  items.forEach(i => {
    const li = document.createElement('li');
    li.textContent = `${i.value} (${new Date(i.createdAt).toLocaleString()})`;
    list.appendChild(li);
  });
}

window.addEventListener('DOMContentLoaded', loadData);