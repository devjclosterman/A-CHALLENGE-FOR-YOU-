const chatBtn = document.getElementById('open-chat');
const chatBox = document.getElementById('meta-chat-popup');
const closeBtn = document.getElementById('close-chat');
const chatInput = document.getElementById('chat-prompt');
const chatLog = document.getElementById('chat-log');
const sendBtn = document.getElementById('send-chat');

chatBtn.addEventListener('click', () => chatBox.style.display = 'flex');
closeBtn.addEventListener('click', () => chatBox.style.display = 'none');

sendBtn.addEventListener('click', sendMessage);
chatInput.addEventListener('keypress', e => {
  if (e.key === 'Enter') sendMessage();
});

function sendMessage() {
  const prompt = chatInput.value.trim();
  if (!prompt) return;

  const userDiv = document.createElement('div');
  userDiv.className = 'user-msg';
  userDiv.textContent = prompt;
  chatLog.appendChild(userDiv);

  chatInput.value = '';

  const botDiv = document.createElement('div');
  botDiv.className = 'bot-msg';
  botDiv.textContent = 'LLaMA is thinking...';
  chatLog.appendChild(botDiv);

  chatLog.scrollTop = chatLog.scrollHeight;

  fetch(llamaBotConfig.endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt })
  })
  .then(res => res.json())
  .then(data => {
    botDiv.textContent = data.reply || '⚠️ No reply from bot';
  })
  .catch(() => {
    botDiv.textContent = '⚠️ Error reaching the bot';
  });
}
