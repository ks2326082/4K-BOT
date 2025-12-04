export default {
  name: "c236",
  description: "Auto command c236",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c236")
  }
}
