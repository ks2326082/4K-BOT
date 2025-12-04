export default {
  name: "c208",
  description: "Auto command c208",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c208")
  }
}
