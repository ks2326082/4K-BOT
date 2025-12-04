export default {
  name: "c310",
  description: "Auto command c310",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c310")
  }
}
