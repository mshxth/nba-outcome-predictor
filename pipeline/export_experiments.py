"""Summarize the walk-forward result CSVs into frontend/src/experiments.json (shown on the "My Process" tab).

Every number on that tab comes from this script. Re-run it after re-running the experiments:
    python3 pipeline/export_experiments.py
"""
import json
from pathlib import Path

import pandas as pd

ROOT = Path(__file__).resolve().parent.parent
RES = ROOT / 'results'
OUT = ROOT / 'frontend' / 'src' / 'experiments.json'


def mean(df):
    m = df[['logloss', 'acc']].mean()
    return {'logloss': round(float(m['logloss']), 4), 'acc': round(float(m['acc']) * 100, 2)}


def model_rows(path):
    d = pd.read_csv(RES / path)
    pick = lambda role, fam=None: d[(d.role == role) & ((d.family == fam) if fam else True)]
    rows = {
        'baseline_home': mean(pick('baseline_home')[lambda x: x.window == 'all']),
        'lr': mean(pick('baseline_lr')),
        'mlp': mean(pick('selected', 'mlp')),
        'lgbm': mean(pick('selected', 'lgbm')),
        'rf': mean(pick('selected', 'rf')),
        'ensemble': mean(d[(d.role == 'ensemble') & (d.config == 'lr+lgbm')]),
    }
    return rows, sorted(d.test_season.unique())


def main():
    base, seasons = model_rows('per_model_gw_10feat.csv')
    injuries, _ = model_rows('per_model_gw_14feat.csv')
    names = [('lr', 'Logistic regression (live)'), ('ensemble', 'Ensemble: logistic + LightGBM'),
             ('mlp', 'Neural network (MLP)'), ('lgbm', 'LightGBM (boosted trees)'), ('rf', 'Random forest'),
             ('baseline_home', 'Baseline: always pick the home team')]
    models = [dict(name=label, **base[k]) for k, label in names]
    models.sort(key=lambda r: r['logloss'])

    inj = [dict(name=label.replace(' (live)', ''), without=base[k]['logloss'], withInjuries=injuries[k]['logloss'])
           for k, label in names if k != 'baseline_home']

    lr = pd.read_csv(RES / 'game_windows_lr.csv')
    lr = lr[(lr.window == 'all') & (lr.role == 'baseline_lr')]
    grid = pd.read_csv(RES / 'game_windows_grid.csv').set_index('setup')
    from_grid = lambda s: {'logloss': round(float(grid.loc[s, 'll_all_history']), 4),
                           'acc': round(float(grid.loc[s, 'acc_all']) * 100, 2)}
    windows = [
        dict(name='Last 3 and 15 games', **mean(lr[lr.setup == 'games 3+15 blended'])),
        dict(name='Last 7 and 30 days (original)', **mean(lr[lr.setup.str.startswith('days 7+30')])),
        dict(name='Last 10 and 30 games', **from_grid('games (10, 30)')),
        dict(name='Last 10, 30 and 90 games (live)', **base['lr']),
    ]

    # Honest check on window choice: for each season, pick the window using only the season before it.
    # Both search rounds' candidates together.
    n = pd.concat([pd.read_csv(RES / f) for f in ('game_windows_nested.csv', 'game_windows_nested2.csv')])
    n = n.drop_duplicates(['cand', 'season']).reset_index(drop=True)
    picked = n.loc[n.groupby('season')['val'].idxmin()].set_index('season')
    old = n[n.cand == 'days 7+30'].set_index('season')
    nested = {'picked': round(float(picked.test.mean()), 4), 'original': round(float(old.test.mean()), 4),
              'better': int((picked.test < old.test.loc[picked.index]).sum()), 'seasons': int(len(picked))}

    out = {'firstSeason': seasons[0], 'lastSeason': seasons[-1], 'nSeasons': len(seasons),
           'models': models, 'injuries': inj, 'windows': windows, 'nested': nested}
    OUT.write_text(json.dumps(out, indent=2) + '\n')
    print(json.dumps(out, indent=2))


if __name__ == '__main__':
    main()
