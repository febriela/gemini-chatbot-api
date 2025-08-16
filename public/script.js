const form = document.getElementById('chat-form');
const input = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');

let thinkingMessage = null; // To store the "Thinking..." message element

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const userMessage = input.value.trim();
  if (!userMessage) return;

  appendMessage('user', userMessage); // Add user message to chat box
  input.value = '';

  // Show "Thinking..." message
  thinkingMessage = appendMessage('bot', 'Gemini is thinking...');

  // Send message to backend
  sendMessageToBackend(userMessage);
});

function appendMessage(sender, text) {
  // Create message element and add it to chat box
  const msg = document.createElement('div');
  msg.classList.add('message', sender);
  msg.textContent = text;
  chatBox.appendChild(msg);

  // Scroll to bottom of chat box
  chatBox.scrollTop = chatBox.scrollHeight;
  return msg;
}

async function sendMessageToBackend(message) {
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ messages: [{ role: 'user', content: message }] }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    if (data.result) {
      thinkingMessage.textContent = data.result; // Replace "Thinking..." with AI response
    } else {
      thinkingMessage.textContent = 'Sorry, no response received.'; // Handle empty response
    }
  } catch (error) {
    console.error('Error fetching response:', error);
    if (thinkingMessage) {
      thinkingMessage.textContent = 'Failed to get response from server.'; // Handle network errors
    }
  }
}
