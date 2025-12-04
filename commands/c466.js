export default {
  name: "c466",
  description: "Auto command c466",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c466")
  }
}
