importScripts("https://www.gstatic.com/firebasejs/8.10.0/firebase-app.js");
importScripts("https://www.gstatic.com/firebasejs/8.10.0/firebase-messaging.js");

firebase.initializeApp({
    apiKey: "AIzaSyBUChoSW84onOmxlE6d_TJ8-KIavSfu8E8",
    appId: "1:367576133349:web:f0aaa231cec6db56a32e0c",
    messagingSenderId: "367576133349",
    projectId: "akalpit-b53cf",
    authDomain: "akalpit-b53cf.firebaseapp.com",
    storageBucket: "akalpit-b53cf.firebasestorage.app",
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
    console.log("Received background message: ", payload);
    const notificationTitle = payload.notification.title;
    const notificationOptions = {
        body: payload.notification.body,
        icon: "/icons/Icon-192.png",
    };

    return self.registration.showNotification(
        notificationTitle,
        notificationOptions
    );
});
