export default {
  name: "c118",
  description: "Auto command c118",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c118")
  }
}
