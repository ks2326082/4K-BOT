export default {
  name: "c253",
  description: "Auto command c253",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c253")
  }
}
