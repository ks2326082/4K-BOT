export default {
  name: "c220",
  description: "Auto command c220",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c220")
  }
}
