document.getElementById('generateBtn').addEventListener('click', async function() {
  const userQuery = document.getElementById('userQuery').value.trim();
  const intent = document.getElementById('intent').value;
  const tone = document.getElementById('tone').value;
  const output = document.getElementById('promptOutput');

  if (userQuery === "") {
    output.textContent = "Please enter something first!";
    return;
  }

  output.textContent = "⏳ Generating your prompt...";

  try {
    // Send data to backend using fetch
    const response = await fetch("http://localhost:5000/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: userQuery, intent, tone })
    });

    // Convert response to JSON
    const data = await response.json();

    if (data.prompt) {
      output.textContent = data.prompt;
    } else {
      output.textContent = "⚠️ Error: Could not generate prompt.";
    }

  } catch (error) {
    output.textContent = "❌ Server error. Please make sure backend is running.";
    console.error(error);
  }
});
