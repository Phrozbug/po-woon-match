'use client'

import { useState } from 'react'
import { Check, MapPin, Wind, TreePine, Euro, Users, ArrowRight, ArrowLeft } from 'lucide-react'

// Region definitions
const regions = {
  coteVermeille: {
    id: 'coteVermeille',
    name: 'Côte Vermeille',
    subtitle: 'Collioure / Banyuls',
    description: 'Jij kiest voor zon zonder harde wind en een prachtig uitzicht op zee. De Côte Vermeille biedt je een exclusieve kustlocatie met minder wind en een toeristische sfeer die perfect past bij jouw voorkeuren.',
    image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Côte Vermeille - Collioure en Banyuls met zeezicht',
    characteristics: ['Zeezicht', 'Minder wind', 'Toeristisch', 'Exclusief'],
  },
  vallespir: {
    id: 'vallespir',
    name: 'Vallespir',
    subtitle: 'Céret / Amélie-les-Bains',
    description: 'Jij kiest voor luwte en groen, daarom past Vallespir bij jou. Deze regio biedt een microklimaat met minder wind, groene heuvels, en een sterke Nederlandse expat community. Perfect voor wie rust en gezelligheid zoekt.',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Vallespir - Groene heuvels en bergen rond Céret',
    characteristics: ['Groen', 'Minder wind', 'Nederlandse community', 'Microklimaat'],
  },
  plaine: {
    id: 'plaine',
    name: 'La Plaine / Littoral',
    subtitle: 'Canet / Perpignan',
    description: 'Jij kiest voor betaalbaar wonen dicht bij het strand. De Plaine biedt vlakke, zonnige gebieden met goede toegang tot de kust. Wind maakt je niet uit, en je waardeert de nabijheid van voorzieningen.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'La Plaine - Strand en kust bij Canet en Perpignan',
    characteristics: ['Betaalbaar', 'Dicht bij strand', 'Vlak', 'Goede voorzieningen'],
  },
  conflent: {
    id: 'conflent',
    name: 'Conflent / Fenouillèdes',
    subtitle: 'Prades',
    description: 'Jij kiest voor authentieke natuur en echte seizoenen. Het Conflent biedt wilde bergnatuur, frisse lucht, en een echte Franse sfeer weg van het toerisme. Perfect voor wie rust en authenticiteit zoekt.',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Conflent - Bergnatuur en Pyreneeën bij Prades',
    characteristics: ['Authentiek', 'Bergnatuur', 'Betaalbaar', 'Echte seizoenen'],
  },
}

// Question definitions
const questions = [
  {
    id: 'climate',
    title: 'Klimaat & Wind',
    icon: Wind,
    options: [
      {
        id: 'A',
        text: 'Ik hou van zon, maar haat de harde wind (Tramontane).',
        scores: {
          coteVermeille: 3,
          vallespir: 3,
          plaine: 0,
          conflent: 1,
        },
      },
      {
        id: 'B',
        text: 'Wind maakt me niet uit, als de zon maar schijnt.',
        scores: {
          coteVermeille: 1,
          vallespir: 0,
          plaine: 3,
          conflent: 0,
        },
      },
      {
        id: 'C',
        text: 'Ik wil frisse berglucht en echte seizoenen.',
        scores: {
          coteVermeille: 0,
          vallespir: 1,
          plaine: 0,
          conflent: 3,
        },
      },
    ],
  },
  {
    id: 'environment',
    title: 'Omgeving',
    icon: TreePine,
    options: [
      {
        id: 'A',
        text: 'Ik wil de zee kunnen zien of ruiken.',
        scores: {
          coteVermeille: 3,
          vallespir: 0,
          plaine: 3,
          conflent: 0,
        },
      },
      {
        id: 'B',
        text: 'Ik wil groene heuvels en bergen.',
        scores: {
          coteVermeille: 1,
          vallespir: 3,
          plaine: 0,
          conflent: 3,
        },
      },
      {
        id: 'C',
        text: 'Ik wil in een bruisende stad/dorp met alles dichtbij.',
        scores: {
          coteVermeille: 1,
          vallespir: 1,
          plaine: 3,
          conflent: 0,
        },
      },
    ],
  },
  {
    id: 'budget',
    title: 'Budget',
    icon: Euro,
    options: [
      {
        id: 'A',
        text: 'Topsegment (> €500k).',
        scores: {
          coteVermeille: 3,
          vallespir: 1,
          plaine: 0,
          conflent: 0,
        },
      },
      {
        id: 'B',
        text: 'Middenklasse (€300k - €500k).',
        scores: {
          coteVermeille: 1,
          vallespir: 3,
          plaine: 1,
          conflent: 1,
        },
      },
      {
        id: 'C',
        text: 'Veel huis voor mijn geld (< €300k).',
        scores: {
          coteVermeille: 0,
          vallespir: 1,
          plaine: 3,
          conflent: 3,
        },
      },
    ],
  },
  {
    id: 'atmosphere',
    title: 'Sfeer',
    icon: Users,
    options: [
      {
        id: 'A',
        text: 'Internationale/Nederlandse community is fijn.',
        scores: {
          coteVermeille: 1,
          vallespir: 3,
          plaine: 1,
          conflent: 0,
        },
      },
      {
        id: 'B',
        text: 'Ik wil tussen de Fransen wonen, weg van toerisme.',
        scores: {
          coteVermeille: 0,
          vallespir: 0,
          plaine: 0,
          conflent: 3,
        },
      },
      {
        id: 'C',
        text: 'Toeristische reuring vind ik gezellig.',
        scores: {
          coteVermeille: 3,
          vallespir: 0,
          plaine: 2,
          conflent: 0,
        },
      },
    ],
  },
]

