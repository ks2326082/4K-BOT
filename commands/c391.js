export default {
  name: "c391",
  description: "Auto command c391",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c391")
  }
}
