export default {
  name: "c437",
  description: "Auto command c437",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c437")
  }
}
