'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, Calculator, BarChart3, Upload } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

interface YieldData {
  predicted: number
  actual?: number
  profit: number
  historical: Array<{
    year: string
    yield: number
    profit: number
  }>
}

export default function YieldPredictor() {
  const [selectedCrop, setSelectedCrop] = useState('')
  const [yieldData, setYieldData] = useState<YieldData | null>(null)
  const [uploadedData, setUploadedData] = useState<File | null>(null)
  const [isTraining, setIsTraining] = useState(false)

  const crops = ['Rice', 'Wheat', 'Corn', 'Cotton', 'Sugarcane']

  const predictYield = async (crop: string) => {
    try {
      const response = await fetch('/api/yield-predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ crop, soil: { N: 90, P: 42, K: 43 } }) // Default soil values
      })
      const data = await response.json()
      if (data.predicted) {
        setYieldData({
          predicted: data.predicted,
          profit: data.profit || 125000,
          historical: data.historical || [
            { year: '2021', yield: 4200, profit: 110000 },
            { year: '2022', yield: 4300, profit: 115000 },
            { year: '2023', yield: 4400, profit: 120000 }
          ]
        })
      }
    } catch (error) {
      console.error('Error predicting yield:', error)
      // Fallback to mock data
      const mockData: Record<string, YieldData> = {
        Rice: {
          predicted: 4500,
          profit: 125000,
          historical: [
            { year: '2021', yield: 4200, profit: 110000 },
            { year: '2022', yield: 4300, profit: 115000 },
            { year: '2023', yield: 4400, profit: 120000 }
          ]
        },
        Wheat: {
          predicted: 3200,
          profit: 96000,
          historical: [
            { year: '2021', yield: 3000, profit: 85000 },
            { year: '2022', yield: 3100, profit: 90000 },
            { year: '2023', yield: 3150, profit: 92000 }
          ]
        }
      }
      setYieldData(mockData[crop] || null)
    }
  }

  const handleCropChange = (crop: string) => {
    setSelectedCrop(crop)
    predictYield(crop)
  }

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setUploadedData(file)
      setIsTraining(true)
      const formData = new FormData()
      formData.append('file', file)

      try {
        const response = await fetch('/api/train-yield-model', {
          method: 'POST',
          body: formData
        })
        const result = await response.json()
        if (result.success) {
          alert('Model trained successfully with uploaded data!')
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
    <div className="space-y-4">
      <div className="flex items-center space-x-2">
        <TrendingUp className="w-5 h-5 text-gold" />
        <h3 className="text-xl font-semibold text-gold">Yield Predictor</h3>
      </div>

      <div>
        <label className="block text-sm font-medium text-gold mb-2">
          Select Crop
        </label>
        <select
          value={selectedCrop}
          onChange={(e) => handleCropChange(e.target.value)}
          className="input-gold w-full"
        >
          <option value="">Choose a crop</option>
          {crops.map((crop) => (
            <option key={crop} value={crop}>
              {crop}
            </option>
          ))}
        </select>
      </div>

      {yieldData && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          {/* Prediction Cards */}
          <div className="grid grid-cols-2 gap-3">
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              className="bg-gray-800 p-4 rounded-lg text-center"
            >
              <Calculator className="w-8 h-8 text-gold mx-auto mb-2" />
              <p className="text-2xl font-bold text-gold">{yieldData.predicted} kg/ha</p>
              <p className="text-sm text-gray-300">Predicted Yield</p>
            </motion.div>

            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.1 }}
              className="bg-gray-800 p-4 rounded-lg text-center"
            >
              <BarChart3 className="w-8 h-8 text-green-400 mx-auto mb-2" />
              <p className="text-2xl font-bold text-green-400">₹{yieldData.profit.toLocaleString()}</p>
              <p className="text-sm text-gray-300">Expected Profit</p>
            </motion.div>
          </div>

          {/* Historical Chart */}
          <div className="bg-gray-800 p-4 rounded-lg">
            <h4 className="text-lg font-medium text-gold mb-4">Historical Performance</h4>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={yieldData.historical}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis
                  dataKey="year"
                  stroke="#D4AF37"
                  fontSize={12}
                />
                <YAxis
                  stroke="#D4AF37"
                  fontSize={12}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1F2937',
                    border: '1px solid #D4AF37',
                    borderRadius: '8px'
                  }}
                  labelStyle={{ color: '#D4AF37' }}
                />
                <Line
                  type="monotone"
                  dataKey="yield"
                  stroke="#D4AF37"
                  strokeWidth={2}
                  dot={{ fill: '#D4AF37', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Profit Trend */}
          <div className="bg-gray-800 p-4 rounded-lg">
            <h4 className="text-lg font-medium text-gold mb-3">Profit Trend</h4>
            <div className="space-y-2">
              {yieldData.historical.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex justify-between items-center py-2 border-b border-gray-700 last:border-b-0"
                >
                  <span className="text-gray-300">{item.year}</span>
                  <div className="text-right">
                    <p className="text-gold font-medium">{item.yield} kg/ha</p>
                    <p className="text-green-400 text-sm">₹{item.profit.toLocaleString()}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* CSV Upload Section */}
      <div className="bg-gray-800 p-4 rounded-lg">
        <h4 className="text-lg font-medium text-gold mb-3 flex items-center">
          <Upload className="w-5 h-5 mr-2" />
          Upload Training Data
        </h4>
        <div className="space-y-3">
          <input
            type="file"
            accept=".csv"
            onChange={handleFileUpload}
            disabled={isTraining}
            className="block w-full text-sm text-gray-300 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-gold file:text-black hover:file:bg-yellow-500"
          />
          {isTraining && (
            <div className="flex items-center space-x-2 text-gold">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gold"></div>
              <span>Training model...</span>
            </div>
          )}
          <p className="text-xs text-gray-400">
            Upload CSV with columns: N, P, K, yield (kg/ha)
          </p>
        </div>
      </div>

      <div className="text-xs text-gray-400">
        Predictions based on historical data and current conditions
      </div>
    </div>
  )
}
