export default {
  name: "c053",
  description: "Auto command c053",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c053")
  }
}
