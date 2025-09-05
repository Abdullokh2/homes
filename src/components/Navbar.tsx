import { motion } from 'framer-motion';
import { Home, Search, Plus, MessageCircle, User, Sun, Moon, Zap } from 'lucide-react';
import { useStore } from '../store/useStore';
import { useState } from 'react';

export default function Navbar() {
  const { user, theme, setTheme } = useStore();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { icon: Home, label: 'Home', href: '/' },
    { icon: Search, label: 'Browse', href: '/browse' },
    ...(user?.role === 'landlord' ? [{ icon: Plus, label: 'Post', href: '/post' }] : []),
    { icon: MessageCircle, label: 'Chat', href: '/chat' },
    { icon: User, label: 'Profile', href: '/profile' },
  ];

  const themeIcons = {
    light: Sun,
    dark: Moon,
    neon: Zap,
  };

  const ThemeIcon = themeIcons[theme];

  return (
    <>
      {/* Desktop Navbar */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="fixed top-0 left-0 right-0 z-40 bg-white/10 dark:bg-black/10 backdrop-blur-xl border-b border-white/20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2"
            >
              <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
                <Home className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-semibold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                UzHousing
              </span>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              {navItems.map((item) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all duration-300 text-gray-700 dark:text-gray-300"
                >
                  <item.icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{item.label}</span>
                </motion.a>
              ))}
            </div>

            {/* User Info & Theme Toggle */}
            <div className="flex items-center space-x-4">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => {
                  const themes = ['light', 'dark', 'neon'] as const;
                  const currentIndex = themes.indexOf(theme);
                  const nextTheme = themes[(currentIndex + 1) % themes.length];
                  setTheme(nextTheme);
                }}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 transition-all duration-300"
              >
                <ThemeIcon className="w-5 h-5" />
              </motion.button>

              {user ? (
                <div className="flex items-center space-x-3 bg-white/10 backdrop-blur-sm rounded-xl px-4 py-2 border border-white/20">
                  <img
                    src={user.avatar || 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg'}
                    alt={user.username}
                    className="w-8 h-8 rounded-full"
                  />
                  <div className="hidden md:block">
                    <p className="text-sm font-medium">{user.username}</p>
                    <span className="text-xs px-2 py-1 bg-purple-500/20 text-purple-300 rounded-full">
                      {user.role}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-purple-600 transition-colors"
                  >
                    Login
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 text-sm font-medium bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-xl hover:shadow-lg hover:shadow-purple-500/25 transition-all"
                  >
                    Register
                  </motion.button>
                </div>
              )}

              {/* Mobile menu button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden p-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20"
              >
                <div className="w-5 h-5 flex flex-col justify-center space-y-1">
                  <span className="w-full h-0.5 bg-current transform transition-transform" />
                  <span className="w-full h-0.5 bg-current" />
                  <span className="w-full h-0.5 bg-current transform transition-transform" />
                </div>
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Bottom Navigation */}
      <motion.nav
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/10 dark:bg-black/10 backdrop-blur-xl border-t border-white/20"
      >
        <div className="flex items-center justify-around px-4 py-2">
          {navItems.map((item) => (
            <motion.a
              key={item.label}
              href={item.href}
              whileTap={{ scale: 0.9 }}
              className="flex flex-col items-center space-y-1 p-2 rounded-xl hover:bg-white/10 transition-all"
            >
              <item.icon className="w-5 h-5" />
              <span className="text-xs font-medium">{item.label}</span>
            </motion.a>
          ))}
        </div>
      </motion.nav>
    </>
  );
}