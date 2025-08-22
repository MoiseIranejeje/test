module.exports = {
  content: ["./pages/*.{html,js}", "./index.html", "./js/*.js", "./components/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        // Primary Colors - Deep Navy
        primary: {
          DEFAULT: "#1E3A5F", // deep-navy
          50: "#F0F4F8", // deep-navy-50
          100: "#D9E2EC", // deep-navy-100
          200: "#BCCCDC", // deep-navy-200
          300: "#9FB3C8", // deep-navy-300
          400: "#829AB1", // deep-navy-400
          500: "#627D98", // deep-navy-500
          600: "#486581", // deep-navy-600
          700: "#334E68", // deep-navy-700
          800: "#243B53", // deep-navy-800
          900: "#1E3A5F", // deep-navy-900
        },
        
        // Secondary Colors - Off White
        secondary: {
          DEFAULT: "#F8F9FA", // off-white
          50: "#FFFFFF", // off-white-50
          100: "#F8F9FA", // off-white-100
          200: "#F1F3F4", // off-white-200
          300: "#E9ECEF", // off-white-300
          400: "#DEE2E6", // off-white-400
          500: "#CED4DA", // off-white-500
        },
        
        // Accent Colors - Warm Orange
        accent: {
          DEFAULT: "#E67E22", // warm-orange
          50: "#FDF4E7", // warm-orange-50
          100: "#FCE4CA", // warm-orange-100
          200: "#F9C895", // warm-orange-200
          300: "#F6AC60", // warm-orange-300
          400: "#F3902B", // warm-orange-400
          500: "#E67E22", // warm-orange-500
          600: "#D35400", // warm-orange-600
          700: "#B7472A", // warm-orange-700
          800: "#9C3A2A", // warm-orange-800
          900: "#7E2D1F", // warm-orange-900
        },
        
        // Background Colors
        background: "#FFFFFF", // pure-white
        surface: "#F1F3F4", // subtle-gray
        
        // Text Colors
        text: {
          primary: "#2C3E50", // dark-charcoal
          secondary: "#6C757D", // medium-gray
        },
        
        // Status Colors
        success: {
          DEFAULT: "#27AE60", // professional-green
          50: "#E8F5E8", // professional-green-50
          100: "#C8E6C9", // professional-green-100
          500: "#27AE60", // professional-green-500
          600: "#229954", // professional-green-600
          700: "#1E8449", // professional-green-700
        },
        
        warning: {
          DEFAULT: "#F39C12", // balanced-amber
          50: "#FEF9E7", // balanced-amber-50
          100: "#FCF3CF", // balanced-amber-100
          500: "#F39C12", // balanced-amber-500
          600: "#E67E22", // balanced-amber-600
          700: "#D68910", // balanced-amber-700
        },
        
        error: {
          DEFAULT: "#E74C3C", // clear-red
          50: "#FDEDEC", // clear-red-50
          100: "#FADBD8", // clear-red-100
          500: "#E74C3C", // clear-red-500
          600: "#CB4335", // clear-red-600
          700: "#B03A2E", // clear-red-700
        },
      },
      
      fontFamily: {
        // Headings - Inter
        sans: ['Inter', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        
        // Body - Open Sans
        body: ['Open Sans', 'sans-serif'],
        'open-sans': ['Open Sans', 'sans-serif'],
        
        // Captions - Source Sans Pro
        caption: ['Source Sans Pro', 'sans-serif'],
        'source-sans': ['Source Sans Pro', 'sans-serif'],
        
        // Data - JetBrains Mono
        mono: ['JetBrains Mono', 'monospace'],
        'jetbrains': ['JetBrains Mono', 'monospace'],
      },
      
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1' }],
        '6xl': ['3.75rem', { lineHeight: '1' }],
      },
      
      boxShadow: {
        'professional': '0 2px 8px rgba(30, 58, 95, 0.08)',
        'professional-md': '0 4px 12px rgba(30, 58, 95, 0.12)',
        'professional-lg': '0 8px 24px rgba(30, 58, 95, 0.16)',
        'professional-xl': '0 16px 32px rgba(30, 58, 95, 0.20)',
      },
      
      borderRadius: {
        'professional': '8px',
        'professional-lg': '12px',
        'professional-xl': '16px',
      },
      
      transitionDuration: {
        'fast': '200ms',
        'normal': '300ms',
        'slow': '400ms',
      },
      
      transitionTimingFunction: {
        'professional': 'ease-out',
        'professional-smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      
      animation: {
        'fade-in': 'fadeIn 300ms ease-out',
        'slide-up': 'slideUp 400ms cubic-bezier(0.4, 0, 0.2, 1)',
        'slide-down': 'slideDown 400ms cubic-bezier(0.4, 0, 0.2, 1)',
        'scale-in': 'scaleIn 200ms ease-out',
      },
      
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      
      maxWidth: {
        '8xl': '88rem',
        '9xl': '96rem',
      },
    },
  },
  plugins: [],
}