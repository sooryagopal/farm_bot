'use client'

import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Mic, MicOff, Volume2, Languages } from 'lucide-react'

interface VoiceBotProps {
  className?: string
}

export default function VoiceBot({ className = '' }: VoiceBotProps) {
  const [isListening, setIsListening] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [response, setResponse] = useState('')
  const [language, setLanguage] = useState('en-US')
  const recognitionRef = useRef<SpeechRecognition | null>(null)
  const synthRef = useRef<SpeechSynthesis | null>(null)

  const languages = [
    { code: 'en-US', name: 'English' },
    { code: 'hi-IN', name: 'Hindi' },
    { code: 'ta-IN', name: 'Tamil' }
  ]

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
      const speechSynthesis = window.speechSynthesis

      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition()
        recognitionRef.current.continuous = false
        recognitionRef.current.interimResults = false
        recognitionRef.current.lang = language

        recognitionRef.current.onresult = (event) => {
          const result = event.results[0][0].transcript
          setTranscript(result)
          handleVoiceQuery(result)
        }

        recognitionRef.current.onend = () => {
          setIsListening(false)
        }
      }

      synthRef.current = speechSynthesis
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop()
      }
      if (synthRef.current) {
        synthRef.current.cancel()
      }
    }
  }, [language])

  const handleVoiceQuery = async (query: string) => {
    try {
      const response = await fetch('http://localhost:5000/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: query }),
      })

      if (response.ok) {
        const data = await response.json()
        setResponse(data.response)
        speakResponse(data.response)
      } else {
        const errorResponse = 'Sorry, I could not process your request. Please try again.'
        setResponse(errorResponse)
        speakResponse(errorResponse)
      }
    } catch (error) {
      const errorResponse = 'Network error. Please check your connection and try again.'
      setResponse(errorResponse)
      speakResponse(errorResponse)
    }
  }

  const speakResponse = (text: string) => {
    if (synthRef.current) {
      setIsSpeaking(true)
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = language
      utterance.onend = () => setIsSpeaking(false)
      synthRef.current.speak(utterance)
    }
  }

  const startListening = () => {
    if (recognitionRef.current && !isListening) {
      setIsListening(true)
      recognitionRef.current.start()
    }
  }

  const stopListening = () => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop()
    }
  }

  return (
    <div className={`space-y-4 ${className}`}>
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold text-gold">Voice Assistant</h3>
        <div className="flex items-center space-x-2">
          <Languages className="w-4 h-4 text-gold" />
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="bg-gray-800 border border-gold rounded px-2 py-1 text-sm text-gold"
          >
            {languages.map((lang) => (
              <option key={lang.code} value={lang.code} className="bg-gray-800 text-white">
                {lang.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-3">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={isListening ? stopListening : startListening}
          className={`w-full py-4 px-6 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center space-x-3 ${
            isListening
              ? 'bg-red-600 hover:bg-red-700 shadow-red-500/50'
              : 'bg-gold hover:bg-gold-light shadow-gold'
          }`}
        >
          {isListening ? (
            <>
              <MicOff className="w-6 h-6" />
              <span>Stop Listening</span>
            </>
          ) : (
            <>
              <Mic className="w-6 h-6 text-black-bg" />
              <span>Start Voice Query</span>
            </>
          )}
        </motion.button>

        {isSpeaking && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center space-x-2 text-gold"
          >
            <Volume2 className="w-4 h-4 animate-pulse" />
            <span className="text-sm">Speaking...</span>
          </motion.div>
        )}

        {transcript && (
          <div className="bg-gray-800 p-3 rounded-lg">
            <p className="text-sm text-gray-300 mb-1">You said:</p>
            <p className="text-gold font-medium">"{transcript}"</p>
          </div>
        )}

        {response && (
          <div className="bg-gray-800 p-3 rounded-lg">
            <p className="text-sm text-gray-300 mb-1">Assistant:</p>
            <p className="text-white">{response}</p>
          </div>
        )}
      </div>

      <div className="text-xs text-gray-400">
        Click the button and ask about weather, fertilizer, yield, or crop diseases
      </div>
    </div>
  )
}
