import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Header from './Header'
import Sidebar from './Sidebar'

const Admin = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const [notifications, setNotifications] = useState([
    { id: 1, message: "New order received", read: false },
    { id: 2, message: "Product stock is low", read: false },
    { id: 3, message: "User registered", read: true },
  ])

  return (
    <div className="flex min-h-screen w-full bg-gray-100">
      <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />

      <div className="flex flex-1 flex-col">
        <Header
          setOpen={setSidebarOpen}
          notifications={notifications}
          setNotifications={setNotifications}
        />

        <main className="flex-1 p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Admin
