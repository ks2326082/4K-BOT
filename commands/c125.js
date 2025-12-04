export default {
  name: "c125",
  description: "Auto command c125",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c125")
  }
}
