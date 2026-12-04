import React from 'react'
import { count } from '../modelInfo'
import { Section } from './ui'

const Stat = ({ value, label, note }) => (
  <div className="stat-card">
    <div className="text-3xl font-bold text-white">{value}</div>
    <div className="text-neutral-300 mt-1 font-medium">{label}</div>
    <div className="text-sm text-neutral-500 mt-2">{note}</div>
  </div>
)

// Only facts about the model that is live right now; everything comes from /api/stats.
const ModelStats = ({ modelStats }) => (
  <div className="space-y-6">
    <Section
      title="The Model Running Right Now"
      intro="These numbers describe the model that makes the predictions on this site. They update automatically when it is retrained."
    >
      <div className="grid md:grid-cols-3 gap-4">
        <Stat
          value={`${modelStats.accuracy}%`}
          label="Accuracy"
          note={`Share of winners picked correctly in the ${modelStats.test_season || 'held-out'} season, which this test model never trained on. One season is noisy; see My Process for the 10-season average.`}
        />
        <Stat
          value={count(modelStats.n_games)}
          label="Games learned from"
          note="After testing, the live model is refit on all of these games."
        />
        <Stat
          value={modelStats.features ?? '—'}
          label="Inputs per game"
          note="A handful of team stats for the home team and the away team."
        />
      </div>
    </Section>

    <Section title="Freshness" intro="Game results are collected automatically, and the model is retrained weekly.">
      <div className="grid md:grid-cols-3 gap-4">
        <Stat value={modelStats.data_through || '—'} label="Game data through" note="Predictions use every game up to this date." />
        <Stat value={modelStats.trained_through || '—'} label="Model trained through" note="The last game included in the most recent retrain." />
        <Stat value={modelStats.model_type} label="Model type" note="Chosen after comparing several kinds of model." />
      </div>
    </Section>
  </div>
)

export default ModelStats
