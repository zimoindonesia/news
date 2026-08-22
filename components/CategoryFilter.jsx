'use client'

import { KNOWN_CATEGORIES } from '@/lib/sources'

export default function CategoryFilter({ activeCategory, onChange }) {
  return (
    <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-thin pb-1">
      {KNOWN_CATEGORIES.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onChange?.(cat.id)}
          className={`flex-shrink-0 px-4 py-1.5 text-sm font-medium rounded-full border transition-all duration-200 ${
            activeCategory === cat.id
              ? 'bg-primary border-primary text-white shadow-md shadow-primary/30'
              : 'bg-dark-card border-dark-border text-gray-400 hover:border-gray-500 hover:text-gray-200'
          }`}
        >
          {cat.label}
        </button>
      ))}
    </div>
  )
}
