import { motion } from 'framer-motion';
import { Home, ArrowLeft } from 'lucide-react';
import Lottie from 'lottie-react';

// 404 Glowing orb animation
const orbAnimation = {
  v: "5.7.4",
  fr: 30,
  ip: 0,
  op: 180,
  w: 400,
  h: 400,
  nm: "glowing-orb",
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "orb",
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            { i: { x: 0.833, y: 0.833 }, o: { x: 0.167, y: 0.167 }, t: 0, s: [50] },
            { i: { x: 0.833, y: 0.833 }, o: { x: 0.167, y: 0.167 }, t: 90, s: [100] },
            { t: 180, s: [50] }
          ]
        },
        r: {
          a: 1,
          k: [
            { i: { x: 0.667, y: 1 }, o: { x: 0.333, y: 0 }, t: 0, s: [0] },
            { t: 180, s: [360] }
          ]
        },
        p: { a: 0, k: [200, 200] },
        a: { a: 0, k: [0, 0] },
        s: {
          a: 1,
          k: [
            { i: { x: 0.667, y: 1 }, o: { x: 0.333, y: 0 }, t: 0, s: [80, 80] },
            { i: { x: 0.667, y: 1 }, o: { x: 0.333, y: 0 }, t: 90, s: [120, 120] },
            { t: 180, s: [80, 80] }
          ]
        }
      },
      ao: 0,
      shapes: [
        {
          ty: "gr",
          it: [
            {
              ty: "el",
              d: 1,
              s: { a: 0, k: [150, 150] },
              p: { a: 0, k: [0, 0] }
            },
            {
              ty: "gf",
              t: 2,
              s: { a: 0, k: [0, 0] },
              e: { a: 0, k: [150, 150] },
              g: {
                p: 3,
                k: {
                  a: 0,
                  k: [0, 0.5, 0.3, 1, 0.5, 0.7, 0.5, 1, 1, 1, 0.8, 0.9]
                }
              }
            }
          ]
        }
      ],
      ip: 0,
      op: 180,
      st: 0
    }
  ]
};

export default function NotFound() {
  const handleGoHome = () => {
    window.location.href = '/';
  };

  const handleGoBack = () => {
    window.history.back();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-pink-900/20 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        {Array.from({ length: 30 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-white/10 rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              opacity: 0,
            }}
            animate={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 8 + 5,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center px-4 max-w-2xl mx-auto">
        {/* Glass container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="bg-white/10 dark:bg-black/10 backdrop-blur-xl rounded-3xl p-12 border border-white/20 shadow-2xl"
        >
          {/* Lottie glowing orb */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1, delay: 0.3, type: "spring", bounce: 0.4 }}
            className="w-80 h-80 mx-auto mb-8"
          >
            <Lottie
              animationData={orbAnimation}
              loop={true}
              className="w-full h-full"
            />
          </motion.div>

          {/* 404 Text */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-8xl md:text-9xl font-bold bg-gradient-to-r from-purple-400 via-blue-400 to-pink-400 bg-clip-text text-transparent mb-6"
          >
            404
          </motion.h1>

          {/* Title */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-gray-200 mb-4"
          >
            Page Not Found
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-md mx-auto leading-relaxed"
          >
            The page you're looking for seems to have vanished into the digital void. 
            Let's get you back to familiar territory.
          </motion.p>

          {/* Action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleGoHome}
              className="flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300"
            >
              <Home className="w-5 h-5" />
              <span>Go Home</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleGoBack}
              className="flex items-center justify-center space-x-2 px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 text-gray-700 dark:text-gray-300 rounded-xl font-medium transition-all duration-300"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Go Back</span>
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Floating geometric shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{ rotate: 360, scale: [1, 1.2, 1] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -top-20 -left-20 w-40 h-40 border border-purple-400/20 rounded-full"
          />
          <motion.div
            animate={{ rotate: -360, scale: [1, 0.8, 1] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute -bottom-20 -right-20 w-60 h-60 border border-blue-400/20 rounded-full"
          />
          <motion.div
            animate={{ rotate: 360, x: [0, 50, 0], y: [0, -30, 0] }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/3 left-10 w-20 h-20 border border-pink-400/20 rounded-full"
          />
        </div>
      </div>
    </div>
  );
}