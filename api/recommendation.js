export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Only POST requests allowed" });
  }

  const { skinType, concern } = req.body;

  if (!skinType || !concern) {
    return res.status(400).json({ error: "Missing input" });
  }

  const prompt = `You are DIALÉ, an AI skincare assistant. Suggest a skincare routine for a person with ${skinType} skin and concern: ${concern}. Keep it friendly and clear.`;

  try {
    const response = await fetch("https://api.generativeai.google/v1beta2/models/text-bison-001:generateText", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.GOOGLE_API_KEY}`
      },
      body: JSON.stringify({
        prompt: prompt,
        temperature: 0.7,
        maxOutputTokens: 300
      })
    });

    const data = await response.json();
    res.status(200).json({ recommendation: data.candidates[0].content });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to get AI recommendation" });
  }
}