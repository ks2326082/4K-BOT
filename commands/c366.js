export default {
  name: "c366",
  description: "Auto command c366",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c366")
  }
}
