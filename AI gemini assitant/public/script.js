
async function askGemini() {

  const question =
    document.getElementById("question").value.trim();

  const mode =
    document.getElementById("mode").value;

  const answer =
    document.getElementById("answer");

  const loading =
    document.getElementById("loading");

  const button =
    document.getElementById("sendBtn");

  // Check empty input
  if (!question) {
    answer.textContent = "Please enter a question first.";
    return;
  }

  // Show loading message
  loading.textContent = "Gemini is thinking...";
  button.disabled = true;
  answer.textContent = "";

  try {

    // Send question to backend
    const response = await fetch("/api/chat", {

      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        question: question,
        mode: mode
      })

    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Something went wrong.");
    }

    // Display AI response
    answer.textContent = data.answer;

  } catch (error) {

    answer.textContent =
      "Error: " + error.message;

  } finally {

    loading.textContent = "";
    button.disabled = false;

  }

}
