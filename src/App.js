import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import Modal from './components/Modal';
import TransactionForm from './components/TransactionForm';
import ItemForm from './components/ItemForm';
import NotificationWrapper from './components/NotificationWrapper';
import ReceiptTable from './components/ReceiptTable';

const App = () => {
    const [isTransactionFormVisible, setTransactionFormVisible] = useState(false);
    const [isItemFormVisible, setItemFormVisible] = useState(false);
    const [notification, setNotification] = useState({
        message: '',
        type: '', // 'success' or 'error'
    });
    const [selectedReceipt, setSelectedReceipt] = useState(null);


    const toggleTransactionForm = () => setTransactionFormVisible(!isTransactionFormVisible);
    const toggleItemForm = () => setItemFormVisible(!isItemFormVisible);

    const showNotification = (message, type) => {
        setNotification({ message, type });
    };

    const hideNotification = () => {
        setNotification({ message: '', type: '' });
    };

    const handleSelectReceipt = (receipt) => {
        setSelectedReceipt(receipt);
        toggleItemForm(); // Open the item form when a receipt is selected
    };

    return (
        <div>
            <Navbar
                toggleTransactionForm={toggleTransactionForm}
                toggleItemForm={toggleItemForm}
            />
            <Dashboard />

            {/* Receipt Table */}
            <ReceiptTable onSelectReceipt={handleSelectReceipt} />

            {/* Modals */}
            <Modal isVisible={isTransactionFormVisible} onClose={toggleTransactionForm}>
                <h2>Add Transaction</h2>
                <TransactionForm toggleTransactionForm={toggleTransactionForm} showNotification={showNotification} />
            </Modal>

            <Modal isVisible={isItemFormVisible} onClose={toggleItemForm}>
                <h2>Add Item</h2>
                <ItemForm selectedReceipt={selectedReceipt} toggleItemForm={toggleItemForm} showNotification={showNotification} />
            </Modal>

            {/* Notifications */}
            <NotificationWrapper
                notification={notification}
                hideNotification={hideNotification}
            />
        </div>
    );
};

export default App;
