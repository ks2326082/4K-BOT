export default {
  name: "c251",
  description: "Auto command c251",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c251")
  }
}
