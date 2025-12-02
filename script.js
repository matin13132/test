// ===== Firebase Setup =====
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    databaseURL: "https://YOUR_PROJECT_ID.firebaseio.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "SENDER_ID",
    appId: "APP_ID"
};
firebase.initializeApp(firebaseConfig);
const db = firebase.database();

// ===== USERNAME =====
let username = '';
document.getElementById('username-btn').addEventListener('click', () => {
    const input = document.getElementById('username-input').value.trim();
    if(input) {
        username = input;
        alert('نام کاربری شما ثبت شد: ' + username);
    }
});

// ===== SEND MESSAGE =====
const chatBox = document.getElementById('chat-box');
const messageInput = document.getElementById('message-input');
const sendBtn = document.getElementById('send-btn');

sendBtn.addEventListener('click', () => {
    const message = messageInput.value.trim();
    if(!username) { alert('لطفا ابتدا نام کاربری خود را وارد کنید'); return; }
    if(message) {
        db.ref('messages').push({
            username: username,
            message: message,
            timestamp: Date.now()
        });
        messageInput.value = '';
    }
});

// ===== RECEIVE MESSAGES =====
db.ref('messages').on('child_added', (snapshot) => {
    const data = snapshot.val();
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('message');
    msgDiv.classList.add(data.username === username ? 'self' : 'other');
    msgDiv.innerHTML = `<strong>${data.username}:</strong> ${data.message}`;
    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
});
