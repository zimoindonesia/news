'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'

export default function Header({ onSearch, onSourceFilter, activeSource }) {
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const searchRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus()
  }, [searchOpen])

  const handleSearch = (e) => {
    e.preventDefault()
    onSearch?.(searchQuery)
  }

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value)
    onSearch?.(e.target.value)
  }

  const sources = [
    { id: null, label: 'Semua Sumber' },
    { id: 'gamebrott', label: 'Gamebrott' },
    { id: 'jagatplay', label: 'JagatPlay' },
    { id: 'kotaku', label: 'Kotaku' },
  ]

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-dark/95 backdrop-blur-md shadow-lg shadow-black/50' : 'bg-dark'
      } border-b border-dark-border`}
    >
      {/* Top bar */}
      <div className="border-b border-dark-border/50 bg-dark-card/50">
        <div className="max-w-7xl mx-auto px-4 py-1.5 flex items-center justify-between">
          <p className="text-xs text-gray-500">
            Portal Berita Gaming — Gamebrott · JagatPlay · Kotaku
          </p>
          <p className="text-xs text-gray-600 hidden sm:block">
            {new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-white font-bold text-sm group-hover:bg-primary-dark transition-colors">
              🎮
            </div>
            <div className="leading-tight">
              <span className="font-heading font-bold text-lg text-white tracking-wide">
                BacaBeritaGame
                <span className="text-primary">.id</span>
              </span>
            </div>
          </Link>

          {/* Nav Source Filter — desktop */}
          <nav className="hidden md:flex items-center gap-1">
            {sources.map((src) => (
              <button
                key={String(src.id)}
                onClick={() => onSourceFilter?.(src.id)}
                className={`px-3 py-1.5 text-sm font-medium rounded transition-colors ${
                  activeSource === src.id
                    ? 'bg-primary text-white'
                    : 'text-gray-400 hover:text-white hover:bg-dark-hover'
                }`}
              >
                {src.label}
              </button>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Search toggle */}
            <div className="relative">
              {searchOpen ? (
                <form onSubmit={handleSearch} className="flex items-center gap-2">
                  <input
                    ref={searchRef}
                    type="text"
                    value={searchQuery}
                    onChange={handleSearchChange}
                    placeholder="Cari berita..."
                    className="bg-dark-card border border-dark-border rounded px-3 py-1.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary w-48 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => { setSearchOpen(false); setSearchQuery(''); onSearch?.('') }}
                    className="text-gray-400 hover:text-white"
                  >
                    ✕
                  </button>
                </form>
              ) : (
                <button
                  onClick={() => setSearchOpen(true)}
                  className="p-2 text-gray-400 hover:text-white hover:bg-dark-hover rounded transition-colors"
                  aria-label="Cari berita"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>
              )}
            </div>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-gray-400 hover:text-white hover:bg-dark-hover rounded transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mobileMenuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-3 border-t border-dark-border/50 pt-2 animate-fade-in">
            <div className="flex flex-wrap gap-1">
              {sources.map((src) => (
                <button
                  key={String(src.id)}
                  onClick={() => { onSourceFilter?.(src.id); setMobileMenuOpen(false) }}
                  className={`px-3 py-1.5 text-sm font-medium rounded transition-colors ${
                    activeSource === src.id
                      ? 'bg-primary text-white'
                      : 'text-gray-400 hover:text-white hover:bg-dark-hover'
                  }`}
                >
                  {src.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
