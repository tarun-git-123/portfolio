import { sendContact } from "../actions/contact"
export default function ContactPage() {
  return (
    <section className="py-20 max-w-2xl">

      <h1 className="text-4xl font-bold mb-6">
        Contact Me
      </h1>

      <p className="text-gray-400 mb-10">
        If you want to collaborate or have any questions,
        feel free to send me a message.
      </p>

      <form action={sendContact} className="space-y-6">

        <div>
          <label className="block mb-2 text-sm">
            Name
          </label>
          <input
            type="text"
            name="name"
            className="w-full border border-gray-700 bg-transparent rounded-lg p-3"
            placeholder="Your name"
          />
        </div>

        <div>
          <label className="block mb-2 text-sm">
            Email
          </label>
          <input
            type="email"
            name="email"
            className="w-full border border-gray-700 bg-transparent rounded-lg p-3"
            placeholder="your@email.com"
          />
        </div>

        <div>
          <label className="block mb-2 text-sm">
            Message
          </label>
          <textarea
            rows={5}
            name="message"
            className="w-full border border-gray-700 bg-transparent rounded-lg p-3"
            placeholder="Write your message..."
          />
        </div>

        <button
          className="bg-white text-black px-6 py-3 rounded-lg font-medium"
        >
          Send Message
        </button>

      </form>

    </section>
  )
}