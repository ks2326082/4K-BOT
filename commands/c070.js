export default {
  name: "c070",
  description: "Auto command c070",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c070")
  }
}
