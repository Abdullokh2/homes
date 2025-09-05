import { motion, AnimatePresence } from 'framer-motion';
import { Filter, X, MapPin, DollarSign, Home, Calendar } from 'lucide-react';
import { useStore } from '../store/useStore';
import { useState } from 'react';

interface SearchFiltersProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchFilters({ isOpen, onClose }: SearchFiltersProps) {
  const { filters, setFilters } = useStore();
  const [localFilters, setLocalFilters] = useState(filters);

  const propertyTypes = [
    { value: 'apartment', label: 'Apartment', icon: Home },
    { value: 'dorm', label: 'Dorm', icon: Home },
    { value: 'house', label: 'House', icon: Home },
    { value: 'cottage', label: 'Cottage', icon: Home },
    { value: 'land', label: 'Land', icon: MapPin },
  ];

  const sizes = [
    { value: 'small', label: 'Small', desc: '< 500 sq ft' },
    { value: 'medium', label: 'Medium', desc: '500-1000 sq ft' },
    { value: 'large', label: 'Large', desc: '> 1000 sq ft' },
  ];

  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'cheapest', label: 'Cheapest First' },
    { value: 'expensive', label: 'Most Expensive' },
  ];

  const handleApplyFilters = () => {
    setFilters(localFilters);
    onClose();
  };

  const handleResetFilters = () => {
    const resetFilters = {
      type: [],
      priceRange: [0, 2000] as [number, number],
      size: [],
      availability: null,
      sortBy: 'newest' as const,
    };
    setLocalFilters(resetFilters);
    setFilters(resetFilters);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
          />

          {/* Filter Panel */}
          <motion.div
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 z-50 bg-white/10 dark:bg-black/10 backdrop-blur-xl rounded-t-3xl border-t border-white/20 max-h-[80vh] overflow-y-auto"
          >
            <div className="p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <Filter className="w-6 h-6 text-purple-400" />
                  <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">Filters</h2>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={onClose}
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20"
                >
                  <X className="w-5 h-5" />
                </motion.button>
              </div>

              {/* Property Type */}
              <div className="mb-8">
                <h3 className="text-lg font-medium mb-4 flex items-center space-x-2">
                  <Home className="w-5 h-5 text-purple-400" />
                  <span>Property Type</span>
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {propertyTypes.map((type) => (
                    <motion.button
                      key={type.value}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        const newTypes = localFilters.type.includes(type.value)
                          ? localFilters.type.filter(t => t !== type.value)
                          : [...localFilters.type, type.value];
                        setLocalFilters({ ...localFilters, type: newTypes });
                      }}
                      className={`
                        p-3 rounded-xl border transition-all duration-300 flex items-center space-x-2
                        ${localFilters.type.includes(type.value)
                          ? 'bg-purple-500/20 border-purple-500/50 text-purple-300'
                          : 'bg-white/5 border-white/20 text-gray-600 dark:text-gray-400 hover:border-purple-500/30'
                        }
                      `}
                    >
                      <type.icon className="w-4 h-4" />
                      <span className="text-sm font-medium">{type.label}</span>
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-8">
                <h3 className="text-lg font-medium mb-4 flex items-center space-x-2">
                  <DollarSign className="w-5 h-5 text-purple-400" />
                  <span>Price Range</span>
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      ${localFilters.priceRange[0]} - ${localFilters.priceRange[1]}
                    </span>
                  </div>
                  <div className="relative">
                    <input
                      type="range"
                      min="0"
                      max="2000"
                      step="50"
                      value={localFilters.priceRange[1]}
                      onChange={(e) => {
                        const value = parseInt(e.target.value);
                        setLocalFilters({
                          ...localFilters,
                          priceRange: [localFilters.priceRange[0], value]
                        });
                      }}
                      className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer slider"
                    />
                  </div>
                </div>
              </div>

              {/* Size */}
              <div className="mb-8">
                <h3 className="text-lg font-medium mb-4">Property Size</h3>
                <div className="grid grid-cols-3 gap-3">
                  {sizes.map((size) => (
                    <motion.button
                      key={size.value}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        const newSizes = localFilters.size.includes(size.value)
                          ? localFilters.size.filter(s => s !== size.value)
                          : [...localFilters.size, size.value];
                        setLocalFilters({ ...localFilters, size: newSizes });
                      }}
                      className={`
                        p-3 rounded-xl border transition-all duration-300 text-center
                        ${localFilters.size.includes(size.value)
                          ? 'bg-purple-500/20 border-purple-500/50 text-purple-300'
                          : 'bg-white/5 border-white/20 text-gray-600 dark:text-gray-400 hover:border-purple-500/30'
                        }
                      `}
                    >
                      <div className="text-sm font-medium">{size.label}</div>
                      <div className="text-xs opacity-70">{size.desc}</div>
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Availability */}
              <div className="mb-8">
                <h3 className="text-lg font-medium mb-4">Availability</h3>
                <div className="flex space-x-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setLocalFilters({ ...localFilters, availability: true })}
                    className={`
                      px-4 py-2 rounded-xl border transition-all duration-300
                      ${localFilters.availability === true
                        ? 'bg-green-500/20 border-green-500/50 text-green-300'
                        : 'bg-white/5 border-white/20 text-gray-600 dark:text-gray-400 hover:border-green-500/30'
                      }
                    `}
                  >
                    Available Only
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setLocalFilters({ ...localFilters, availability: null })}
                    className={`
                      px-4 py-2 rounded-xl border transition-all duration-300
                      ${localFilters.availability === null
                        ? 'bg-purple-500/20 border-purple-500/50 text-purple-300'
                        : 'bg-white/5 border-white/20 text-gray-600 dark:text-gray-400 hover:border-purple-500/30'
                      }
                    `}
                  >
                    Show All
                  </motion.button>
                </div>
              </div>

              {/* Sort By */}
              <div className="mb-8">
                <h3 className="text-lg font-medium mb-4 flex items-center space-x-2">
                  <Calendar className="w-5 h-5 text-purple-400" />
                  <span>Sort By</span>
                </h3>
                <div className="space-y-2">
                  {sortOptions.map((option) => (
                    <motion.button
                      key={option.value}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      onClick={() => setLocalFilters({ ...localFilters, sortBy: option.value as any })}
                      className={`
                        w-full p-3 rounded-xl border transition-all duration-300 text-left
                        ${localFilters.sortBy === option.value
                          ? 'bg-purple-500/20 border-purple-500/50 text-purple-300'
                          : 'bg-white/5 border-white/20 text-gray-600 dark:text-gray-400 hover:border-purple-500/30'
                        }
                      `}
                    >
                      {option.label}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3 pt-4 border-t border-white/20">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleResetFilters}
                  className="flex-1 py-3 px-4 rounded-xl border border-white/20 text-gray-600 dark:text-gray-400 hover:bg-white/5 transition-all duration-300"
                >
                  Reset
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleApplyFilters}
                  className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 text-white font-medium hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300"
                >
                  Apply Filters
                </motion.button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}