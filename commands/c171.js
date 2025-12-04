export default {
  name: "c171",
  description: "Auto command c171",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c171")
  }
}
