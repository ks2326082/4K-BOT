export default {
  name: "c361",
  description: "Auto command c361",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c361")
  }
}
