export default {
  name: "c316",
  description: "Auto command c316",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c316")
  }
}
