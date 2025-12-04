export default {
  name: "yta",
  description: "Descargar audio de YouTube (demo)",
  exec: async ({ sock, jid, args, sendText }) => {
    if (!args[0]) return await sendText(sock, jid, "Uso: /yta <url>");
    await sendText(sock, jid, "Comenzando descarga de audio (demo). URL: " + args[0]);
    // Para producción: usa yt-dlp-exec o youtube-dl-exec para bajar y enviar archivo.
  }
}
