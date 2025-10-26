document.getElementById('rephraseBtn').addEventListener('click', async () => {
  const inputText = document.getElementById('inputText').value;
  const tone = document.getElementById('tone').value;
  const outputDiv = document.getElementById('outputText');

  if (!inputText.trim()) {
    outputDiv.innerHTML = "Please enter some text first.";
    return;
  }

  outputDiv.innerHTML = "Rephrasing your text, please wait...";

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer YOUR_API_KEY"
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: "You are a human-like writing assistant." },
          { role: "user", content: `Rephrase this text in a ${tone} tone: ${inputText}` }
        ],
        temperature: 0.7
      })
    });

    const data = await response.json();
    outputDiv.innerHTML = data.choices[0].message.content;
  } catch (error) {
    outputDiv.innerHTML = "An error occurred: " + error.message;
  }
});
