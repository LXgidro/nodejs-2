document.addEventListener('click', (event) => {
  if (event.target.dataset.type === 'remove') {
    const id = event.target.dataset.id;

    remove(id).then(() => {
      event.target.closest('li').remove();
    });
  } else if (event.target.dataset.type === 'edit') {
    const id = event.target.dataset.id;
    const listItem = event.target.closest('li');

    edit(id, listItem);
  }
});

async function remove(id) {
  await fetch(`/${id}`, { method: 'DELETE' });
}

async function edit(id, listItem) {
  const titleElement = listItem.querySelector('.note-title');
  const originalTitle = titleElement.texContent;

  const newTitle = prompt('Enter new note title', originalTitle);

  if (newTitle === null) {
    return;
  }

  const trimmedTitle = newTitle.trim();

  if (trimmedTitle === '') {
    alert('Title cannot be empty');
    return;
  }

  const response = await fetch(`/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ title: trimmedTitle }),
  });

  const result = await response.json();

  if (result.success) {
    titleElement.textContent = trimmedTitle;
  } else {
    alert('Failed to update note');
  }
}
