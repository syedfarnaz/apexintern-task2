// Wait for the DOM to be fully loaded before running the script
document.addEventListener('DOMContentLoaded', () => {

    // Get the necessary HTML elements
    const taskInput = document.getElementById('task-input');
    const addTaskBtn = document.getElementById('add-task-btn');
    const taskList = document.getElementById('task-list');

    // --- Function to add a task ---
    const addTask = () => {
        const taskText = taskInput.value.trim(); // Get text and remove whitespace

        // Check if the input is not empty
        if (taskText !== '') {
            // 1. Create a new list item (li)
            const listItem = document.createElement('li');
            listItem.className = 'task-item';

            // 2. Create the task text span
            const taskTextSpan = document.createElement('span');
            taskTextSpan.textContent = taskText;

            // 3. Create the remove button
            const removeBtn = document.createElement('button');
            removeBtn.textContent = 'Remove';
            removeBtn.className = 'remove-btn';
            
            // 4. Append text and button to the list item
            listItem.appendChild(taskTextSpan);
            listItem.appendChild(removeBtn);
            
            // 5. Add the new list item to the task list (ul)
            taskList.appendChild(listItem);

            // 6. Clear the input field for the next task
            taskInput.value = '';
            taskInput.focus();
        }
    };

    // --- Function to remove a task ---
    // We use event delegation on the parent list (ul)
    const removeTask = (event) => {
        // Check if the clicked element has the 'remove-btn' class
        if (event.target.classList.contains('remove-btn')) {
            const listItem = event.target.parentElement; // The parent is the 'li'
            taskList.removeChild(listItem);
        }
    };

    // --- Event Listeners ---
    // Add task when the button is clicked
    addTaskBtn.addEventListener('click', addTask);
    
    // Add task when the 'Enter' key is pressed in the input field
    taskInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            addTask();
        }
    });

    // Listen for clicks on the task list to handle removals
    taskList.addEventListener('click', removeTask);

});