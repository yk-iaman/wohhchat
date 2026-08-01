import {
  collection,
  addDoc,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

import { db } from "./firebase.js";

let username = "";
let messageCount = 0;
let cooldownUntil = 0;

const loginScreen = document.getElementById("loginScreen");
const chatScreen = document.getElementById("chatScreen");
const userLabel = document.getElementById("userLabel");
const messagesDiv = document.getElementById("messages");
const messageInput = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");
const enterBtn = document.getElementById("enterBtn");

enterBtn.addEventListener("click", joinChat);
sendBtn.addEventListener("click", sendMessage);

messageInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    sendMessage();
  }
});

function joinChat() {
  username = document.getElementById("username").value.trim();
  if (!username) return alert("Enter username");

  loginScreen.classList.add("hidden");
  chatScreen.classList.remove("hidden");
  userLabel.innerText = "You: " + username;

  const q = query(collection(db, "globalChat"), orderBy("timestamp"));

  onSnapshot(q, (snapshot) => {
    messagesDiv.innerHTML = "";

    snapshot.forEach((docSnap) => {
      const data = docSnap.data();
      addMessage(data.username, data.text);
    });

    messagesDiv.scrollTop = messagesDiv.scrollHeight;
  });
}

async function sendMessage() {
  const text = messageInput.value.trim();
  if (!text) return;

  const now = Date.now();

  if (now < cooldownUntil) {
    alert(`Wait ${Math.ceil((cooldownUntil-now)/1000)}s`);
    return;
  }

  messageCount++;
  if (messageCount >= 3) {
    cooldownUntil = now + 10000;
    messageCount = 0;
  }

  messageInput.value = "";
  messageInput.focus();

  await addDoc(collection(db, "globalChat"), {
    username,
    text,
    timestamp: serverTimestamp()
  });
}

function addMessage(user, text) {
  const div = document.createElement("div");
  div.className = "bg-black/40 p-3 rounded-xl";
  div.innerHTML = `<strong class="text-blue-400">${user}:</strong> ${text}`;
  messagesDiv.appendChild(div);
}
