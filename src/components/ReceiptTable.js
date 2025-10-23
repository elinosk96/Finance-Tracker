import React, { useState, useEffect } from 'react';
import { getReceipts } from '../firebase-config'; // Assuming this is a function to fetch receipts from Firebase

const ReceiptTable = ({ onSelectReceipt }) => {
    const [receipts, setReceipts] = useState([]);

    // Fetch receipts when the component mounts
    useEffect(() => {
        const fetchReceipts = async () => {
            try {
                const data = await getReceipts();
                setReceipts(data);
            } catch (error) {
                console.error('Error fetching receipts:', error);
            }
        };

        fetchReceipts();
    }, []);

    const handleSelectReceipt = (receipt) => {
        onSelectReceipt(receipt);
    };

    return (
        <div>
            <h3>Receipts</h3>
            <table>
                <thead>
                    <tr>
                        <th>Store Name</th>
                        <th>Date</th>
                        <th>Total</th>
                        <th>Payment Method</th>
                        <th>Items Count</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {receipts.map((receipt) => (
                        <tr key={receipt.id}>
                            <td>{receipt.storeName}</td>
                            <td>{receipt.date}</td>
                            <td>{receipt.total}</td>
                            <td>{receipt.paymentMethod}</td>
                            <td>{receipt.items.length}</td>
                            <td>
                                <button onClick={() => handleSelectReceipt(receipt)}>Select</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ReceiptTable;
