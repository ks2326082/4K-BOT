export default {
  name: "c104",
  description: "Auto command c104",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c104")
  }
}
