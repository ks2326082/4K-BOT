export default {
  name: "c075",
  description: "Auto command c075",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c075")
  }
}
