import { motion } from 'framer-motion';
import { Heart, MapPin, Users, Wifi, Car } from 'lucide-react';
import { useStore } from '../store/useStore';
import type { Property } from '../types';
import { useState } from 'react';

interface PropertyCardProps {
  property: Property;
  index: number;
}

export default function PropertyCard({ property, index }: PropertyCardProps) {
  const { favorites, addToFavorites, removeFromFavorites, addToRecentlyViewed, theme } = useStore();
  const [imageIndex, setImageIndex] = useState(0);
  const isFavorite = favorites.includes(property.id);

  const handleCardClick = () => {
    addToRecentlyViewed(property.id);
  };

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isFavorite) {
      removeFromFavorites(property.id);
    } else {
      addToFavorites(property.id);
    }
  };

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.9
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        delay: index * 0.1,
        ease: "easeOut"
      }
    }
  };

  const hoverVariants = {
    hover: {
      y: -8,
      rotateX: 5,
      rotateY: 5,
      scale: 1.02,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  };

  return (
    <motion.div
      variants={cardVariants}
      whileHover="hover"
      onClick={handleCardClick}
      className="group cursor-pointer perspective-1000"
    >
      <motion.div
        variants={hoverVariants}
        className={`
          relative bg-white/10 dark:bg-black/10 backdrop-blur-xl rounded-2xl overflow-hidden 
          border border-white/20 hover:border-white/30 shadow-lg hover:shadow-2xl
          transition-all duration-500 transform-gpu
          ${theme === 'neon' ? 'hover:shadow-purple-500/25' : ''}
        `}
      >
        {/* Image Carousel */}
        <div 
          className="relative h-48 overflow-hidden"
          onMouseEnter={() => property.images.length > 1 && setImageIndex(1)}
          onMouseLeave={() => setImageIndex(0)}
        >
          <motion.img
            key={imageIndex}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            src={property.images[imageIndex] || property.images[0]}
            alt={property.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
          
          {/* Status Badge */}
          <div className="absolute top-3 left-3">
            <span className={`
              px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm
              ${property.status === 'available' 
                ? 'bg-green-500/20 text-green-300 border border-green-500/30' 
                : 'bg-red-500/20 text-red-300 border border-red-500/30'
              }
            `}>
              {property.status === 'available' ? 'Available' : 'Rented'}
            </span>
          </div>

          {/* Favorite Button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleFavoriteClick}
            className={`
              absolute top-3 right-3 p-2 rounded-full backdrop-blur-sm transition-all duration-300
              ${isFavorite 
                ? 'bg-red-500/20 text-red-400 shadow-lg shadow-red-500/25' 
                : 'bg-white/10 text-gray-400 hover:text-red-400'
              }
            `}
          >
            <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
          </motion.button>

          {/* Image Indicators */}
          {property.images.length > 1 && (
            <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex space-x-2">
              {property.images.map((_, idx) => (
                <div
                  key={idx}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    idx === imageIndex ? 'bg-white' : 'bg-white/50'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4 space-y-3">
          {/* Price & Type */}
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              ${property.price}/mo
            </span>
            <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-xs font-medium capitalize">
              {property.type}
            </span>
          </div>

          {/* Title */}
          <h3 className="font-semibold text-lg line-clamp-2 text-gray-800 dark:text-gray-200 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
            {property.title}
          </h3>

          {/* Location */}
          <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
            <MapPin className="w-4 h-4 flex-shrink-0" />
            <span className="text-sm line-clamp-1">{property.location}</span>
          </div>

          {/* Features */}
          <div className="flex items-center space-x-4 text-xs text-gray-500 dark:text-gray-500">
            <div className="flex items-center space-x-1">
              <Users className="w-3 h-3" />
              <span className="capitalize">{property.size}</span>
            </div>
            {property.features.includes('WiFi') && (
              <div className="flex items-center space-x-1">
                <Wifi className="w-3 h-3" />
                <span>WiFi</span>
              </div>
            )}
            {property.features.includes('Parking') && (
              <div className="flex items-center space-x-1">
                <Car className="w-3 h-3" />
                <span>Parking</span>
              </div>
            )}
          </div>

          {/* Owner Info */}
          <div className="flex items-center space-x-3 pt-2 border-t border-white/10">
            <img
              src={property.ownerAvatar || 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg'}
              alt={property.ownerName}
              className="w-8 h-8 rounded-full"
            />
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{property.ownerName}</p>
              <div className="flex items-center space-x-1">
                <span className="text-xs text-yellow-400">★</span>
                <span className="text-xs text-gray-500">{property.ownerRating}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Hover Glow Effect */}
        <div className={`
          absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none
          ${theme === 'neon' ? 'bg-gradient-to-r from-purple-500/10 to-blue-500/10' : 'bg-gradient-to-r from-purple-500/5 to-blue-500/5'}
        `} />
      </motion.div>
    </motion.div>
  );
}