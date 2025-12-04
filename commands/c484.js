export default {
  name: "c484",
  description: "Auto command c484",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c484")
  }
}
