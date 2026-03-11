async function sendMessage(){

const input = document.getElementById("message");
const chatbox = document.getElementById("chatbox");

const message = input.value;

chatbox.innerHTML += `<div class="user">${message}</div>`;

input.value = "";

const response = await fetch("http://localhost:3000/api/chat",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
message:message
})
});

const data = await response.json();

chatbox.innerHTML += `<div class="bot">${data.reply}</div>`;

chatbox.scrollTop = chatbox.scrollHeight;

}