export default {
  name: "c357",
  description: "Auto command c357",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c357")
  }
}
