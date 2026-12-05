import results from './experiments.json'

// Everything shown about the model comes from /api/stats, so it follows each retrain.
const LABELS = {
  'ORtg': 'Offensive Rating (ORtg)',
  'eFG%': 'Effective Field Goal % (eFG%)',
  'TOV%': 'Turnover % (TOV%)',
  'ORB%': 'Offensive Rebound % (ORB%)',
  'B2B': 'Back-to-back games',
  'Injury Value': 'Injury impact (value)',
  'Injury Advanced': 'Injury impact (advanced)'
}

export const featureLabels = (names = []) =>
  [...new Set(names.map(n => n.replace(/^(Home|Away) /, '')))].map(n => LABELS[n] || n)

export const windowText = (windows) =>
  windows?.length
    ? `last ${windows.slice(0, -1).join(', ')}${windows.length > 1 ? ' and ' : ''}${windows.at(-1)} games`
    : 'recent games'

export const count = (n) => (n ? n.toLocaleString() : '—')

// The one headline accuracy used across the site: the live model's average over all test seasons.
// A single season swings more, so it is only shown labelled with its season.
export const typicalAccuracy = {
  value: results.models.find(m => m.name.includes('(live)')).acc.toFixed(1),
  homeBaseline: results.models.find(m => m.name.startsWith('Baseline')).acc.toFixed(1),
  seasons: results.nSeasons
}
