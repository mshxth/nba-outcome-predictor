import React from 'react'
import { featureLabels, windowText, count } from '../modelInfo'
import { Section } from './ui'

const EXPLAIN = {
  'Offensive Rating (ORtg)': 'Points scored per 100 possessions.',
  'Effective Field Goal % (eFG%)': 'Shooting accuracy, giving extra credit for three-pointers.',
  'Turnover % (TOV%)': 'How often possessions end by losing the ball.',
  'Offensive Rebound % (ORB%)': 'How often a team gets the ball back after its own missed shot.',
  'Back-to-back games': 'Whether the team also played the day before.'
}

const HowItWorks = ({ modelStats }) => {
  const steps = [
    ['Collect results', 'Box scores are pulled automatically from Basketball Reference.'],
    ['Summarize each team', `Each team's stats are averaged over its ${windowText(modelStats?.windows)}, and combined with what its opponent usually allows.`],
    ['Compare the matchup', 'The model weighs the home team against the away team, using only games played before the one being predicted.'],
    ['Give a probability', 'The output is a chance of winning, not a certainty. A 65% favorite still loses about 1 game in 3.']
  ]

  return (
    <div className="space-y-6">
      <Section title="How a Prediction Is Made">
        <ol className="space-y-4">
          {steps.map(([title, text], i) => (
            <li key={title} className="flex gap-4">
              <div className="shrink-0 w-8 h-8 rounded-full bg-orange-500 text-black font-bold flex items-center justify-center">{i + 1}</div>
              <div>
                <div className="font-semibold text-white">{title}</div>
                <div className="text-neutral-400">{text}</div>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="What the Model Looks At">
        {modelStats ? (
          <dl className="grid md:grid-cols-2 gap-4">
            {featureLabels(modelStats.feature_names).map(label => (
              <div key={label} className="stat-card">
                <dt className="font-semibold text-white">{label}</dt>
                <dd className="text-sm text-neutral-400 mt-1">{EXPLAIN[label]}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="text-neutral-500">Waiting for the server to send the model's inputs…</p>
        )}
      </Section>

      <Section title="What It Doesn't Know">
        <ul className="list-disc list-inside space-y-1 text-neutral-300">
          <li>Who is injured or resting. Injury inputs were tested but are not in the live model.</li>
          <li>Trades, new signings or coaching changes, until they show up in game results.</li>
          <li>Betting lines. This is not betting advice.</li>
        </ul>
        {modelStats?.n_games && (
          <p className="text-sm text-neutral-500 mt-4">
            The live model learned from {count(modelStats.n_games)} games through {modelStats.trained_through}.
          </p>
        )}
      </Section>
    </div>
  )
}

export default HowItWorks
