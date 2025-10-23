import React, { useState } from 'react';
import { addItemToReceipt } from '../firebase-config'; // Import the function to add items

const ItemForm = ({ selectedReceipt, toggleItemForm, showNotification }) => {
    const [itemName, setItemName] = useState('');
    const [itemPrice, setItemPrice] = useState('');
    const [itemQuantity, setItemQuantity] = useState('1');

    const handleAddItem = async () => {
        const newItem = {
            name: itemName,
            price: parseFloat(itemPrice),
            quantity: parseInt(itemQuantity),
        };

        if (selectedReceipt) {
            try {
                // Add the item to the selected receipt
                await addItemToReceipt(selectedReceipt.id, newItem);
                
                toggleItemForm();
                showNotification('Item added successfully!', 'success');
            } catch (error) {
                console.error('Error adding item to receipt:', error);
                showNotification('Failed to add item. Please try again.', 'error');
            }
        } else {
            showNotification('Please select a receipt first.', 'error');
        }
    };

    return (
        <form id="itemForm">
            <div id="selectedReceiptInfo" style={{ marginBottom: '15px', fontWeight: 'bold' }}>
                Selected Receipt: <em>{selectedReceipt ? selectedReceipt.storeName : 'None'}</em>
            </div>

            <label htmlFor="itemName">Item Name:</label>
            <input
                type="text"
                id="itemName"
                value={itemName}
                onChange={(e) => setItemName(e.target.value)}
            />

            <label htmlFor="itemPrice">Item Price:</label>
            <input
                type="number"
                id="itemPrice"
                value={itemPrice}
                onChange={(e) => setItemPrice(e.target.value)}
            />

            <label htmlFor="itemQuantity">Item Quantity:</label>
            <input
                type="number"
                id="itemQuantity"
                value={itemQuantity}
                onChange={(e) => setItemQuantity(e.target.value)}
            />

            <button type="button" id="addItemBtn" onClick={handleAddItem}>
                Add Item
            </button>
        </form>
    );
};

export default ItemForm;
