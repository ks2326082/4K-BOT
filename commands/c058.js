export default {
  name: "c058",
  description: "Auto command c058",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c058")
  }
}
