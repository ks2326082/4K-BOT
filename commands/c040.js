export default {
  name: "c040",
  description: "Auto command c040",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c040")
  }
}
