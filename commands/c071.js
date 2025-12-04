export default {
  name: "c071",
  description: "Auto command c071",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c071")
  }
}
