export default {
  name: "c060",
  description: "Auto command c060",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c060")
  }
}
