// Replace this with your backend URL from BlitzStack / deployed server
const ChatUrl = "https://your-public-backend-url/messages";

const chatDiv = document.getElementById("chat");
const msgInput = document.getElementById("msg");
const sendBtn = document.getElementById("send");

// Fetch and display messages
async function fetchMessages() {
    try {
        const res = await fetch(ChatUrl);
        const msgs = await res.json();
        chatDiv.innerHTML = msgs.map(m => `<b>${m.user}</b>: ${m.text}`).join("<br>");
        chatDiv.scrollTop = chatDiv.scrollHeight;
    } catch (err) {
        console.error("Failed to fetch messages", err);
    }
}

// Send a new message
async function sendMessage() {
    const text = msgInput.value.trim();
    if (!text) return;

    try {
        await fetch(ChatUrl, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({user: "WebUser", text})
        });
        msgInput.value = "";
        fetchMessages();
    } catch (err) {
        console.error("Failed to send message", err);
    }
}

// Event listeners
sendBtn.addEventListener("click", sendMessage);
msgInput.addEventListener("keypress", e => {
    if (e.key === "Enter") sendMessage();
});

// Auto-refresh messages
setInterval(fetchMessages, 1000);
fetchMessages();
