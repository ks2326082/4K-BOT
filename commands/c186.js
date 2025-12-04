export default {
  name: "c186",
  description: "Auto command c186",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c186")
  }
}
