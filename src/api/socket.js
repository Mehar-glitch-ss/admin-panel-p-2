import { ENDPOINTS } from "./endPoints";

export function connectToCreditSocket(onMessage, onError) {
  try {
    // Create WebSocket connection
    const socket = new WebSocket(ENDPOINTS.wsCredits);

    // Connection opened
    socket.onopen = () => {
      console.log("✅ WebSocket connected:", ENDPOINTS.wsCredits);
    };

    // Listen for messages from backend
    socket.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        console.log("📩 Real-time credit update:", data);
        if (onMessage) onMessage(data);
      } catch (err) {
        console.error("❌ Error parsing WebSocket message:", err);
      }
    };

    // Handle errors
    socket.onerror = (error) => {
      console.error("❌ WebSocket error:", error);
      if (onError) onError(error);
    };

    // Handle disconnection
    socket.onclose = () => {
      console.log("⚠️ WebSocket closed");
    };

    return socket;
  } catch (err) {
    console.error("❌ Failed to connect WebSocket:", err);
    if (onError) onError(err);
  }
}
