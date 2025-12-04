export default {
  name: "c264",
  description: "Auto command c264",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c264")
  }
}
