const ELEVENLABS_API_KEY = "sk_7d23d73c3cff28a40b47575595796f9c577a1f5d34b162cd"; // Replace with your actual key

fetch("https://api.elevenlabs.io/v1/text-to-speech/EXAVITQu4vr4xnSDxMaL", {
  method: "POST",
  headers: {
    "Accept": "audio/mpeg",
    "Content-Type": "application/json",
    "xi-api-key": ELEVENLABS_API_KEY,
  },
  body: JSON.stringify({
    text: "This is a test of the new ElevenLabs model.",
    model_id: "eleven_flash_v2_5", // NEW: Updated model
    voice_settings: {
      stability: 0.5,
      similarity_boost: 0.75,
    },
  }),
})
  .then(response => {
    console.log("Status:", response.status);
    console.log("OK:", response.ok);
    if (!response.ok) {
      return response.text();
    }
    return "Audio generated successfully!";
  })
  .then(data => console.log("Response:", data))
  .catch(error => console.error("Error:", error));
