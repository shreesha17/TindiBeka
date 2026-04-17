import { useCallback, useMemo, useState } from 'react'
import { fetchFoodIntentRawJson } from '../services/aiService'
import {
  exploreResultsWithoutIntentJson,
  mapIntentToMenuResultsWithFallback,
  parseFoodIntentJson,
} from '../utils/aiMenuMapping'
import { CUISINE_FILTER_OPTIONS } from '../data/cuisineFilters'
import { detectIntent } from '../utils/detectIntent'
import { parseFilters } from '../utils/parseFilters'
import { useDebouncedValue } from './useDebouncedValue'

const SEARCH_DEBOUNCE_MS = 300

function formatFilterSummary(f) {
  const parts = []
  if (f.vegOnly) parts.push('Pure veg')
  if (f.maxMenuPrice != null) {
    parts.push(`dish about ₹${f.maxMenuPrice} or less`)
  }
  if (f.cuisineCategoryId !== 'all') {
    const label =
      CUISINE_FILTER_OPTIONS.find((o) => o.id === f.cuisineCategoryId)
        ?.label ?? f.cuisineCategoryId
    parts.push(label)
  }
  if (f.searchQuery.trim()) {
    parts.push(`name/cuisine “${f.searchQuery.trim()}”`)
  }
  return parts.length > 0 ? parts.join(' · ') : 'All loaded restaurants'
}

export function useUnifiedSearchSession() {
  const [searchQuery, setSearchQuery] = useState('')
  const debouncedSearchQuery = useDebouncedValue(
    searchQuery,
    SEARCH_DEBOUNCE_MS,
  )

  const listSearchQuery = useMemo(() => {
    const raw = debouncedSearchQuery
    const t = raw.trim()
    if (!t) return raw
    return detectIntent(t) === 'recommendation' ? '' : raw
  }, [debouncedSearchQuery])

  const [selectedCuisineId, setSelectedCuisineId] = useState('all')
  const [vegOnlyFilter, setVegOnlyFilter] = useState(false)
  const [maxMenuPrice, setMaxMenuPrice] = useState(null)

  const [smartMode, setSmartMode] = useState('idle')
  const [smartFilterSummary, setSmartFilterSummary] = useState('')
  const [smartAiError, setSmartAiError] = useState('')
  const [smartAiExplanation, setSmartAiExplanation] = useState('')
  const [smartAiResults, setSmartAiResults] = useState([])
  const [smartLoading, setSmartLoading] = useState(false)

  const clearSearchSession = useCallback(() => {
    setSearchQuery('')
    setSelectedCuisineId('all')
    setVegOnlyFilter(false)
    setMaxMenuPrice(null)
    setSmartMode('idle')
    setSmartFilterSummary('')
    setSmartAiError('')
    setSmartAiExplanation('')
    setSmartAiResults([])
    setSmartLoading(false)
  }, [])

  const submitSmartSearch = useCallback(async () => {
    const trimmed = searchQuery.trim()
    setSmartAiError('')
    setSmartAiExplanation('')
    setSmartAiResults([])

    if (!trimmed) {
      setSmartAiError('Type something, then press Go (or Enter).')
      setSmartMode('idle')
      return
    }

    const intent = detectIntent(trimmed)

    if (intent === 'filter') {
      const parsed = parseFilters(trimmed)
      setSearchQuery(parsed.searchQuery)
      setSelectedCuisineId(parsed.cuisineCategoryId)
      setVegOnlyFilter(parsed.vegOnly)
      setMaxMenuPrice(
        typeof parsed.maxMenuPrice === 'number' &&
          Number.isFinite(parsed.maxMenuPrice) &&
          parsed.maxMenuPrice > 0
          ? parsed.maxMenuPrice
          : null,
      )
      setSmartFilterSummary(formatFilterSummary(parsed))
      setSmartMode('filter')
      setSmartLoading(false)
      return
    }

    setSmartLoading(true)
    setSmartMode('recommendation')
    try {
      const raw = await fetchFoodIntentRawJson(trimmed)
      const parsed = parseFoodIntentJson(raw)
      if (!parsed.ok) {
        const fb = exploreResultsWithoutIntentJson(trimmed)
        setSmartAiExplanation(fb.explanation)
        setSmartAiResults(fb.results)
        setSmartAiError('')
        return
      }

      const { results: rows, explanation: expl } =
        mapIntentToMenuResultsWithFallback(parsed.value, trimmed)

      setSmartAiExplanation(expl)
      setSmartAiResults(rows)
      setSmartAiError('')
    } catch (err) {
      setSmartAiError(
        err instanceof Error ? err.message : 'Something went wrong. Try again.',
      )
    } finally {
      setSmartLoading(false)
    }
  }, [searchQuery])

  const outletContext = useMemo(
    () => ({
      searchQuery: listSearchQuery,
      setSearchQuery,
      selectedCuisineId,
      setSelectedCuisineId,
      vegOnlyFilter,
      setVegOnlyFilter,
      maxMenuPrice,
      setMaxMenuPrice,
      smartSearch: {
        mode: smartMode,
        filterSummary: smartFilterSummary,
        error: smartAiError,
        explanation: smartAiExplanation,
        results: smartAiResults,
        loading: smartLoading,
        submit: submitSmartSearch,
        clear: clearSearchSession,
      },
    }),
    [
      listSearchQuery,
      selectedCuisineId,
      vegOnlyFilter,
      maxMenuPrice,
      smartMode,
      smartFilterSummary,
      smartAiError,
      smartAiExplanation,
      smartAiResults,
      smartLoading,
      submitSmartSearch,
      clearSearchSession,
    ],
  )

  const showHeaderClear =
    searchQuery.trim() !== '' ||
    smartMode !== 'idle' ||
    smartAiError !== '' ||
    smartAiResults.length > 0 ||
    selectedCuisineId !== 'all' ||
    vegOnlyFilter ||
    (typeof maxMenuPrice === 'number' &&
      Number.isFinite(maxMenuPrice) &&
      maxMenuPrice > 0)

  return {
    headerSearchQuery: searchQuery,
    setHeaderSearchQuery: setSearchQuery,
    outletContext,
    smartLoading,
    submitSmartSearch,
    clearSearchSession,
    showHeaderClear,
  }
}
