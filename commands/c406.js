export default {
  name: "c406",
  description: "Auto command c406",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c406")
  }
}
