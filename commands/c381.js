export default {
  name: "c381",
  description: "Auto command c381",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c381")
  }
}
