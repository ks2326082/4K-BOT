export default {
  name: "c077",
  description: "Auto command c077",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c077")
  }
}
