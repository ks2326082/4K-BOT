export default {
  name: "menu",
  description: "Muestra el menú",
  exec: async ({ sock, jid, sendText }) => {
    const txt = `🔥 *4K BOT - MENU*
/ping - Pong
/menu - Este menú
/mention - Menciona 5 contactos (demo)
/sticker - Convierte imagen a sticker (si envias imagen primero)
/yta [url] - Descargar audio (demo)
/ytv [url] - Descargar video (demo)
`;
    await sendText(sock, jid, txt);
  }
}
