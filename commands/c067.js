export default {
  name: "c067",
  description: "Auto command c067",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c067")
  }
}
