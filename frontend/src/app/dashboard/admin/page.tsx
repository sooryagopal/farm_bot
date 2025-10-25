'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Shield, Users, TrendingUp, Settings, BarChart3, UserCheck, UserX } from 'lucide-react'

export default function AdminDashboard() {
  const [adminData, setAdminData] = useState({
    totalUsers: 0,
    activeFarmers: 0,
    totalAdmins: 0,
    systemHealth: 'Good',
    recentActivity: [] as { id: number; action: string; time: string }[]
  })

  // Mock data - in real app, fetch from API
  useEffect(() => {
    setAdminData({
      totalUsers: 1250,
      activeFarmers: 1180,
      totalAdmins: 5,
      systemHealth: 'Good',
      recentActivity: [
        { id: 1, action: 'New farmer registered', time: '2 hours ago' },
        { id: 2, action: 'Yield prediction model updated', time: '4 hours ago' },
        { id: 3, action: 'Admin login from IP 192.168.1.1', time: '6 hours ago' },
      ]
    })
  }, [])

  return (
    <div className="min-h-screen bg-black-bg text-white p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <div>
            <h1 className="text-4xl font-bold glow-text">Admin Dashboard</h1>
            <p className="text-gray-300 mt-2">System Overview & Management</p>
          </div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-2 bg-gold text-black-bg px-4 py-2 rounded-lg"
          >
            <Shield className="w-5 h-5" />
            <span className="font-semibold">Admin Panel</span>
          </motion.div>
        </motion.div>

        {/* Stats Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
        >
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="card-gold"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-300 text-sm">Total Users</p>
                <p className="text-2xl font-bold text-gold">{adminData.totalUsers}</p>
              </div>
              <Users className="w-8 h-8 text-gold" />
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            className="card-gold"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-300 text-sm">Active Farmers</p>
                <p className="text-2xl font-bold text-gold">{adminData.activeFarmers}</p>
              </div>
              <UserCheck className="w-8 h-8 text-gold" />
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            className="card-gold"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-300 text-sm">Total Admins</p>
                <p className="text-2xl font-bold text-gold">{adminData.totalAdmins}</p>
              </div>
              <Shield className="w-8 h-8 text-gold" />
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            className="card-gold"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-300 text-sm">System Health</p>
                <p className="text-2xl font-bold text-green-400">{adminData.systemHealth}</p>
              </div>
              <BarChart3 className="w-8 h-8 text-gold" />
            </div>
          </motion.div>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* User Management */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="card-gold"
          >
            <h3 className="text-xl font-semibold text-gold mb-4 flex items-center">
              <Users className="w-5 h-5 mr-2" />
              User Management
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Farmers</span>
                <span className="text-gold font-semibold">{adminData.activeFarmers}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Admins</span>
                <span className="text-gold font-semibold">{adminData.totalAdmins}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Inactive Users</span>
                <span className="text-red-400 font-semibold">{adminData.totalUsers - adminData.activeFarmers}</span>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-gold w-full mt-4"
            >
              Manage Users
            </motion.button>
          </motion.div>

          {/* System Settings */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="card-gold"
          >
            <h3 className="text-xl font-semibold text-gold mb-4 flex items-center">
              <Settings className="w-5 h-5 mr-2" />
              System Settings
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-300">API Status</span>
                <span className="text-green-400">Online</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Database</span>
                <span className="text-green-400">Connected</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">ML Models</span>
                <span className="text-green-400">Loaded</span>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-gold w-full mt-4"
            >
              System Config
            </motion.button>
          </motion.div>

          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="card-gold lg:col-span-2"
          >
            <h3 className="text-xl font-semibold text-gold mb-4 flex items-center">
              <TrendingUp className="w-5 h-5 mr-2" />
              Recent Activity
            </h3>
            <div className="space-y-3">
              {adminData.recentActivity.map((activity) => (
                <div key={activity.id} className="flex justify-between items-center py-2 border-b border-gray-700">
                  <span className="text-gray-300">{activity.action}</span>
                  <span className="text-sm text-gray-500">{activity.time}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
