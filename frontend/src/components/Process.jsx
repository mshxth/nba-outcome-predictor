import React from 'react'
import results from '../experiments.json'
import { Section, Table } from './ui'

const pct = (x) => `${x.toFixed(1)}%`

// Results of offline experiments. Numbers come from experiments.json (pipeline/export_experiments.py).
const Process = () => {
  const { nSeasons, firstSeason, lastSeason, models, windows, injuries, nested } = results
  const home = models.find(m => m.name.startsWith('Baseline'))
  const live = models.find(m => m.name.includes('(live)'))

  return (
    <div className="space-y-6">
      <Section
        title="How I Tested Models"
        intro={`The question for every change: would it have predicted past seasons better, using only what was known at the time?`}
      >
        <ul className="list-disc list-inside space-y-2 text-neutral-300">
          <li><strong className="text-white">Walk-forward testing:</strong> for each of {nSeasons} seasons ({firstSeason} to {lastSeason}), train on earlier seasons only, then predict that season.</li>
          <li><strong className="text-white">Tuning on the past:</strong> model settings are picked on the season just before the test season, never on the test season itself.</li>
          <li><strong className="text-white">Log loss</strong> is the main score. It rewards honest probabilities and punishes confident misses. Lower is better. Gaps under 0.002 count as a tie.</li>
          <li><strong className="text-white">A baseline to beat:</strong> always picking the home team is right {pct(home.acc)} of the time.</li>
        </ul>
      </Section>

      <Section title="Fixing a Data Leak" intro="The most important fix in this project.">
        <p className="text-neutral-300">
          An earlier version let information from the future into its inputs: it trained on stats from the very game it was
          predicting, and its injury inputs used full-season totals. I rebuilt the inputs to use only earlier games, then
          checked it by scrambling later results and confirming the inputs did not change.
        </p>
      </Section>

      <Section title="Comparing Models" intro={`Same inputs for every model, averaged over ${nSeasons} test seasons.`}>
        <Table
          head={['Model', 'Log loss', 'Accuracy']}
          rows={models.map(m => [m.name, m.logloss.toFixed(4), pct(m.acc)])}
          highlight={r => r[0].includes('(live)')}
        />
        <p className="text-neutral-400 mt-4">
          The simplest model, logistic regression, had the best or tied-best score. The fancier models did not earn their
          extra complexity, so the simple one is live ({pct(live.acc)} average accuracy).
        </p>
      </Section>

      <Section title="Choosing How Far Back to Look" intro="Logistic regression with different definitions of “recent form”.">
        <Table
          head={['Recent form window', 'Log loss', 'Accuracy']}
          rows={windows.map(w => [w.name, w.logloss.toFixed(4), pct(w.acc)])}
          highlight={r => r[0].includes('(live)')}
        />
        <p className="text-neutral-400 mt-4">
          Very short windows did worse, and adding a long window, counted in games, did best. As a check against
          cherry-picking, I also picked the window for each season using only earlier data: it scored {nested.picked.toFixed(4)} against{' '}
          {nested.original.toFixed(4)} for the original, and was better in {nested.better} of {nested.seasons} seasons.
        </p>
      </Section>

      <Section title="Do Injuries Help?" intro="Log loss with and without injury inputs.">
        <Table
          head={['Model', 'Without', 'With injuries']}
          rows={injuries.map(m => [m.name, m.without.toFixed(4), m.withInjuries.toFixed(4)])}
        />
        <p className="text-neutral-400 mt-4">
          For logistic regression the difference is a tie. LightGBM improved somewhat. The live model leaves injuries out.
        </p>
      </Section>
    </div>
  )
}

export default Process
