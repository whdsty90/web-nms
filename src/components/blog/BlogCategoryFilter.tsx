'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

interface BlogCategoryFilterProps {
  categories: string[]
}

export function BlogCategoryFilter({ categories }: BlogCategoryFilterProps) {
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState(categories[0])

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Filter by category: ${selected}`}
        className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-card border border-border hover:border-white/10 text-sm text-foreground transition-all duration-200 cursor-pointer min-w-[200px] justify-between"
      >
        <span>{selected === 'All' ? 'Select a category' : selected}</span>
        <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div role="listbox" aria-label="Blog categories" className="absolute right-0 top-full mt-2 w-full min-w-[200px] rounded-xl bg-card border border-border shadow-xl z-50 py-1 overflow-hidden">
          {categories.map((cat) => (
            <button
              key={cat}
              role="option"
              aria-selected={selected === cat}
              onClick={() => {
                setSelected(cat)
                setOpen(false)
              }}
              className={`block w-full text-left px-4 py-2.5 text-sm transition-colors duration-150 cursor-pointer ${
                selected === cat
                  ? 'text-primary bg-white/5'
                  : 'text-muted-foreground hover:text-foreground hover:bg-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
