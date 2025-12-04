export default {
  name: "c103",
  description: "Auto command c103",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c103")
  }
}
