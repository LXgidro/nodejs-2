document.addEventListener('click', (event) => {
  const target = event.target;
  const listItem = target.closest('li');

  if (!listItem) return;

  switch (true) {
    case target.dataset.type === 'remove':
      const id = target.dataset.id;
      remove(id).then(() => {
        listItem.remove();
      });
      break;

    case target.classList.contains('edit-btn'):
      startEdit(listItem);
      break;

    case target.classList.contains('save-btn'):
      saveEdit(listItem);
      break;

    case target.classList.contains('cancel-btn'):
      cancelEdit(listItem);
      break;

    default:
      break;
  }
});

async function remove(id) {
  await fetch(`/${id}`, { method: 'DELETE' });
}

function getElements(listItem) {
  return {
    title: listItem.querySelector('.note-title'),
    form: listItem.querySelector('.edit-form'),
    input: listItem.querySelector('.edit-input'),
    defaultActions: listItem.querySelector('.default-actions'),
    editActions: listItem.querySelector('.edit-actions'),
    editBtn: listItem.querySelector('.edit-btn'),
  };
}

function startEdit(listItem) {
  const el = getElements(listItem);

  el.input.setAttribute('data-original-value', el.title.textContent);

  el.title.style.display = 'none';
  el.form.style.display = 'block';
  el.defaultActions.style.display = 'none';
  el.editActions.style.display = 'block';

  el.input.focus();
  el.input.select();
}

function cancelEdit(listItem) {
  const el = getElements(listItem);

  const originalValue = el.input.getAttribute('data-original-value');
  el.title.textContent = originalValue;

  el.title.style.display = 'block';
  el.form.style.display = 'none';
  el.defaultActions.style.display = 'block';
  el.editActions.style.display = 'none';
}

async function saveEdit(listItem) {
  const el = getElements(listItem);

  const newTitle = el.input.value.trim();

  if (newTitle === '') {
    alert('Title cannot be empty!');
    el.input.focus();
    return;
  }

  try {
    const response = await fetch(`/${el.editBtn.dataset.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ title: newTitle }),
    });

    const result = await response.json();

    if (result.success) {
      el.title.textContent = newTitle;
      el.title.style.display = 'block';
      el.form.style.display = 'none';
      el.defaultActions.style.display = 'block';
      el.editActions.style.display = 'none';
    } else {
      alert('Failed to update note');
    }
  } catch (e) {
    console.error('Error updating note:', e);
    alert('Error updating note');
  }
}
