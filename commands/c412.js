export default {
  name: "c412",
  description: "Auto command c412",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c412")
  }
}
