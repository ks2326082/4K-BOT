export default {
  name: "c049",
  description: "Auto command c049",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c049")
  }
}
