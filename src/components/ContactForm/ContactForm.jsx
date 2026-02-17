import React, { useState } from 'react'
import Button from '../others/Button'

const ContactForm = () => {

  const [form, setForm] = useState({
    name: "",
    address: "",
    phone: "",
    dob: ""
  })

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    console.log(form)
    alert("Form submitted ✅")

    // reset form
    setForm({
      name: "",
      address: "",
      phone: "",
      dob: ""
    })
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-200 via-purple-200 to-pink-200 p-6">

      <div className="flex flex-col md:flex-row gap-10 backdrop-blur-xl bg-white/30 shadow-2xl rounded-3xl p-10 border border-white/40">

        <form onSubmit={handleSubmit} className="flex flex-col gap-5 w-[300px]">

          <h2 className="text-3xl font-bold text-purple-700">
            Contact Form
          </h2>

          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Write your name..."
            className="input"
          />

          <input
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="Enter address..."
            className="input"
          />

          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Enter number..."
            className="input"
          />

          <input
            name="dob"
            type="date"
            value={form.dob}
            onChange={handleChange}
            className="input"
          />

          <button type="submit">
            <Button/>
          </button>

        </form>

        <div className="flex justify-center items-center">
          <img
            src="img1.png"
            alt=""
            className="w-72 drop-shadow-2xl hover:scale-105 transition duration-500"
          />
        </div>

      </div>
    </div>
  )
}

export default ContactForm
