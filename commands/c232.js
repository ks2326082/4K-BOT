export default {
  name: "c232",
  description: "Auto command c232",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c232")
  }
}
