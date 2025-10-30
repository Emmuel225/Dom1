// Function to update the total price based on all items
function updateTotalPrice() {
    // Get all item cards
    const itemCards = document.querySelectorAll('.item-card');
    let grandTotal = 0;

    itemCards.forEach(card => {
        // 1. Get the base price from the data attribute (string, convert to float)
        const pricePerUnit = parseFloat(card.dataset.price);
        
        // 2. Get the current quantity from the span
        const quantitySpan = card.querySelector('.item-quantity');
        const quantity = parseInt(quantitySpan.textContent);

        // 3. Calculate subtotal and add to grand total
        const subtotal = pricePerUnit * quantity;
        grandTotal += subtotal;
    });

    // Update the total display element
    const totalPriceElement = document.getElementById('total-price');
    // Format the total to two decimal places and display with dollar sign
    totalPriceElement.textContent = `$${grandTotal.toFixed(2)}`;
}

// Function to handle quantity changes (+ and - buttons)
function handleQuantityChange(event) {
    const button = event.target;
    
    // Check if the clicked element is one of the quantity buttons
    if (button.classList.contains('plus-btn') || button.classList.contains('minus-btn')) {
        // Traverse up the DOM to find the closest item-card container
        const itemCard = button.closest('.item-card');
        const quantitySpan = itemCard.querySelector('.item-quantity');
        let currentQuantity = parseInt(quantitySpan.textContent);

        if (button.classList.contains('plus-btn')) {
            currentQuantity += 1; // Increase quantity
        } else if (button.classList.contains('minus-btn')) {
            // Decrease quantity, but don't go below 1
            if (currentQuantity > 1) {
                currentQuantity -= 1; 
            }
        }
        
        // Update the displayed quantity
        quantitySpan.textContent = currentQuantity;
        
        // Recalculate the grand total
        updateTotalPrice();
    }
}

// Function to handle item deletion
function handleDeleteItem(event) {
    const button = event.target.closest('.delete-btn');
    
    // Check if the clicked element is the delete button
    if (button) {
        // Get the parent item card
        const itemCard = button.closest('.item-card');
        
        // Remove the item card from the DOM
        itemCard.remove();
        
        // Recalculate the grand total since an item was deleted
        updateTotalPrice();
    }
}

// Function to handle the "like" button toggle
function handleLikeToggle(event) {
    const button = event.target.closest('.like-btn');
    
    if (button) {
        // Toggle the 'liked' class on the button
        button.classList.toggle('liked');

        // Optional: Toggle the icon from outline (far) to solid (fas)
        const icon = button.querySelector('i');
        if (button.classList.contains('liked')) {
            icon.classList.remove('far');
            icon.classList.add('fas');
        } else {
            icon.classList.remove('fas');
            icon.classList.add('far');
        }
    }
}

// ----------------------------------------------------------------
// DOM EVENT LISTENERS (Using Event Delegation for efficiency)
// We attach a single listener to the main container for multiple actions.
// ----------------------------------------------------------------

document.addEventListener('DOMContentLoaded', () => {
    const cartContainer = document.querySelector('.cart-container');
    
    if (cartContainer) {
        // 1. Attach a single click listener to the container
        cartContainer.addEventListener('click', (event) => {
            const target = event.target;
            
            // Check for Quantity Buttons (+/-)
            if (target.classList.contains('plus-btn') || target.classList.contains('minus-btn')) {
                handleQuantityChange(event);
            }
            
            // Check for Delete Button
            else if (target.closest('.delete-btn')) {
                handleDeleteItem(event);
            }
            
            // Check for Like Button
            else if (target.closest('.like-btn')) {
                handleLikeToggle(event);
            }
        });
        
        // 2. Run the total update function once on page load
        updateTotalPrice();
    }
});