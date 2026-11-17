import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpDown,
  ChevronDown,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { formatPriceUSD } from '../config/storeConfig';
import {
  CatalogFilterState,
  IPhoneAvailability,
  IPhoneCondition,
  IPhoneGeneration,
  IPhoneProduct,
  IPhoneStorage,
  PriceRangeOption,
  SortOption,
} from '../types/iphone';
import { OptimizedImage } from './OptimizedImage';
import { ProductCard } from './ProductCard';

interface CatalogSectionProps {
  products: IPhoneProduct[];
  isLoading: boolean;
  compareIds: string[];
  onSelectProduct: (product: IPhoneProduct) => void;
  onToggleCompare: (product: IPhoneProduct) => void;
}

const GENERATIONS: Array<IPhoneGeneration | 'Todas'> = [
  'Todas',
  'iPhone 16',
  'iPhone 15',
  'iPhone 14',
  'iPhone 13',
];

const STORAGES: Array<IPhoneStorage | 'Todas'> = ['Todas', '128 GB', '256 GB', '512 GB'];

const CONDITIONS: Array<IPhoneCondition | 'Todos'> = ['Todos', 'Nuevo', 'Usado'];

const AVAILABILITIES: Array<IPhoneAvailability | 'Todas'> = [
  'Todas',
  'Disponible',
  'Reservado',
];

const PRICE_RANGES: Array<{ value: PriceRangeOption; label: string }> = [
  { value: 'all', label: 'Cualquier precio' },
  { value: 'under-650', label: 'Hasta USD 650' },
  { value: '650-950', label: 'USD 650 – 950' },
  { value: 'over-950', label: 'Más de USD 950' },
];

const SORT_OPTIONS: Array<{ value: SortOption; label: string }> = [
  { value: 'featured', label: 'Destacados' },
  { value: 'price-asc', label: 'Menor precio' },
  { value: 'price-desc', label: 'Mayor precio' },
];

const INITIAL_FILTERS: CatalogFilterState = {
  search: '',
  generation: 'Todas',
  storage: 'Todas',
  condition: 'Todos',
  availability: 'Todas',
  priceRange: 'all',
  sortBy: 'featured',
};

