export default {
  name: "c438",
  description: "Auto command c438",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c438")
  }
}
