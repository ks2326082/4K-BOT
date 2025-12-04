export default {
  name: "c464",
  description: "Auto command c464",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c464")
  }
}
