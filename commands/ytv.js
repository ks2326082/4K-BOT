export default {
  name: "ytv",
  description: "Descargar video YouTube (demo)",
  exec: async ({ sock, jid, args, sendText }) => {
    if (!args[0]) return await sendText(sock, jid, "Uso: /ytv <url>");
    await sendText(sock, jid, "Comenzando descarga de video (demo). URL: " + args[0]);
  }
}
