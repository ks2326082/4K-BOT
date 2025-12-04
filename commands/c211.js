export default {
  name: "c211",
  description: "Auto command c211",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c211")
  }
}
