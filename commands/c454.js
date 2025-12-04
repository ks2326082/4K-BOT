export default {
  name: "c454",
  description: "Auto command c454",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c454")
  }
}
