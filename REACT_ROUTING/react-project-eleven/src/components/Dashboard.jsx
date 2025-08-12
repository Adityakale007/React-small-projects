import React from 'react'
import { Outlet } from 'react-router-dom'

const Dashboard = () => {
  return (
    <div>
      Dasboard Page
      <Outlet />
    </div>
  )
}

export default Dashboard
