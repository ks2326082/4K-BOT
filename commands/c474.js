export default {
  name: "c474",
  description: "Auto command c474",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c474")
  }
}
