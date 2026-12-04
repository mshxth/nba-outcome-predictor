import React from 'react'

export const Section = ({ title, intro, children }) => (
  <div className="card">
    <h2 className="card-header">{title}</h2>
    {intro && <p className="text-neutral-400 mb-4">{intro}</p>}
    {children}
  </div>
)

export const Table = ({ head, rows, highlight }) => (
  <div className="overflow-x-auto">
    <table className="w-full text-sm">
      <thead>
        <tr className="border-b border-neutral-700 text-neutral-500">
          {head.map((h, i) => (
            <th key={h} className={`py-2 px-2 font-medium ${i ? 'text-right' : 'text-left'}`}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(row => (
          <tr key={row[0]} className={`border-b border-neutral-800 ${highlight?.(row) ? 'text-white font-semibold' : 'text-neutral-300'}`}>
            {row.map((cell, i) => (
              <td key={i} className={`py-2 px-2 ${i ? 'text-right tabular-nums' : 'text-left'}`}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)
