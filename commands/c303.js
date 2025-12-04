export default {
  name: "c303",
  description: "Auto command c303",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c303")
  }
}
