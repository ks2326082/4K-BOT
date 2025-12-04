export default {
  name: "c275",
  description: "Auto command c275",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c275")
  }
}
