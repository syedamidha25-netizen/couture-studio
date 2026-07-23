/* =========================================================
   APTECH VISION — BOT LOGIC & COLOR MATCHING
========================================================= */

const responses = {
  "Which colors suit warm / golden skin tones?": 
    "✨ For **Warm/Golden tones**, Earthy Terracotta (#C96F4A) and Linen / Cream (#D8CFC4 / #EDE3D6) contrast beautifully and make your skin glow!",

  "Which colors suit cool / pinkish skin tones?": 
    "⚡ For **Cool/Pinkish tones**, Blush Pink (#E3B7B1) and Deep Navy (#33415C) complement your soft undertones effortlessly.",

  "Which colors suit dark / deep skin tones?": 
    "🔥 **Deep/Dark skin tones** pop insanely well with High-Contrast Cream (#EDE3D6), Terracotta (#C96F4A), and Gold Accessories (#D9A65B)!",

  "Which colors suit fair / pale skin tones?": 
    "💎 For **Fair/Pale tones**, Forest Green (#3C5A4A) and Deep Navy (#33415C) create rich, elegant contrast without washing you out.",

  "How does the interactive Avatar Studio work?": 
    "🎨 On the Studio page, you can try on our collection items—like the **Linen Shirt**, **Terracotta Tee**, **Forest Knit**, or **Blush Blouse**—and pair them with matching bottoms and accessories!",

  "Where can I filter Men, Women, & Accessories?": 
    "🛍️ Visit the **Collections** page! Use category chips to filter through our tops, bottoms, shoes, and woven or gold accessories."
};

function toggleChatbot() {
  const win = document.getElementById('chatbotWindow');
  win.style.display = (win.style.display === 'flex') ? 'none' : 'flex';
}

function sendPrompt(questionText) {
  addMessage(questionText, 'user');
  
  setTimeout(() => {
    const answer = responses[questionText] || "🤖 Searching catalog... Please select one of the suggested styling prompts or explore our collections page!";
    addMessage(answer, 'bot');
  }, 400);
}

function handleCustomSend() {
  const input = document.getElementById('chatInput');
  const query = input.value.trim();
  if(!query) return;

  addMessage(query, 'user');
  input.value = '';

  setTimeout(() => {
    const q = query.toLowerCase();
    let reply = "🤖 I can help you style our palette! Try asking about warm, cool, dark, or fair skin tones to see matching colors like Terracotta, Forest, Navy, or Blush.";
    
    if (q.includes("warm") || q.includes("golden")) {
      reply = responses["Which colors suit warm / golden skin tones?"];
    } else if (q.includes("cool") || q.includes("pink")) {
      reply = responses["Which colors suit cool / pinkish skin tones?"];
    } else if (q.includes("dark") || q.includes("deep")) {
      reply = responses["Which colors suit dark / deep skin tones?"];
    } else if (q.includes("fair") || q.includes("pale")) {
      reply = responses["Which colors suit fair / pale skin tones?"];
    } else if (q.includes("studio") || q.includes("avatar")) {
      reply = responses["How does the interactive Avatar Studio work?"];
    } else if (q.includes("collection") || q.includes("buy") || q.includes("shop")) {
      reply = responses["Where can I filter Men, Women, & Accessories?"];
    }
    
    addMessage(reply, 'bot');
  }, 500);
}

function addMessage(text, sender) {
  const msgContainer = document.getElementById('chatMessages');
  const bubble = document.createElement('div');
  bubble.className = `chat-bubble ${sender}-bubble`;
  bubble.innerHTML = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  msgContainer.appendChild(bubble);
  msgContainer.scrollTop = msgContainer.scrollHeight;
}