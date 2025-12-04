export default {
  name: "c154",
  description: "Auto command c154",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c154")
  }
}
