export default {
  name: "c343",
  description: "Auto command c343",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c343")
  }
}
