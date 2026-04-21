// Ömer Faruk, senin projene özel yapılandırma
const firebaseConfig = {
    apiKey: "AIzaSyD0N3NKA1-YWf0BhkleYSzwYEanQCEiy10",
    authDomain: "sohbet1-4762c.firebaseapp.com",
    databaseURL: "https://sohbet1-4762c-default-rtdb.firebaseio.com",
    projectId: "sohbet1-4762c",
    storageBucket: "sohbet1-4762c.appspot.com",
    messagingSenderId: "8859854492",
    appId: "1:8859854492:web:9298fe01d8d2f56ec6af59"
};

// Firebase Bağlantısını Başlat
firebase.initializeApp(firebaseConfig);
const database = firebase.database();

// HTML Elemanlarını Tanımla
const messageInput = document.getElementById('message-input');
const usernameInput = document.getElementById('username');
const sendBtn = document.getElementById('send-btn');
const messagesDiv = document.getElementById('messages');

// Mesaj Gönderme Fonksiyonu
function sendMessage() {
    const user = usernameInput.value.trim() || "Anonim";
    const msg = messageInput.value.trim();

    if(msg !== "") {
        database.ref('messages').push().set({
            username: user,
            message: msg,
            timestamp: Date.now()
        });
        messageInput.value = ""; // Gönderince kutuyu boşalt
    }
}

// Butona tıklandığında gönder
sendBtn.onclick = sendMessage;

// Enter tuşuna basıldığında gönder
messageInput.onkeypress = (e) => { 
    if(e.key === 'Enter') sendMessage(); 
};

// Mesajları Veritabanından Anlık Çek ve Ekrana Bas
database.ref('messages').limitToLast(50).on('child_added', (snapshot) => {
    const data = snapshot.val();
    const msgElement = document.createElement('div');
    msgElement.className = 'msg';
    msgElement.innerHTML = `<b>${data.username}:</b> <span>${data.message}</span>`;
    messagesDiv.appendChild(msgElement);
    
    // Mesaj geldikçe en aşağı kaydır
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
});