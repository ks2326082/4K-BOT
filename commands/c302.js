export default {
  name: "c302",
  description: "Auto command c302",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c302")
  }
}
