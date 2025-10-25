'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Shield, AlertTriangle, Bug, Leaf } from 'lucide-react'

interface DiseaseInfo {
  disease: string
  symptoms: string[]
  causes: string[]
  treatment: string
  prevention: string
  severity: 'Low' | 'Medium' | 'High'
}

export default function CropDiseaseAdvisor() {
  const [selectedCrop, setSelectedCrop] = useState('')
  const [diseases, setDiseases] = useState<DiseaseInfo[]>([])

  const crops = ['Rice', 'Wheat', 'Corn', 'Cotton', 'Sugarcane']

  const getDiseaseInfo = (crop: string) => {
    // TODO: Fetch from backend API
    const mockDiseases: Record<string, DiseaseInfo[]> = {
      Rice: [
        {
          disease: 'Rice Blast',
          symptoms: ['Diamond-shaped lesions on leaves', 'Gray centers with brown borders', 'White to gray center with dark border'],
          causes: ['Fungus Magnaporthe oryzae', 'High humidity', 'Temperature 25-30°C'],
          treatment: 'Apply fungicides like Tricyclazole or Carbendazim. Remove infected plant debris.',
          prevention: 'Use resistant varieties, proper spacing, avoid excessive nitrogen.',
          severity: 'High'
        },
        {
          disease: 'Bacterial Blight',
          symptoms: ['Water-soaked lesions on leaves', 'Yellow halos around lesions', 'Lesions turn brown and dry'],
          causes: ['Bacteria Xanthomonas oryzae', 'Wet conditions', 'Wounds on plants'],
          treatment: 'Copper-based bactericides. Remove infected plants.',
          prevention: 'Use certified seeds, avoid overhead irrigation.',
          severity: 'Medium'
        }
      ],
      Wheat: [
        {
          disease: 'Wheat Rust',
          symptoms: ['Orange to reddish-brown pustules on leaves', 'Yellowing of leaves', 'Reduced grain yield'],
          causes: ['Fungi Puccinia species', 'Moist conditions', 'Crowded plants'],
          treatment: 'Fungicides containing Triazole or Strobilurin.',
          prevention: 'Use resistant varieties, crop rotation.',
          severity: 'High'
        }
      ]
    }

    setDiseases(mockDiseases[crop] || [])
  }

  const handleCropChange = (crop: string) => {
    setSelectedCrop(crop)
    getDiseaseInfo(crop)
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'High': return 'text-red-400 bg-red-900/20'
      case 'Medium': return 'text-yellow-400 bg-yellow-900/20'
      case 'Low': return 'text-green-400 bg-green-900/20'
      default: return 'text-gray-400 bg-gray-900/20'
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-2">
        <Shield className="w-5 h-5 text-gold" />
        <h3 className="text-xl font-semibold text-gold">Crop Disease Advisor</h3>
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

      {diseases.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          {diseases.map((disease, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-gray-800 p-4 rounded-lg border border-gold/20"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <Bug className="w-5 h-5 text-red-400" />
                  <h4 className="text-lg font-semibold text-gold">{disease.disease}</h4>
                </div>
                <span className={`px-2 py-1 rounded text-xs font-medium ${getSeverityColor(disease.severity)}`}>
                  {disease.severity} Risk
                </span>
              </div>

              <div className="space-y-3">
                <div>
                  <h5 className="text-sm font-medium text-gold mb-1 flex items-center">
                    <AlertTriangle className="w-4 h-4 mr-1" />
                    Symptoms
                  </h5>
                  <ul className="text-sm text-gray-300 list-disc list-inside space-y-1">
                    {disease.symptoms.map((symptom, i) => (
                      <li key={i}>{symptom}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h5 className="text-sm font-medium text-gold mb-1">Causes</h5>
                  <ul className="text-sm text-gray-300 list-disc list-inside space-y-1">
                    {disease.causes.map((cause, i) => (
                      <li key={i}>{cause}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h5 className="text-sm font-medium text-gold mb-1">Treatment</h5>
                  <p className="text-sm text-gray-300">{disease.treatment}</p>
                </div>

                <div>
                  <h5 className="text-sm font-medium text-gold mb-1 flex items-center">
                    <Leaf className="w-4 h-4 mr-1" />
                    Prevention
                  </h5>
                  <p className="text-sm text-gray-300">{disease.prevention}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}

      {selectedCrop && diseases.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-green-900/20 border border-green-500/50 p-4 rounded-lg"
        >
          <div className="flex items-center space-x-2">
            <Shield className="w-5 h-5 text-green-400" />
            <p className="text-green-200">No major diseases reported for {selectedCrop}</p>
          </div>
        </motion.div>
      )}

      <div className="text-xs text-gray-400">
        Monitor crops regularly and consult local agricultural experts
      </div>
    </div>
  )
}
