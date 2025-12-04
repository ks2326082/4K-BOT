export default {
  name: "sticker",
  description: "Convertir imagen enviada a sticker (demo)",
  exec: async ({ sock, m, jid, sendText }) => {
    try {
      // Este demo asume mensaje con imagen recibido recientemente.
      // Implementación real requiere descargar media y enviar webp
      await sendText(sock, jid, "Función sticker demo. Implementa descarga y conversión en tu entorno.");
    } catch (e) {
      await sendText(sock, jid, "Error sticker: " + String(e));
    }
  }
}
