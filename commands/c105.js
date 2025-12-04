export default {
  name: "c105",
  description: "Auto command c105",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c105")
  }
}
