import React from 'react'
import { BiStats } from 'react-icons/bi'
import { FaChartLine, FaDatabase, FaBrain } from 'react-icons/fa'
import { featureLabels, windowText, count } from '../modelInfo'

const ModelStats = ({ modelStats }) => {
  return (
    <div className="space-y-6">
      {/* Overview Card */}
      <div className="card">
        <h2 className="card-header flex items-center gap-2">
          <BiStats className="text-nba-blue" />
          MODEL STATISTICS
        </h2>
        
        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center p-6 bg-gradient-to-br from-blue-900/30 to-blue-800/20 rounded-lg border border-blue-700">
            <FaChartLine className="text-5xl text-blue-400 mx-auto mb-3" />
            <div className="text-4xl font-bold text-blue-400">{modelStats.accuracy}%</div>
            <div className="text-gray-400 mt-2">Model Accuracy</div>
            <div className="text-sm text-gray-500 mt-1">
              {modelStats.test_season
                ? `Held-out ${modelStats.test_season} season`
                : 'Test Set Performance'}
            </div>
          </div>
          
          <div className="text-center p-6 bg-gradient-to-br from-green-900/30 to-green-800/20 rounded-lg border border-green-700">
            <FaDatabase className="text-5xl text-green-400 mx-auto mb-3" />
            <div className="text-4xl font-bold text-green-400">{count(modelStats.n_games)}</div>
            <div className="text-gray-400 mt-2">Games Trained On</div>
            <div className="text-sm text-gray-500 mt-1">Updates with each retrain</div>
          </div>
          
          <div className="text-center p-6 bg-gradient-to-br from-purple-900/30 to-purple-800/20 rounded-lg border border-purple-700">
            <FaBrain className="text-5xl text-purple-400 mx-auto mb-3" />
            <div className="text-4xl font-bold text-purple-400">{modelStats.features}</div>
            <div className="text-gray-400 mt-2">Features Used</div>
            <div className="text-sm text-gray-500 mt-1">Statistical Inputs</div>
          </div>
        </div>
      </div>

      {/* Model Details */}
      <div className="card">
        <h2 className="card-header">MODEL DETAILS</h2>
        
        <div className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-4 bg-gray-700/50 rounded-lg">
              <div className="text-sm text-gray-400">Model Type</div>
              <div className="text-lg font-semibold mt-1">{modelStats.model_type}</div>
            </div>
            
            <div className="p-4 bg-gray-700/50 rounded-lg">
              <div className="text-sm text-gray-400">Model Trained Through</div>
              <div className="text-lg font-semibold mt-1">{modelStats.trained_through || '—'}</div>
            </div>

            <div className="p-4 bg-gray-700/50 rounded-lg">
              <div className="text-sm text-gray-400">Held-Out Test Season</div>
              <div className="text-lg font-semibold mt-1">{modelStats.test_season || '—'}</div>
            </div>

            <div className="p-4 bg-gray-700/50 rounded-lg">
              <div className="text-sm text-gray-400">Game Data Through</div>
              <div className="text-lg font-semibold mt-1">{modelStats.data_through || '—'}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Used */}
      <div className="card">
        <h2 className="card-header">FEATURES USED IN PREDICTION</h2>
        <p className="text-sm text-gray-400 mb-3">
          Computed for both teams from their {windowText(modelStats.windows)}.
        </p>
        <ul className="grid md:grid-cols-2 gap-2">
          {featureLabels(modelStats.feature_names).map(label => (
            <li key={label} className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default ModelStats