type Answer = {
  questionId: string
  optionId: string
}

export default function RegionWizard() {
  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState<Answer[]>([])
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [imageError, setImageError] = useState(false)

  const handleAnswer = (optionId: string) => {
    setSelectedOption(optionId)
    const newAnswer: Answer = {
      questionId: questions[currentStep].id,
      optionId,
    }
    const updatedAnswers = [...answers]
    updatedAnswers[currentStep] = newAnswer
    setAnswers(updatedAnswers)
  }

  const handleNext = () => {
    if (selectedOption) {
      setSelectedOption(null)
      if (currentStep < questions.length - 1) {
        setCurrentStep(currentStep + 1)
      } else {
        // Calculate result
        calculateResult()
      }
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
      setSelectedOption(answers[currentStep - 1]?.optionId || null)
    }
  }

  const calculateResult = () => {
    const scores = {
      coteVermeille: 0,
      vallespir: 0,
      plaine: 0,
      conflent: 0,
    }

    answers.forEach((answer) => {
      const question = questions.find((q) => q.id === answer.questionId)
      const option = question?.options.find((o) => o.id === answer.optionId)
      if (option) {
        Object.keys(scores).forEach((regionId) => {
          scores[regionId as keyof typeof scores] += option.scores[regionId as keyof typeof option.scores]
        })
      }
    })

    // Find the region with the highest score
    const maxScore = Math.max(...Object.values(scores))
    const winnerRegionId = Object.keys(scores).find(
      (key) => scores[key as keyof typeof scores] === maxScore
    ) as keyof typeof regions

    setCurrentStep(questions.length) // Move to result step
    setSelectedOption(winnerRegionId)
    setImageError(false) // Reset image error for new result
  }

  const resetWizard = () => {
    setCurrentStep(0)
    setAnswers([])
    setSelectedOption(null)
    setImageError(false)
  }

  const progress = ((currentStep + 1) / (questions.length + 1)) * 100
  const isResultStep = currentStep === questions.length
  const currentQuestion = questions[currentStep]
  const currentAnswer = answers[currentStep]

  if (isResultStep && selectedOption) {
    const resultRegion = regions[selectedOption as keyof typeof regions]
    const IconComponent = MapPin

    return (
      <div className="min-h-screen bg-gradient-to-br from-white via-navy-50 to-white py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            {/* Result Header */}
            <div className="bg-gradient-to-r from-navy-800 to-navy-900 text-white p-8 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-500 rounded-full mb-4">
                <Check className="w-8 h-8" />
              </div>
              <h1 className="text-3xl font-bold mb-2">Jouw Perfecte Match</h1>
              <p className="text-navy-200">We hebben de ideale regio voor jou gevonden</p>
            </div>

            {/* Result Content */}
            <div className="p-8">
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <IconComponent className="w-6 h-6 text-orange-500" />
                  <div>
                    <h2 className="text-3xl font-bold text-navy-900">{resultRegion.name}</h2>
                    <p className="text-navy-600 text-lg">{resultRegion.subtitle}</p>
                  </div>
                </div>
              </div>

              {/* Region Image */}
              <div className="mb-8 rounded-xl overflow-hidden shadow-lg">
                {!imageError ? (
                  <img
                    src={resultRegion.image}
                    alt={resultRegion.imageAlt}
                    className="w-full h-80 object-cover"
                    onError={() => setImageError(true)}
                  />
                ) : (
                  <div className="w-full h-80 bg-gradient-to-br from-navy-100 to-navy-200 flex items-center justify-center">
                    <div className="text-center text-navy-600">
                      <MapPin className="w-16 h-16 mx-auto mb-2 opacity-50" />
                      <p className="text-sm">Foto van {resultRegion.name}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Description */}
              <div className="mb-8">
                <p className="text-lg text-navy-700 leading-relaxed">{resultRegion.description}</p>
              </div>

              {/* Characteristics */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-navy-900 mb-4">Kenmerken</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {resultRegion.characteristics.map((char, index) => (
                    <div
                      key={index}
                      className="bg-navy-50 border border-navy-200 rounded-lg px-4 py-3 text-center text-navy-700 font-medium"
                    >
                      {char}
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={resetWizard}
                  className="flex-1 bg-navy-800 hover:bg-navy-900 text-white font-semibold py-4 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
                >
                  Opnieuw beginnen
                </button>
                <button
                  onClick={() => window.location.href = '/properties'}
                  className="flex-1 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-4 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
                >
                  Bekijk woningen
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-navy-50 to-white py-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-navy-900 mb-2">Lifestyle Matcher</h1>
          <p className="text-lg text-navy-600">Ontdek welke regio in de Pyrénées-Orientales het beste bij jou past</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-navy-700">
              Vraag {currentStep + 1} van {questions.length}
            </span>
            <span className="text-sm font-medium text-navy-700">{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-navy-200 rounded-full h-3 overflow-hidden">
            <div
              className="bg-gradient-to-r from-orange-500 to-orange-600 h-3 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-navy-800 to-navy-900 text-white p-6">
            <div className="flex items-center gap-3">
              {currentQuestion.icon && (
                <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center">
                  <currentQuestion.icon className="w-6 h-6" />
                </div>
              )}
              <h2 className="text-2xl font-bold">{currentQuestion.title}</h2>
            </div>
          </div>

          <div className="p-6">
            <div className="space-y-4">
              {currentQuestion.options.map((option) => {
                const isSelected = selectedOption === option.id || currentAnswer?.optionId === option.id
                return (
                  <button
                    key={option.id}
                    onClick={() => handleAnswer(option.id)}
                    className={`w-full text-left p-5 rounded-xl border-2 transition-all duration-200 ${
                      isSelected
                        ? 'border-orange-500 bg-orange-50 shadow-md transform scale-[1.02]'
                        : 'border-navy-200 bg-white hover:border-navy-300 hover:shadow-md hover:bg-navy-50'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center mt-0.5 ${
                          isSelected
                            ? 'border-orange-500 bg-orange-500'
                            : 'border-navy-300'
                        }`}
                      >
                        {isSelected && <Check className="w-4 h-4 text-white" />}
                      </div>
                      <span className="flex-1 text-navy-800 font-medium text-lg leading-relaxed">
                        {option.text}
                      </span>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Navigation */}
          <div className="p-6 bg-navy-50 border-t border-navy-200 flex justify-between gap-4">
            <button
              onClick={handlePrevious}
              disabled={currentStep === 0}
              className={`px-6 py-3 rounded-lg font-semibold transition-colors duration-200 flex items-center gap-2 ${
                currentStep === 0
                  ? 'bg-navy-200 text-navy-400 cursor-not-allowed'
                  : 'bg-white text-navy-800 hover:bg-navy-100 border border-navy-300'
              }`}
            >
              <ArrowLeft className="w-5 h-5" />
              Vorige
            </button>
            <button
              onClick={handleNext}
              disabled={!selectedOption && !currentAnswer}
              className={`px-6 py-3 rounded-lg font-semibold transition-colors duration-200 flex items-center gap-2 ${
                selectedOption || currentAnswer
                  ? 'bg-orange-500 hover:bg-orange-600 text-white'
                  : 'bg-navy-200 text-navy-400 cursor-not-allowed'
              }`}
            >
              {currentStep === questions.length - 1 ? 'Bekijk resultaat' : 'Volgende'}
              {currentStep < questions.length - 1 && <ArrowRight className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

