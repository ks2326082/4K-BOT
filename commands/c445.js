export default {
  name: "c445",
  description: "Auto command c445",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c445")
  }
}
