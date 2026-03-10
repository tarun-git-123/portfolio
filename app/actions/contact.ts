"use server"

export async function sendContact(formData: FormData) {
  const name = formData.get("name")
  const email = formData.get("email")
  const message = formData.get("message")

  console.log("New Contact Message")
  console.log({
    name,
    email,
    message,
  })
}