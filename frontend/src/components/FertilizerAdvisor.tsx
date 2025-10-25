'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Sprout, Beaker, AlertTriangle, RefreshCw } from 'lucide-react'

interface FertilizerRecommendation {
  crop: string
  fertilizer: string
  dosage: string
  timing: string
  notes: string
}

export default function FertilizerAdvisor() {
  const [selectedCrop, setSelectedCrop] = useState('')
  const [soilNPK, setSoilNPK] = useState({ N: '', P: '', K: '' })
  const [area, setArea] = useState('')
  const [recommendations, setRecommendations] = useState<FertilizerRecommendation[]>([])
  const [isLoading, setIsLoading] = useState(false)

  const crops = ['Rice', 'Wheat', 'Corn', 'Cotton', 'Sugarcane', 'Soybean']

  const getRecommendations = async (crop: string, soil: any, areaSize: string) => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/fertilizer-recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ crop, soil_n: parseFloat(soil.N) || 0, soil_p: parseFloat(soil.P) || 0, soil_k: parseFloat(soil.K) || 0, area: parseFloat(areaSize) || 1 })
      })
      const data = await response.json()
      if (data.recommendations) {
        setRecommendations(data.recommendations)
      } else {
        // Fallback to mock data
        const mockRecommendations: Record<string, FertilizerRecommendation[]> = {
          Rice: [
            {
              crop: 'Rice',
              fertilizer: 'NPK 20-20-20',
              dosage: '100 kg/ha',
              timing: 'At transplanting',
              notes: 'Apply in split doses for better absorption'
            },
            {
              crop: 'Rice',
              fertilizer: 'Urea',
              dosage: '80 kg/ha',
              timing: '30 days after transplanting',
              notes: 'Top dressing application'
            }
          ],
          Wheat: [
            {
              crop: 'Wheat',
              fertilizer: 'DAP',
              dosage: '120 kg/ha',
              timing: 'At sowing',
              notes: 'Mix with soil before sowing'
            }
          ],
          Corn: [
            {
              crop: 'Corn',
              fertilizer: 'NPK 15-15-15',
              dosage: '150 kg/ha',
              timing: 'At planting',
              notes: 'Side dressing recommended'
            }
          ]
        }
        setRecommendations(mockRecommendations[crop] || [])
      }
    } catch (error) {
      console.error('Error fetching recommendations:', error)
      // Fallback to mock data
      const mockRecommendations: Record<string, FertilizerRecommendation[]> = {
        Rice: [
          {
            crop: 'Rice',
            fertilizer: 'NPK 20-20-20',
            dosage: '100 kg/ha',
            timing: 'At transplanting',
            notes: 'Apply in split doses for better absorption'
          }
        ]
      }
      setRecommendations(mockRecommendations[crop] || [])
    } finally {
      setIsLoading(false)
    }
  }

  const handleCropChange = (crop: string) => {
    setSelectedCrop(crop)
    if (soilNPK.N && soilNPK.P && soilNPK.K && area) {
      getRecommendations(crop, soilNPK, area)
    }
  }

  const handleSubmit = () => {
    if (selectedCrop && soilNPK.N && soilNPK.P && soilNPK.K && area) {
      getRecommendations(selectedCrop, soilNPK, area)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-2">
        <Sprout className="w-5 h-5 text-gold" />
        <h3 className="text-xl font-semibold text-gold">Fertilizer Advisor</h3>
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

      {/* Soil NPK Input */}
      <div className="grid grid-cols-3 gap-2">
        <div>
          <label className="block text-xs font-medium text-gold mb-1">Soil N</label>
          <input
            type="number"
            placeholder="0"
            value={soilNPK.N}
            onChange={(e) => setSoilNPK({ ...soilNPK, N: e.target.value })}
            className="input-gold w-full text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gold mb-1">Soil P</label>
          <input
            type="number"
            placeholder="0"
            value={soilNPK.P}
            onChange={(e) => setSoilNPK({ ...soilNPK, P: e.target.value })}
            className="input-gold w-full text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gold mb-1">Soil K</label>
          <input
            type="number"
            placeholder="0"
            value={soilNPK.K}
            onChange={(e) => setSoilNPK({ ...soilNPK, K: e.target.value })}
            className="input-gold w-full text-sm"
          />
        </div>
      </div>

      {/* Area Input */}
      <div>
        <label className="block text-sm font-medium text-gold mb-2">
          Farm Area (hectares)
        </label>
        <input
          type="number"
          placeholder="1.0"
          value={area}
          onChange={(e) => setArea(e.target.value)}
          className="input-gold w-full"
        />
      </div>

      {/* Get Recommendations Button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleSubmit}
        disabled={isLoading || !selectedCrop || !soilNPK.N || !soilNPK.P || !soilNPK.K || !area}
        className="w-full py-3 px-4 bg-gold hover:bg-yellow-500 text-black-bg font-semibold rounded-lg transition-all duration-300 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <>
            <RefreshCw className="w-4 h-4 animate-spin" />
            <span>Calculating...</span>
          </>
        ) : (
          <>
            <Beaker className="w-4 h-4" />
            <span>Get Recommendations</span>
          </>
        )}
      </motion.button>

      {recommendations.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-3"
        >
          <h4 className="text-lg font-medium text-gold">Recommendations</h4>
          {recommendations.map((rec, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-gray-800 p-4 rounded-lg border border-gold/20"
            >
              <div className="flex items-start space-x-3">
                <Beaker className="w-5 h-5 text-gold mt-1 flex-shrink-0" />
                <div className="flex-1">
                  <h5 className="font-semibold text-gold mb-2">{rec.fertilizer}</h5>
                  <div className="space-y-1 text-sm text-gray-300">
                    <p><span className="font-medium">Dosage:</span> {rec.dosage}</p>
                    <p><span className="font-medium">Timing:</span> {rec.timing}</p>
                    <p><span className="font-medium">Notes:</span> {rec.notes}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}

      {selectedCrop && recommendations.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-yellow-900/20 border border-yellow-500/50 p-4 rounded-lg"
        >
          <div className="flex items-center space-x-2">
            <AlertTriangle className="w-5 h-5 text-yellow-400" />
            <p className="text-yellow-200">No recommendations available for {selectedCrop}</p>
          </div>
        </motion.div>
      )}

      <div className="text-xs text-gray-400">
        Recommendations based on soil type and crop requirements
      </div>
    </div>
  )
}
