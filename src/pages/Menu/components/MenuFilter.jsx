import { useState } from 'react';
import {
  Filter,
  Search,
  X,
  RotateCcw,
  ChevronDown,
} from 'lucide-react';

export default function MenuFilter({
  categories = [],
  selectedCategories = [],
  onCategoriesChange,
  minPrice,
  maxPrice,
  onMinPriceChange,
  onMaxPriceChange,
  onReset,
  activeFilterCount = 0,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [filterSearch, setFilterSearch] = useState('');

  const search = filterSearch.trim().toLowerCase();

  const filteredCategories = categories.filter((category) =>
    category.toLowerCase().includes(search)
  );

  const showCategory =
    search === '' ||
    'kategori kategori menu'.includes(search) ||
    filteredCategories.length > 0;

  const showPrice =
    search === '' ||
    'harga rentang harga minimum maksimum'.includes(search);

  const toggleCategory = (category) => {
    const updated = selectedCategories.includes(category)
      ? selectedCategories.filter((item) => item !== category)
      : [...selectedCategories, category];

    onCategoriesChange(updated);
  };

  const handleReset = () => {
    onReset?.();
    setFilterSearch('');
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        aria-expanded={isOpen}
        className={`relative flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
          isOpen || activeFilterCount > 0
            ? 'border-[#402719] bg-orange-50 text-[#402719]'
            : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
        }`}
      >
        <Filter size={17} />
        <span>Filter</span>

        <ChevronDown
          size={15}
          className={`transition-transform ${
            isOpen ? 'rotate-180' : ''
          }`}
        />

        {activeFilterCount > 0 && (
          <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#402719] px-1 text-xs text-white">
            {activeFilterCount}
          </span>
        )}
      </button>

      {isOpen && (
        <>
          <button
            type="button"
            aria-label="Tutup filter"
            className="fixed inset-0 z-40 cursor-default"
            onClick={() => setIsOpen(false)}
          />

          <div className="absolute right-0 top-full z-50 mt-2 w-[340px] max-w-[calc(100vw-32px)] overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xl">
            {/* HEADER */}
            <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3">
              <div>
                <h3 className="text-sm font-bold text-gray-800">
                  Filter Menu
                </h3>
                <p className="mt-0.5 text-xs text-gray-400">
                  Atur kategori dan rentang harga
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Tutup"
                className="rounded-lg p-1.5 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
              >
                <X size={18} />
              </button>
            </div>

            {/* PENCARIAN FILTER */}
            <div className="p-3">
              <div className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 transition focus-within:border-[#402719]">
                <Search size={16} className="shrink-0 text-gray-400" />

                <input
                  type="text"
                  value={filterSearch}
                  onChange={(e) => setFilterSearch(e.target.value)}
                  placeholder="Cari kategori atau harga..."
                  className="w-full py-2.5 text-sm outline-none"
                />

                {filterSearch && (
                  <button
                    type="button"
                    onClick={() => setFilterSearch('')}
                    aria-label="Hapus pencarian filter"
                    className="text-gray-400 hover:text-gray-700"
                  >
                    <X size={15} />
                  </button>
                )}
              </div>
            </div>

            {/* ISI FILTER */}
            <div className="max-h-[360px] space-y-4 overflow-y-auto px-4 pb-4">
              {showCategory && (
                <section>
                  <div className="mb-3 flex items-center justify-between">
                    <h4 className="text-sm font-bold text-gray-700">
                      Kategori Menu
                    </h4>

                    <span className="text-xs text-gray-400">
                      {selectedCategories.length} dipilih
                    </span>
                  </div>

                  {filteredCategories.length > 0 ? (
                    <div className="grid grid-cols-2 gap-2">
                      {filteredCategories.map((category) => {
                        const checked =
                          selectedCategories.includes(category);

                        return (
                          <label
                            key={category}
                            className={`flex cursor-pointer items-center gap-2 rounded-lg border px-2.5 py-2 text-xs transition ${
                              checked
                                ? 'border-[#402719] bg-orange-50 font-semibold text-[#402719]'
                                : 'border-gray-100 text-gray-600 hover:border-gray-300 hover:bg-gray-50'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleCategory(category)}
                              className="h-4 w-4 shrink-0 accent-[#402719]"
                            />

                            <span>{category}</span>
                          </label>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="py-3 text-center text-xs text-gray-400">
                      Kategori tidak ditemukan.
                    </p>
                  )}
                </section>
              )}

              {showCategory && showPrice && (
                <div className="border-t border-gray-100" />
              )}

              {showPrice && (
                <section>
                  <h4 className="mb-3 text-sm font-bold text-gray-700">
                    Rentang Harga
                  </h4>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="mb-1.5 block text-xs text-gray-500">
                        Minimum (Rp)
                      </label>

                      <input
                        type="number"
                        min="0"
                        value={minPrice}
                        onChange={(e) =>
                          onMinPriceChange(e.target.value)
                        }
                        placeholder="0"
                        className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-[#402719]"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs text-gray-500">
                        Maksimum (Rp)
                      </label>

                      <input
                        type="number"
                        min="0"
                        value={maxPrice}
                        onChange={(e) =>
                          onMaxPriceChange(e.target.value)
                        }
                        placeholder="50000"
                        className="w-full min-w-0 rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-[#402719]"
                      />
                    </div>
                  </div>
                </section>
              )}

              {!showCategory && !showPrice && (
                <p className="py-5 text-center text-sm text-gray-400">
                  Filter tidak ditemukan.
                </p>
              )}
            </div>

            {/* FOOTER */}
            <div className="flex items-center justify-between border-t border-gray-100 px-4 py-3">
              <button
                type="button"
                onClick={handleReset}
                className="flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-red-600"
              >
                <RotateCcw size={15} />
                Reset filter
              </button>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-lg bg-[#402719] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#2F1D13]"
              >
                Selesai
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}