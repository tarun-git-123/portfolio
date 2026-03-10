import "./globals.css"
import Navbar from "@/components/navbar/Navbar"

export const metadata = {
  title: "Tarun Kumbhakar | Software Engineer",
  description: "Full Stack Developer Portfolio",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-black text-white">
        <Navbar />
        <main className="max-w-6xl mx-auto px-6">
          {children}
        </main>
      </body>
    </html>
  )
}