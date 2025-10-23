import React from 'react';

const Navbar = ({ toggleTransactionForm, toggleItemForm }) => {
    return (
        <nav id="navbar">
            <ul>
                <li><a href="#dashboard">Home</a></li>
                {/* Now using buttons to trigger modals */}
                <li><a href="#" onClick={toggleTransactionForm} id="showTransactionFormBtn">Add Transaction</a></li>
                <li><a href="#" onClick={toggleItemForm} id="showItemFormBtn">Add Item</a></li>
            </ul>
        </nav>
    );
};

export default Navbar;
