export default {
  name: "c161",
  description: "Auto command c161",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c161")
  }
}
