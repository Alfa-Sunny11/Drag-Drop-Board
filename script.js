// Select all standard draggable cards and column containers
const cards = document.querySelectorAll('.card');
const columns = document.querySelectorAll('.column-content');

// --- DRAG START & END ---
cards.forEach(card => {
    card.addEventListener('dragstart', () => {
        // Add a class to style the element while being dragged
        card.classList.add('dragging');
    });

    card.addEventListener('dragend', () => {
        // Remove the class when dragging ends
        card.classList.remove('dragging');
    });
});

// --- DROP ZONES ---
columns.forEach(column => {
    // This event fires continuously while an item is dragged over the column
    column.addEventListener('dragover', (e) => {
        e.preventDefault(); // Necessary to allow dropping
        
        const afterElement = getDragAfterElement(column, e.clientY);
        const draggable = document.querySelector('.dragging');

        // If we are dragging over an empty space at the end, append it
        if (afterElement == null) {
            column.appendChild(draggable);
        } else {
            // Otherwise, insert it before the calculated element
            column.insertBefore(draggable, afterElement);
        }
    });
});

/**
 * Helper function to determine the position of the mouse relative 
 * to the other cards in the column.
 * returns the element directly *after* our mouse cursor.
 */
function getDragAfterElement(container, y) {
    // Get all cards in this container that are NOT currently being dragged
    const draggableElements = [...container.querySelectorAll('.card:not(.dragging)')];

    // Reduce finds the element with an offset closest to our mouse cursor
    return draggableElements.reduce((closest, child) => {
        const box = child.getBoundingClientRect();
        // Calculate distance from the center of the child to the mouse cursor
        const offset = y - box.top - box.height / 2;

        // We only care about negative offsets (cursor is above the center of the child)
        // and we want the one closest to 0.
        if (offset < 0 && offset > closest.offset) {
            return { offset: offset, element: child };
        } else {
            return closest;
        }
    }, { offset: Number.NEGATIVE_INFINITY }).element;
}