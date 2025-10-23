import React from 'react';
import Notification from './Notification';

const NotificationWrapper = ({ notification, hideNotification }) => (
    <Notification
        message={notification.message}
        type={notification.type}
        onClose={hideNotification}
    />
);

export default NotificationWrapper;
