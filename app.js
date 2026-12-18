const input = document.querySelector('.need-input');
const button = document.querySelector('.add-btn');
const list = document.querySelector('.needs-list');

// Add button click
button.addEventListener('click', () => {

    const need = input.value.trim();

    // Check empty input
    if (need === '') {
        return;
    }

    // Create list item
    const li = document.createElement('li');

    // Add task text
    const taskText = document.createElement('span');
    taskText.textContent = need;

    // Create delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.classList.add('delete-btn');

    // Delete task
    deleteBtn.addEventListener('click', () => {
        li.remove();
    });

    // Add elements to list item
    li.appendChild(taskText);
    li.appendChild(deleteBtn);

    // Display task
    list.appendChild(li);

    // Clear input
    input.value = '';

});