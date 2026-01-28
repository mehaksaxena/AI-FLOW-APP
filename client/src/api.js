export const askAI = async (prompt) => {

      const res = await fetch(" https://ai-flow-app.onrender.com/api/ask-ai", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt }),
  });
  return res.json();
};

export const saveToDB = async (prompt, response) => {

      await fetch("https://ai-flow-app.onrender.com/api/save", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt, response }),
  });
};
