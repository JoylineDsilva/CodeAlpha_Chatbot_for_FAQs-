document.getElementById("send-btn").addEventListener("click", sendMessage);
document.getElementById("user-input").addEventListener("keypress", function (e) {
    if (e.key === "Enter") sendMessage();
});

function sendMessage() {
    let userInput = document.getElementById("user-input").value.trim();
    if (!userInput) return;

    addMessage(userInput, "user");
    document.getElementById("user-input").value = "";

    fetch("/get", {
        method: "POST",
        body: new URLSearchParams({ msg: userInput }),
        headers: { "Content-Type": "application/x-www-form-urlencoded" }
    })
    .then(res => res.text())
    .then(data => addMessage(data, "bot"))
    .catch(() => addMessage("⚠️ Oops! Something went wrong.", "bot"));
}

function addMessage(text, sender) {
    let chatBox = document.getElementById("chat-box");
    let msgDiv = document.createElement("div");
    msgDiv.classList.add("message", sender);

    let avatar = document.createElement("img");
    avatar.src = sender === "bot" 
        ? "https://cdn-icons-png.flaticon.com/512/4712/4712035.png"
        : "https://cdn-icons-png.flaticon.com/512/1077/1077012.png";
    avatar.style.width = "25px";
    avatar.style.height = "25px";
    avatar.style.borderRadius = "50%";

    let textNode = document.createElement("span");
    textNode.innerHTML = text;

    msgDiv.appendChild(avatar);
    msgDiv.appendChild(textNode);

    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
}
