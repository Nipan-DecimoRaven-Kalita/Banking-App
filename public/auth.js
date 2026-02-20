function showAlert(el, message, type) {
  if (!el) return;
  el.textContent = message;
  el.className = 'alert alert-' + (type === 'success' ? 'success' : 'error');
  el.style.display = 'block';
}

function hideAlert(el) {
  if (!el) return;
  el.style.display = 'none';
}
