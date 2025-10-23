import React, { useState } from 'react';
import { addReceipt } from '../firebase-config';

const TransactionForm = ({ toggleTransactionForm, showNotification }) => {
    const [storeName, setStoreName] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [subtotal, setSubtotal] = useState('');
    const [tax, setTax] = useState('');
    const [total, setTotal] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('');

    const transactionFormSubmit = async (e) => {
        e.preventDefault();

        const receipt = {
            storeName,
            date,
            time,
            subtotal,
            tax,
            total,
            paymentMethod,
            items: [],
        };

        try {
            await addReceipt(receipt);

            toggleTransactionForm();
            showNotification('Transaction added successfully!', 'success');
        } catch (error) {
            console.error('Error adding transaction:', error);
            showNotification('Failed to add transaction. Please try again.', 'error');
        }
    }

    return (
        <form id="transactionForm" onSubmit={transactionFormSubmit}>
            <label htmlFor="storeName">Store Name:</label>
            <input type="text" id="storeName" required onChange={e => setStoreName(e.target.value)} value={storeName} />

            <label htmlFor="date">Date (dd/mm/yyyy):</label>
            <input type="text" id="date" placeholder="dd/mm/yyyy" required onChange={e => setDate(e.target.value)} value={date} />

            <label htmlFor="time">Time:</label>
            <input type="time" id="time" required onChange={e => setTime(e.target.value)} value={time} />

            <label htmlFor="subtotal">Subtotal:</label>
            <input type="text" id="subtotal" required onChange={e => setSubtotal(e.target.value)} value={subtotal} />

            <label htmlFor="tax">Tax:</label>
            <input type="text" id="tax" required onChange={e => setTax(e.target.value)} value={tax} />

            <label htmlFor="total">Total (After Tax):</label>
            <input type="text" id="total" required onChange={e => setTotal(e.target.value)} value={total} />

            <label htmlFor="paymentMethod">Payment Method:</label>
            <input type="text" id="paymentMethod" required onChange={e => setPaymentMethod(e.target.value)} value={paymentMethod} />

            <button type="submit">Submit Transaction</button>
        </form>
    );
};

export default TransactionForm;
