import React from 'react';
import { useTheme } from './ThemeContext';
import { Moon, Sun, Zap } from 'lucide-react';
import { motion } from 'motion/react';

const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  const getIcon = () => {
    switch (theme) {
      case 'midnight': return <Moon size={20} />;
      case 'snow': return <Sun size={20} />;
      case 'neon': return <Zap size={20} />;
    }
  };

  const getLabel = () => {
    switch (theme) {
      case 'midnight': return 'Midnight';
      case 'snow': return 'Snow';
      case 'neon': return 'Neon';
    }
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={toggleTheme}
      className="flex items-center gap-2 px-3 py-2 rounded-full border border-brand-accent/30 bg-brand-dark/50 text-brand-accent hover:bg-brand-accent hover:text-white transition-all shadow-lg backdrop-blur-sm"
      title={`Current Theme: ${getLabel()}`}
    >
      {getIcon()}
      <span className="text-xs font-bold uppercase tracking-wider hidden lg:inline">
        {getLabel()}
      </span>
    </motion.button>
  );
};

export default ThemeToggle;
