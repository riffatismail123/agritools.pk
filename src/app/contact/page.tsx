"use client"

import { useState } from "react"

export default function ContactPage() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  })

  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState<{
    success?: string
    error?: string
  }>({})

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {

    e.preventDefault()
    setLoading(true)
    setStatus({})

    try {

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      })

      const data = await res.json()

      if (data.success) {

        setStatus({ success: "Message sent successfully ✅" })

        setForm({
          name: "",
          email: "",
          message: ""
        })

      } else {

        setStatus({ error: "Failed to send message ❌" })

      }

    } catch (error) {

      setStatus({ error: "Server error ❌" })

    }

    setLoading(false)

  }

  return (

    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">

      <div className="w-full max-w-xl bg-white shadow-xl rounded-xl p-8">

        <h1 className="text-3xl font-bold text-center mb-6">
          Contact Us
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            name="name"
            required
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="email"
            name="email"
            required
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
          />

          <textarea
            name="message"
            rows={5}
            required
            placeholder="Your Message"
            value={form.message}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>

        </form>

        {status.success && (
          <p className="text-green-600 text-center mt-4">
            {status.success}
          </p>
        )}

        {status.error && (
          <p className="text-red-600 text-center mt-4">
            {status.error}
          </p>
        )}

      </div>

    </div>

  )
}