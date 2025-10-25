'use client'

import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, DollarSign, Upload } from 'lucide-react'
import { useState } from 'react'

interface ProfitLossCardProps {
  profitLoss: number
}

export default function ProfitLossCard({ profitLoss }: ProfitLossCardProps) {
  const [uploadedData, setUploadedData] = useState<File | null>(null)
  const [isTraining, setIsTraining] = useState(false)
  const isProfit = profitLoss >= 0
  const percentage = Math.abs(profitLoss)

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setUploadedData(file)
      setIsTraining(true)
      const formData = new FormData()
      formData.append('file', file)

      try {
        const response = await fetch('/api/train-price-model', {
          method: 'POST',
          body: formData
        })
        const result = await response.json()
        if (result.success) {
          alert('Price prediction model trained successfully!')
        }
      } catch (error) {
        console.error('Error training model:', error)
        alert('Failed to train model. Please try again.')
      } finally {
        setIsTraining(false)
      }
    }
  }

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="card-gold"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-300 text-sm">Profit/Loss</p>
          <p className={`text-2xl font-bold ${isProfit ? 'text-green-400' : 'text-red-400'}`}>
            {isProfit ? '+' : '-'}{percentage}%
          </p>
          <p className="text-xs text-gray-400 mt-1">
            {isProfit ? 'Above' : 'Below'} expected returns
          </p>
        </div>
        <div className={`p-3 rounded-full ${isProfit ? 'bg-green-900/20' : 'bg-red-900/20'}`}>
          {isProfit ? (
            <TrendingUp className={`w-8 h-8 ${isProfit ? 'text-green-400' : 'text-red-400'}`} />
          ) : (
            <TrendingDown className={`w-8 h-8 ${isProfit ? 'text-green-400' : 'text-red-400'}`} />
          )}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mt-4">
        <div className="flex justify-between text-xs text-gray-400 mb-1">
          <span>Performance</span>
          <span>{percentage}%</span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-2">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(percentage, 100)}%` }}
            transition={{ duration: 1, delay: 0.5 }}
            className={`h-2 rounded-full ${isProfit ? 'bg-green-400' : 'bg-red-400'}`}
          />
        </div>
      </div>

      {/* CSV Upload for Price Prediction */}
      <div className="mt-4 pt-4 border-t border-gray-600">
        <div className="flex items-center space-x-2 mb-2">
          <Upload className="w-4 h-4 text-gold" />
          <span className="text-sm text-gold">Update Price Model</span>
        </div>
        <input
          type="file"
          accept=".csv"
          onChange={handleFileUpload}
          disabled={isTraining}
          className="block w-full text-xs text-gray-300 file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:text-xs file:font-medium file:bg-gold file:text-black hover:file:bg-yellow-500"
        />
        {isTraining && (
          <div className="flex items-center space-x-1 mt-1 text-gold text-xs">
            <div className="animate-spin rounded-full h-3 w-3 border-b border-gold"></div>
            <span>Training...</span>
          </div>
        )}
        <p className="text-xs text-gray-400 mt-1">
          CSV: year, price
        </p>
      </div>
    </motion.div>
  )
}
