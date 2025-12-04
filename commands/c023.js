export default {
  name: "c023",
  description: "Auto command c023",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c023")
  }
}