export function CatalogSection({
  products,
  isLoading,
  compareIds,
  onSelectProduct,
  onToggleCompare,
}: CatalogSectionProps) {
  const [filters, setFilters] = useState<CatalogFilterState>(INITIAL_FILTERS);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [autocompleteOpen, setAutocompleteOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);

  const searchContainerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Cerrar autocompletado al hacer clic fuera
  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setAutocompleteOpen(false);
        setHighlightedIndex(-1);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, []);

  const suggestions = useMemo(() => {
    const query = filters.search.trim().toLowerCase();
    if (!query) {
      // Sugerencias rápidas iniciales al enfocar el buscador
      return products.filter((p) => p.featured).slice(0, 5);
    }

    return products
      .filter((item) => {
        const haystack = `${item.model} ${item.generation} ${item.color} ${item.storage}`.toLowerCase();
        return haystack.includes(query);
      })
      .slice(0, 6);
  }, [products, filters.search]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.search.trim()) count += 1;
    if (filters.generation !== 'Todas') count += 1;
    if (filters.storage !== 'Todas') count += 1;
    if (filters.condition !== 'Todos') count += 1;
    if (filters.availability !== 'Todas') count += 1;
    if (filters.priceRange !== 'all') count += 1;
    return count;
  }, [filters]);

  const filteredProducts = useMemo(() => {
    const query = filters.search.trim().toLowerCase();

    const matches = products.filter((item) => {
      if (query) {
        const haystack = `${item.model} ${item.color} ${item.storage} ${item.generation}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }

      if (filters.generation !== 'Todas' && item.generation !== filters.generation) {
        return false;
      }

      if (filters.storage !== 'Todas' && item.storage !== filters.storage) {
        return false;
      }

      if (filters.condition !== 'Todos' && item.condition !== filters.condition) {
        return false;
      }

      if (
        filters.availability !== 'Todas' &&
        item.availability !== filters.availability
      ) {
        return false;
      }

      if (filters.priceRange === 'under-650' && item.priceUSD > 650) {
        return false;
      }
      if (
        filters.priceRange === '650-950' &&
        (item.priceUSD < 650 || item.priceUSD > 950)
      ) {
        return false;
      }
      if (filters.priceRange === 'over-950' && item.priceUSD <= 950) {
        return false;
      }

      return true;
    });

    return [...matches].sort((a, b) => {
      if (filters.sortBy === 'price-asc') return a.priceUSD - b.priceUSD;
      if (filters.sortBy === 'price-desc') return b.priceUSD - a.priceUSD;
      if (a.availability !== b.availability) {
        return a.availability === 'Disponible' ? -1 : 1;
      }
      if (a.featured !== b.featured) {
        return a.featured ? -1 : 1;
      }
      return b.priceUSD - a.priceUSD;
    });
  }, [products, filters]);

  const resetFilters = () => {
    setFilters(INITIAL_FILTERS);
    setAutocompleteOpen(false);
    setHighlightedIndex(-1);
  };

  const handleClearSearch = () => {
    setFilters((prev) => ({ ...prev, search: '' }));
    setHighlightedIndex(-1);
    searchInputRef.current?.focus();
  };

  const handleSelectSuggestion = (item: IPhoneProduct) => {
    setFilters((prev) => ({ ...prev, search: item.model }));
    setAutocompleteOpen(false);
    setHighlightedIndex(-1);
  };

  const handleSearchKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (!autocompleteOpen || suggestions.length === 0) {
      if (event.key === 'ArrowDown') {
        setAutocompleteOpen(true);
      }
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setHighlightedIndex((prev) =>
        prev < suggestions.length - 1 ? prev + 1 : 0
      );
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setHighlightedIndex((prev) =>
        prev > 0 ? prev - 1 : suggestions.length - 1
      );
    } else if (event.key === 'Enter' && highlightedIndex >= 0) {
      event.preventDefault();
      const chosen = suggestions[highlightedIndex];
      if (chosen) {
        handleSelectSuggestion(chosen);
      }
    } else if (event.key === 'Escape') {
      setAutocompleteOpen(false);
      setHighlightedIndex(-1);
    }
  };

  const compareLimitReached = compareIds.length >= 3;

  return (
    <section
      id="catalogo"
      className="border-t border-black/[0.06] bg-[#F6F6F4] py-16 text-zinc-950 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-4 border-b border-zinc-200/90 pb-8 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-zinc-500">
              Catálogo demostrativo · Valores de referencia en USD
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.025em] text-zinc-950 sm:text-4xl text-balance">
              Explorá todos los iPhones
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {compareIds.length > 0 && (
              <span className="font-mono text-xs font-medium text-zinc-800 tabular-nums">
                Comparando {compareIds.length}/3
              </span>
            )}
            <p className="font-mono text-xs font-medium text-zinc-600 tabular-nums">
              {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'equipo encontrado' : 'equipos encontrados'}
            </p>
          </div>
        </motion.div>

        {/* Smart Search Bar + Mobile Filter Trigger + Sort Bar */}
        <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Smart Autocomplete Search Input */}
          <div ref={searchContainerRef} className="relative flex-1 lg:max-w-lg">
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-zinc-400"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                type="text"
                role="combobox"
                aria-expanded={autocompleteOpen && suggestions.length > 0}
                aria-controls="catalog-search-autocomplete"
                aria-autocomplete="list"
                aria-label="Buscar iPhones por modelo, color o capacidad"
                value={filters.search}
                onFocus={() => setAutocompleteOpen(true)}
                onChange={(e) => {
                  setFilters((prev) => ({ ...prev, search: e.target.value }));
                  setAutocompleteOpen(true);
                  setHighlightedIndex(-1);
                }}
                onKeyDown={handleSearchKeyDown}
                placeholder="Buscar modelo (ej. iPhone 16 Pro, Titanio, 256 GB)..."
                className="h-12 w-full rounded-xl border border-zinc-300/90 bg-white pr-24 pl-11 text-sm text-zinc-950 shadow-xs placeholder:text-zinc-400 transition-all focus:border-zinc-950 focus:ring-2 focus:ring-zinc-950/10 focus:outline-none"
              />

              {filters.search && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  aria-label="Limpiar búsqueda"
                  className="absolute top-1/2 right-2 inline-flex h-8 -translate-y-1/2 items-center gap-1 rounded-lg bg-zinc-100 px-2.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-200 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-zinc-950"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Limpiar</span>
                </button>
              )}
            </div>

            {/* Autocomplete Dropdown */}
            <AnimatePresence>
              {autocompleteOpen && suggestions.length > 0 && (
                <motion.div
                  id="catalog-search-autocomplete"
                  role="listbox"
                  aria-label="Sugerencias de modelos"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute right-0 left-0 z-30 mt-2 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-[0_20px_50px_-15px_rgba(0,0,0,0.2)]"
                >
                  <div className="border-b border-zinc-100 px-4 py-2 text-[11px] font-medium text-zinc-500">
                    {filters.search.trim()
                      ? 'Coincidencias sugeridas'
                      : 'Modelos populares'}
                  </div>

                  <ul className="max-h-72 divide-y divide-zinc-100 overflow-y-auto overscroll-contain">
                    {suggestions.map((item, idx) => {
                      const isHighlighted = idx === highlightedIndex;
                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            role="option"
                            aria-selected={isHighlighted}
                            onMouseEnter={() => setHighlightedIndex(idx)}
                            onClick={() => handleSelectSuggestion(item)}
                            className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left transition-colors ${
                              isHighlighted
                                ? 'bg-zinc-100 text-zinc-950'
                                : 'bg-white text-zinc-800 hover:bg-zinc-50'
                            }`}
                          >
                            <div className="flex min-w-0 items-center gap-3">
                              <div className="h-10 w-12 shrink-0 overflow-hidden rounded-lg bg-[#EFEFED]">
                                <OptimizedImage
                                  src={item.images[0].url}
                                  alt={item.model}
                                  containerClassName="h-full w-full"
                                  className="h-full w-full object-cover"
                                />
                              </div>
                              <div className="min-w-0">
                                <p className="truncate font-display text-sm font-semibold text-zinc-950">
                                  {item.model}
                                </p>
                                <p className="truncate text-xs text-zinc-500">
                                  {item.storage} · {item.color} · {item.condition}
                                </p>
                              </div>
                            </div>

                            <span className="shrink-0 font-mono text-xs font-medium text-zinc-900 tabular-nums">
                              {formatPriceUSD(item.priceUSD)}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Mobile Controls Row */}
          <div className="grid grid-cols-2 gap-2.5 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((prev) => !prev)}
              aria-expanded={mobileFiltersOpen}
              aria-controls="mobile-catalog-filters"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-zinc-300 bg-white px-3.5 text-xs font-semibold text-zinc-900 transition-colors hover:border-zinc-900"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                Filtros{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
              </span>
            </button>

            <div className="relative">
              <ArrowUpDown
                className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500"
                aria-hidden="true"
              />
              <ChevronDown
                className="pointer-events-none absolute top-1/2 right-3 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500"
                aria-hidden="true"
              />
              <select
                value={filters.sortBy}
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    sortBy: e.target.value as SortOption,
                  }))
                }
                aria-label="Ordenar catálogo"
                className="h-10 w-full appearance-none rounded-lg border border-zinc-300 bg-white pr-8 pl-8.5 text-xs font-semibold text-zinc-900 focus:border-zinc-950 focus:outline-none"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Desktop Condition Segmented Control + Sort */}
          <div className="hidden lg:flex lg:items-center lg:gap-3">
            <div
              role="group"
              aria-label="Filtrar por estado"
              className="inline-flex items-center rounded-lg border border-zinc-200 bg-zinc-200/60 p-0.5"
            >
              {CONDITIONS.map((cond) => {
                const active = filters.condition === cond;
                return (
                  <button
                    key={cond}
                    type="button"
                    onClick={() =>
                      setFilters((prev) => ({ ...prev, condition: cond }))
                    }
                    className={`rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-all duration-150 ${
                      active
                        ? 'bg-white text-zinc-950 shadow-xs'
                        : 'text-zinc-600 hover:text-zinc-950'
                    }`}
                  >
                    {cond}
                  </button>
                );
              })}
            </div>

            <div className="relative">
              <ArrowUpDown
                className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500"
                aria-hidden="true"
              />
              <ChevronDown
                className="pointer-events-none absolute top-1/2 right-2.5 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500"
                aria-hidden="true"
              />
              <select
                value={filters.sortBy}
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    sortBy: e.target.value as SortOption,
                  }))
                }
                aria-label="Ordenar resultados"
                className="h-9 appearance-none rounded-lg border border-zinc-300 bg-white pr-8 pl-8.5 text-xs font-semibold text-zinc-900 transition-colors hover:border-zinc-400 focus:border-zinc-950 focus:outline-none"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    Ordenar: {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Desktop Filter Bar */}
        <div className="mt-4 hidden flex-wrap items-center justify-between gap-4 border-b border-zinc-200/80 pb-6 lg:flex">
          <div className="flex flex-wrap items-center gap-3">
            {/* Generation Tabs */}
            <div
              role="group"
              aria-label="Filtrar por generación"
              className="inline-flex items-center rounded-xl border border-zinc-200 bg-white p-1"
            >
              {GENERATIONS.map((gen) => {
                const active = filters.generation === gen;
                return (
                  <button
                    key={gen}
                    type="button"
                    onClick={() =>
                      setFilters((prev) => ({ ...prev, generation: gen }))
                    }
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-zinc-950 text-white'
                        : 'text-zinc-600 hover:text-zinc-950'
                    }`}
                  >
                    {gen}
                  </button>
                );
              })}
            </div>

            {/* Storage Select */}
            <div className="relative">
              <ChevronDown
                className="pointer-events-none absolute top-1/2 right-2.5 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500"
                aria-hidden="true"
              />
              <select
                value={filters.storage}
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    storage: e.target.value as IPhoneStorage | 'Todas',
                  }))
                }
                aria-label="Filtrar por capacidad"
                className={`h-10 appearance-none rounded-xl border bg-white pr-8 pl-3.5 text-xs font-medium transition-colors focus:border-zinc-950 focus:outline-none ${
                  filters.storage !== 'Todas'
                    ? 'border-zinc-950 text-zinc-950'
                    : 'border-zinc-300 text-zinc-700 hover:border-zinc-400'
                }`}
              >
                {STORAGES.map((storage) => (
                  <option key={storage} value={storage}>
                    {storage === 'Todas' ? 'Capacidad: Todas' : storage}
                  </option>
                ))}
              </select>
            </div>

            {/* Price Range Select */}
            <div className="relative">
              <ChevronDown
                className="pointer-events-none absolute top-1/2 right-2.5 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500"
                aria-hidden="true"
              />
              <select
                value={filters.priceRange}
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    priceRange: e.target.value as PriceRangeOption,
                  }))
                }
                aria-label="Filtrar por rango de precio"
                className={`h-10 appearance-none rounded-xl border bg-white pr-8 pl-3.5 text-xs font-medium transition-colors focus:border-zinc-950 focus:outline-none ${
                  filters.priceRange !== 'all'
                    ? 'border-zinc-950 text-zinc-950'
                    : 'border-zinc-300 text-zinc-700 hover:border-zinc-400'
                }`}
              >
                {PRICE_RANGES.map((range) => (
                  <option key={range.value} value={range.value}>
                    {range.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Availability Select */}
            <div className="relative">
              <ChevronDown
                className="pointer-events-none absolute top-1/2 right-2.5 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500"
                aria-hidden="true"
              />
              <select
                value={filters.availability}
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    availability: e.target.value as IPhoneAvailability | 'Todas',
                  }))
                }
                aria-label="Filtrar por disponibilidad"
                className={`h-10 appearance-none rounded-xl border bg-white pr-8 pl-3.5 text-xs font-medium transition-colors focus:border-zinc-950 focus:outline-none ${
                  filters.availability !== 'Todas'
                    ? 'border-zinc-950 text-zinc-950'
                    : 'border-zinc-300 text-zinc-700 hover:border-zinc-400'
                }`}
              >
                {AVAILABILITIES.map((avail) => (
                  <option key={avail} value={avail}>
                    {avail === 'Todas' ? 'Disponibilidad: Todas' : avail}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-700 underline-offset-4 hover:text-zinc-950 hover:underline"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Limpiar filtros ({activeFilterCount})</span>
            </button>
          )}
        </div>

        {/* Mobile Collapsible Filter Panel */}
        <AnimatePresence initial={false}>
          {mobileFiltersOpen && (
            <motion.div
              id="mobile-catalog-filters"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden lg:hidden"
            >
              <div className="mt-3 space-y-4 rounded-2xl border border-zinc-200 bg-white p-4 sm:p-5">
                <div>
                  <span className="block text-xs font-semibold text-zinc-700">
                    Estado
                  </span>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {CONDITIONS.map((cond) => (
                      <button
                        key={cond}
                        type="button"
                        onClick={() =>
                          setFilters((prev) => ({ ...prev, condition: cond }))
                        }
                        className={`min-h-[42px] rounded-xl border px-3 text-xs font-semibold transition-colors ${
                          filters.condition === cond
                            ? 'border-zinc-950 bg-zinc-950 text-white'
                            : 'border-zinc-200 bg-zinc-50 text-zinc-700'
                        }`}
                      >
                        {cond}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-zinc-700">
                    Generación
                  </span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {GENERATIONS.map((gen) => (
                      <button
                        key={gen}
                        type="button"
                        onClick={() =>
                          setFilters((prev) => ({ ...prev, generation: gen }))
                        }
                        className={`min-h-[40px] rounded-xl border px-3 text-xs font-medium transition-colors ${
                          filters.generation === gen
                            ? 'border-zinc-950 bg-zinc-950 text-white'
                            : 'border-zinc-200 bg-zinc-50 text-zinc-700'
                        }`}
                      >
                        {gen}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <label className="block">
                    <span className="text-xs font-semibold text-zinc-700">
                      Capacidad
                    </span>
                    <select
                      value={filters.storage}
                      onChange={(e) =>
                        setFilters((prev) => ({
                          ...prev,
                          storage: e.target.value as IPhoneStorage | 'Todas',
                        }))
                      }
                      className="mt-1.5 h-11 w-full rounded-xl border border-zinc-300 bg-white px-3 text-xs font-medium text-zinc-900"
                    >
                      {STORAGES.map((storage) => (
                        <option key={storage} value={storage}>
                          {storage}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block">
                    <span className="text-xs font-semibold text-zinc-700">
                      Precio
                    </span>
                    <select
                      value={filters.priceRange}
                      onChange={(e) =>
                        setFilters((prev) => ({
                          ...prev,
                          priceRange: e.target.value as PriceRangeOption,
                        }))
                      }
                      className="mt-1.5 h-11 w-full rounded-xl border border-zinc-300 bg-white px-3 text-xs font-medium text-zinc-900"
                    >
                      {PRICE_RANGES.map((range) => (
                        <option key={range.value} value={range.value}>
                          {range.label}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block">
                    <span className="text-xs font-semibold text-zinc-700">
                      Disponibilidad
                    </span>
                    <select
                      value={filters.availability}
                      onChange={(e) =>
                        setFilters((prev) => ({
                          ...prev,
                          availability: e.target.value as IPhoneAvailability | 'Todas',
                        }))
                      }
                      className="mt-1.5 h-11 w-full rounded-xl border border-zinc-300 bg-white px-3 text-xs font-medium text-zinc-900"
                    >
                      {AVAILABILITIES.map((avail) => (
                        <option key={avail} value={avail}>
                          {avail}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                {activeFilterCount > 0 && (
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-zinc-300 px-3.5 text-xs font-semibold text-zinc-800 hover:bg-zinc-50"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Restablecer filtros</span>
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Loading State */}
        {isLoading ? (
          <div
            aria-label="Cargando catálogo de iPhones"
            className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
          >
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="overflow-hidden rounded-2xl border border-zinc-200 bg-white p-5"
              >
                <div className="aspect-[4/3] w-full animate-pulse rounded-xl bg-zinc-200" />
                <div className="mt-4 h-4 w-1/3 animate-pulse rounded bg-zinc-200" />
                <div className="mt-2 h-6 w-2/3 animate-pulse rounded bg-zinc-200" />
                <div className="mt-5 h-10 w-full animate-pulse rounded-lg bg-zinc-200" />
              </div>
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          /* Empty State */
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-zinc-200 bg-white px-6 py-16 text-center"
          >
            <Search className="h-8 w-8 text-zinc-400" aria-hidden="true" />
            <h3 className="mt-4 font-display text-xl font-semibold text-zinc-950">
              No encontramos iPhones con esos filtros
            </h3>
            <p className="mt-2 max-w-md text-sm text-zinc-600">
              Probá ampliando el rango de precio, cambiando la generación seleccionada o
              limpiando los filtros activos para ver todo el catálogo disponible.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 inline-flex h-9 items-center gap-2 rounded-lg bg-zinc-950 px-4 text-xs font-semibold text-white transition-colors hover:bg-zinc-800"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Restablecer filtros</span>
            </button>
          </motion.div>
        ) : (
          /* Product Grid */
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  index={index}
                  isCompared={compareIds.includes(product.id)}
                  compareLimitReached={compareLimitReached}
                  onSelect={onSelectProduct}
                  onToggleCompare={onToggleCompare}
                />
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}
