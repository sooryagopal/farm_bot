'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Mic, TrendingUp, Cloud, Sprout, DollarSign, User, X } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { useRouter } from 'next/navigation'
import VoiceBot from '@/components/VoiceBot'
import FertilizerAdvisor from '@/components/FertilizerAdvisor'
import YieldPredictor from '@/components/YieldPredictor'
import WeatherWidget from '@/components/WeatherWidget'
import ProfitLossCard from '@/components/ProfitLossCard'
import CropDiseaseAdvisor from '@/components/CropDiseaseAdvisor'

export default function FarmerDashboard() {
  const [farmerData, setFarmerData] = useState({
    name: 'Loading...',
    farmName: 'Loading...',
    lastLogin: 'Loading...',
    profitLoss: 0,
    totalYield: 0,
    cropsPlanted: [] as string[]
  })
  const [showProfileModal, setShowProfileModal] = useState(false)
  const [loading, setLoading] = useState(false)

  const { token, logout, user } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!token || !user) {
      console.log('Dashboard: No auth data, redirecting to login')
      router.push('/login/farmer')
      return
    }

    // Set farmer data from the authenticated user info
    setFarmerData({
      name: user.name || 'Unknown Farmer',
      farmName: user.farmName || 'My Farm',
      lastLogin: new Date().toISOString().split('T')[0],
      profitLoss: 15.5, // This could be fetched from an API if needed
      totalYield: 2500, // This could be fetched from an API if needed
      cropsPlanted: ['Rice', 'Wheat', 'Corn'] // This could be fetched from an API if needed
    })
  }, [token, user, router])

  if (loading) {
    return (
      <div className="min-h-screen bg-black-bg text-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gold mx-auto mb-4"></div>
          <p className="text-gray-300">Loading your dashboard...</p>
        </div>
      </div>
    )
  }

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
            <h1 className="text-4xl font-bold glow-text">Farmer Dashboard</h1>
            <p className="text-gray-300 mt-2">Welcome back, {farmerData.name}</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() => setShowProfileModal(true)}
            className="flex items-center space-x-2 bg-gold text-black-bg px-4 py-2 rounded-lg cursor-pointer"
          >
            <User className="w-5 h-5" />
            <span className="font-semibold">{farmerData.farmName}</span>
          </motion.button>
        </motion.div>

        {/* Stats Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
        >
          <ProfitLossCard profitLoss={farmerData.profitLoss} />
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="card-gold"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-300 text-sm">Total Yield</p>
                <p className="text-2xl font-bold text-gold">{farmerData.totalYield} kg</p>
              </div>
              <Sprout className="w-8 h-8 text-gold" />
            </div>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="card-gold"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-300 text-sm">Crops Planted</p>
                <p className="text-2xl font-bold text-gold">{farmerData.cropsPlanted.length}</p>
                <p className="text-sm text-gray-400">{farmerData.cropsPlanted.join(', ')}</p>
              </div>
              <TrendingUp className="w-8 h-8 text-gold" />
            </div>
          </motion.div>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {/* Voice Bot */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="card-gold"
          >
            <VoiceBot />
          </motion.div>

          {/* Weather Widget */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="card-gold"
          >
            <WeatherWidget />
          </motion.div>

          {/* Fertilizer Advisor */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="card-gold"
          >
            <FertilizerAdvisor />
          </motion.div>

          {/* Yield Predictor */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="card-gold"
          >
            <YieldPredictor />
          </motion.div>

          {/* Crop Disease Advisor */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="card-gold"
          >
            <CropDiseaseAdvisor />
          </motion.div>

          {/* Additional Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="card-gold"
          >
            <h3 className="text-xl font-semibold text-gold mb-4">Farm Health</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-300">Soil Quality</span>
                <span className="text-green-400">Good</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-300">Water Level</span>
                <span className="text-blue-400">Optimal</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-300">Pest Alert</span>
                <span className="text-yellow-400">Low</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Profile Modal */}
        {showProfileModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            onClick={() => setShowProfileModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="card-gold max-w-md w-full max-h-[80vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gold">Farmer Profile</h2>
                <button
                  onClick={() => setShowProfileModal(false)}
                  className="text-gold hover:text-gold-light"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {user && (
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center">
                      <User className="w-8 h-8 text-black-bg" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gold">{farmerData.name}</h3>
                      <p className="text-gray-300">{user.role}</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-300">Email:</span>
                      <span className="text-gold">{user.email}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">Farm Name:</span>
                      <span className="text-gold">{farmerData.farmName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">Total Yield:</span>
                      <span className="text-gold">{farmerData.totalYield} kg</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">Crops Planted:</span>
                      <span className="text-gold">{farmerData.cropsPlanted.join(', ')}</span>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
