export default {
  name: "c276",
  description: "Auto command c276",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c276")
  }
}
