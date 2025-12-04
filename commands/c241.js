export default {
  name: "c241",
  description: "Auto command c241",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c241")
  }
}
