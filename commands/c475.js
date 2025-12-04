export default {
  name: "c475",
  description: "Auto command c475",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c475")
  }
}
