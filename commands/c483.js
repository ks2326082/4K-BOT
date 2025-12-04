export default {
  name: "c483",
  description: "Auto command c483",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c483")
  }
}
