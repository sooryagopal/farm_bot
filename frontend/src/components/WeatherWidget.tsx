'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Cloud, Sun, CloudRain, Thermometer, Droplets, Wind } from 'lucide-react'

interface WeatherData {
  temperature: number
  humidity: number
  condition: string
  windSpeed: number
  forecast: Array<{
    day: string
    temp: number
    condition: string
  }>
}

export default function WeatherWidget() {
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // TODO: Fetch from weather API
    const mockWeather: WeatherData = {
      temperature: 28,
      humidity: 65,
      condition: 'Partly Cloudy',
      windSpeed: 12,
      forecast: [
        { day: 'Today', temp: 28, condition: 'Cloudy' },
        { day: 'Tomorrow', temp: 30, condition: 'Sunny' },
        { day: 'Day 3', temp: 27, condition: 'Rain' }
      ]
    }

    setTimeout(() => {
      setWeather(mockWeather)
      setLoading(false)
    }, 1000)
  }, [])

  const getWeatherIcon = (condition: string) => {
    switch (condition.toLowerCase()) {
      case 'sunny':
        return <Sun className="w-8 h-8 text-yellow-400" />
      case 'rain':
      case 'rainy':
        return <CloudRain className="w-8 h-8 text-blue-400" />
      default:
        return <Cloud className="w-8 h-8 text-gray-400" />
    }
  }

  if (loading) {
    return (
      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-gold">Weather Forecast</h3>
        <div className="animate-pulse space-y-3">
          <div className="h-20 bg-gray-700 rounded"></div>
          <div className="h-16 bg-gray-700 rounded"></div>
        </div>
      </div>
    )
  }

  if (!weather) return null

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold text-gold">Weather Forecast</h3>

      {/* Current Weather */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gray-800 p-4 rounded-lg"
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-3">
            {getWeatherIcon(weather.condition)}
            <div>
              <p className="text-2xl font-bold text-gold">{weather.temperature}°C</p>
              <p className="text-gray-300 text-sm">{weather.condition}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center space-x-2">
            <Droplets className="w-4 h-4 text-blue-400" />
            <span className="text-gray-300">{weather.humidity}% Humidity</span>
          </div>
          <div className="flex items-center space-x-2">
            <Wind className="w-4 h-4 text-gray-400" />
            <span className="text-gray-300">{weather.windSpeed} km/h</span>
          </div>
        </div>
      </motion.div>

      {/* 3-Day Forecast */}
      <div className="space-y-2">
        <h4 className="text-lg font-medium text-gold">3-Day Forecast</h4>
        {weather.forecast.map((day, index) => (
          <motion.div
            key={day.day}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-center justify-between bg-gray-800 p-3 rounded-lg"
          >
            <div className="flex items-center space-x-3">
              {getWeatherIcon(day.condition)}
              <span className="text-gray-300 font-medium">{day.day}</span>
            </div>
            <span className="text-gold font-semibold">{day.temp}°C</span>
          </motion.div>
        ))}
      </div>

      <div className="text-xs text-gray-400">
        Weather data helps optimize farming decisions
      </div>
    </div>
  )
}
