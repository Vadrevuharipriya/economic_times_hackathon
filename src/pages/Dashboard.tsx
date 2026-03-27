import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Search,
  Bell,
  Menu,
  PlayCircle,
  TrendingUp,
  TrendingDown,
  ChevronRight,
  X
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { useApp, type Language } from '../contexts/AppContext';

interface NewsItem {
  id: string;
  category: string;
  headline: string;
  description?: string;
  timestamp: string;
  pulse?: 'bullish' | 'bearish' | 'neutral';
  hasVideo?: boolean;
}

const primaryNews: NewsItem[] = [
  {
    id: '1',
    category: 'FINANCE',
    headline: 'RBI signals rate cut possibility as inflation eases to 5.1%',
    description: 'The Reserve Bank of India indicates a potential shift in monetary policy as consumer price index shows improvement',
    timestamp: '2 hours ago',
    pulse: 'bullish',
    hasVideo: true
  },
  {
    id: '2',
    category: 'TECHNOLOGY',
    headline: 'Tech layoffs: Indian SaaS startups face fresh wave of cuts',
    timestamp: '4 hours ago',
    pulse: 'bearish'
  },
  {
    id: '3',
    category: 'STARTUPS',
    headline: 'VC funding winter continues: Q4 sees 40% dip in deals',
    timestamp: '5 hours ago'
  },
  {
    id: '4',
    category: 'ECONOMY',
    headline: 'India FDI inflows may hit record $100 billion in FY24',
    timestamp: '6 hours ago',
    pulse: 'bullish'
  },
];

const featuredStories: NewsItem[] = [
  {
    id: '5',
    category: 'CORPORATE',
    headline: 'IT majors report strong Q4 results, TCS edges past estimates',
    description: 'India\'s top IT companies post healthy earnings amid global uncertainty',
    timestamp: '1 hour ago',
    pulse: 'bullish'
  },
  {
    id: '6',
    category: 'MARKETS',
    headline: 'Sensex closes at record high, Nifty crosses 22,500',
    timestamp: '3 hours ago'
  },
  {
    id: '7',
    category: 'REAL ESTATE',
    headline: 'Property registrations surge in Mumbai, Pune',
    timestamp: '7 hours ago'
  },
];

const sidebarSections = {
  videos: [
    { id: 'v1', headline: 'Watch: 60-second market wrap', time: '5 min' },
    { id: 'v2', headline: 'Interview: Startup CEO on funding', time: '12 min' },
    { id: 'v3', headline: 'Analysis: RBI policy impact', time: '8 min' },
  ],
  trending: [
    { id: 't1', headline: '#RBI', posts: '2.4K posts' },
    { id: 't2', headline: '#TechLayoffs', posts: '1.8K posts' },
    { id: 't3', headline: '#StartupFunding', posts: '1.2K posts' },
    { id: 't4', headline: '#ITResults', posts: '980 posts' },
  ],
  opinion: [
    { id: 'o1', author: 'Sunil Jain', headline: 'Why rate cut may not boost startups immediately' },
    { id: 'o2', author: 'Madhavan', headline: 'The SaaS consolidation story' },
  ]
};

const navCategories = ['Home', 'Markets', 'Technology', 'AI', 'Startups', 'Economy', 'Global',"Real Estate" ];

const languages: { id: Language; name: string }[] = [
  { id: 'en', name: 'EN' },
  { id: 'hi', name: 'HI' },
  { id: 'bn', name: 'BN' },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const { language, setLanguage, t: translate } = useApp();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Legacy local translations for story-specific content
  const t = (key: string): string => {
    return translate(key) || key;
  };

  const getNavLabel = (cat: string): string => {
    const navLabels: Record<string, Record<Language, string>> = {
      'Home': { en: 'Home', hi: 'होम', bn: 'হোম', ta: 'முகப்பு', te: 'హోమ్' },
      'Markets': { en: 'Markets', hi: 'बाजार', bn: 'বাজার', ta: 'சந்தை', te: 'మార్కెట్' },
      'Technology': { en: 'Tech', hi: 'टेक', bn: 'টেক', ta: 'தொழில்', te: 'టెక్' },
      'AI': { en: 'AI', hi: 'एआई', bn: 'এআই', ta: 'ஏஐ', te: 'ఏఐ' },
      'Startups': { en: 'Startups', hi: 'स्टार्टअप', bn: 'স্টার্টআப்', ta: 'தொடக்கங்கள்', te: 'స్టార్ట్‌అप्स' },
      'Economy': { en: 'Economy', hi: 'अर्थव्यवस्था', bn: 'অর্থনীতি', ta: 'பொருளாதாரம்', te: 'ఆర్థిక వ్యవస్థ' },
      'Global': { en: 'Global', hi: 'वैश्विक', bn: 'বৈশ্বিক', ta: 'உலக', te: 'global' },
      'Real Estate': { en: 'Real Estate', hi: 'रियल एस्टेट', bn: 'রিয়েল এস্টেট', ta: 'ரியல் எஸ்டேட்', te: 'రియల్ ఎస్టేట్' },
    };
    return navLabels[cat]?.[language] || cat;
  };

  const handleCategoryClick = (category: string) => {
    setSelectedCategory(category === selectedCategory ? null : category);
  };

  const getFilteredNews = () => {
    if (!selectedCategory || selectedCategory === 'Home') return primaryNews;
    return primaryNews.filter(news => news.category.toLowerCase() === selectedCategory.toLowerCase());
  };

  const getPulseIcon = (pulse?: string) => {
    if (pulse === 'bullish') return <TrendingUp className="w-3 h-3 text-green-600" />;
    if (pulse === 'bearish') return <TrendingDown className="w-3 h-3 text-red-600" />;
    return null;
  };

  const formatDate = () => {
    const now = new Date();
    return now.toLocaleDateString('en-IN', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    }).toUpperCase();
  };

  return (
    <div className="min-h-screen bg-[#f6f6f6]">
      {/* HEADER - ET Style */}
      <header className="bg-white border-b border-gray-300">
        {/* Top Strip */}
        <div className="max-w-[1200px] mx-auto px-2 md:px-4 py-1 border-b border-gray-200 flex justify-between items-center">
          <span className="text-xs text-gray-500">{formatDate()}</span>
          <div className="flex items-center space-x-2 md:space-x-4 text-xs text-gray-500">
            <span className="hidden sm:inline">Thursday, March 27, 2026</span>
            <span className="text-gray-400 hidden sm:inline">|</span>
            <span className="hidden md:inline">Mumbai Edition</span>
          </div>
        </div>

        {/* Logo Row */}
        <div className="max-w-[1200px] mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button 
              className="text-gray-600 hover:text-gray-900"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
          
          <div className="text-center cursor-pointer" onClick={() => navigate('/')}>
            <h1 className="text-3xl font-bold tracking-tight" style={{ fontFamily: 'Georgia, serif' }}>
              <span className="text-gray-900">Economic Times</span>
              <span className="text-orange-700 ml-1">AI</span>
            </h1>
            <p className="text-xs text-gray-500 mt-1 tracking-wider">THE FINANCIAL DAILY</p>
          </div>

          <div className="flex items-center space-x-2 md:space-x-4">
            {/* Language Toggle */}
            <div className="flex items-center border border-gray-300 bg-white">
              {languages.map((lang) => (
                <button
                  key={lang.id}
                  onClick={() => setLanguage(lang.id)}
                  className={`px-2 md:px-3 py-1.5 text-xs font-medium transition-colors ${
                    language === lang.id
                      ? 'bg-gray-900 text-white'
                      : 'bg-transparent text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {lang.name}
                </button>
              ))}
            </div>
            <Button variant="ghost" size="icon" className="text-gray-600">
              <Bell className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Navigation Bar */}
        <div className="max-w-[1200px] mx-auto px-4 border-t border-b border-gray-300">
          <nav className="flex items-center space-x-0 overflow-x-auto py-2">
            {navCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryClick(cat)}
                className={`px-4 py-1 text-sm font-medium whitespace-nowrap border-r border-gray-200 last:border-r-0 ${
                  selectedCategory === cat || (cat === 'Home' && !selectedCategory) 
                    ? 'text-orange-700' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {getNavLabel(cat)}
              </button>
            ))}
          </nav>
        </div>

        {/* Search Bar */}
        <div className="max-w-[1200px] mx-auto px-4 py-3 border-b border-gray-200">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder={t('search.placeholder')}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 bg-gray-50 focus:bg-white focus:outline-none focus:border-gray-400 text-sm"
            />
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/50 z-40"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          {/* Drawer */}
          <div className="fixed top-0 right-0 h-full w-80 max-w-[85vw] bg-white shadow-2xl z-50 overflow-y-auto">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">Menu</h2>
              <button 
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-full"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>
            <div className="p-4">
              {/* Categories */}
              <div className="space-y-2">
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Categories</h3>
                {navCategories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => handleCategoryClick(cat)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-colors flex items-center justify-between ${
                      selectedCategory === cat 
                        ? 'bg-orange-100 text-orange-700 font-medium' 
                        : 'hover:bg-gray-100 text-gray-700'
                    }`}
                  >
                    <span>{getNavLabel(cat)}</span>
                    {selectedCategory === cat && (
                      <ChevronRight className="w-4 h-4" />
                    )}
                  </button>
                ))}
              </div>
              
              {/* Selected Category News */}
              {selectedCategory && selectedCategory !== 'Home' && (
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
                    {selectedCategory} News
                  </h3>
                  <div className="space-y-3">
                    {getFilteredNews().map((news) => (
                      <div
                        key={news.id}
                        className="p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100"
                        onClick={() => {
                          navigate(`/story/${news.id}`);
                          setIsMobileMenuOpen(false);
                        }}
                      >
                        <span className="text-xs text-orange-700 font-medium">{news.category}</span>
                        <p className="text-sm text-gray-900 mt-1 line-clamp-2">{news.headline}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {/* MAIN CONTENT - 3 Column Newspaper Layout */}
      <main className="max-w-[1200px] mx-auto px-2 md:px-4 py-4 md:py-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6">
          
          {/* LEFT COLUMN (40%) - Primary News Feed */}
          <div className="col-span-12 lg:col-span-5">
            <div className="border-b border-gray-300 pb-2 mb-4">
              <h2 className="label-small text-gray-500">LEAD STORIES</h2>
            </div>
            
            <div className="space-y-0">
              {getFilteredNews().map((news, index) => (
                <motion.div
                  key={news.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="group py-4 border-b border-gray-200 last:border-b-0 cursor-pointer hover:bg-gray-50 -mx-2 px-2"
                  onClick={() => navigate(`/story/${news.id}`)}
                >
                  <div className="flex items-start space-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-400 mt-2 flex-shrink-0 group-hover:bg-orange-600 transition-colors" />
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="label-small text-orange-700">{news.category}</span>
                        {news.hasVideo && (
                          <PlayCircle className="w-3 h-3 text-gray-400" />
                        )}
                        {getPulseIcon(news.pulse)}
                      </div>
                      <h3 className="headline-md text-gray-900 group-hover:text-orange-700 transition-colors">
                        {news.headline}
                      </h3>
                      {news.description && (
                        <p className="text-sm text-gray-600 mt-1 line-clamp-2">{news.description}</p>
                      )}
                      <span className="timestamp mt-1 block">{news.timestamp}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* CENTER COLUMN (35%) - Featured Stories */}
          <div className="col-span-12 lg:col-span-4 border-l border-r border-gray-200 px-6">
            <div className="border-b border-gray-300 pb-2 mb-4">
              <h2 className="label-small text-gray-500">FEATURED</h2>
            </div>

            {/* Main Featured */}
            {featuredStories[0] && (
              <div 
                className="mb-6 cursor-pointer group"
                onClick={() => navigate(`/story/${featuredStories[0].id}`)}
              >
                <div className="aspect-[16/9] bg-gray-200 mb-3 flex items-center justify-center">
                  <PlayCircle className="w-12 h-12 text-gray-400 group-hover:text-orange-600 transition-colors" />
                </div>
                <span className="label-small text-orange-700">{featuredStories[0].category}</span>
                <h2 className="headline-xl text-gray-900 mt-1 group-hover:text-orange-700 transition-colors">
                  {featuredStories[0].headline}
                </h2>
                <p className="text-sm text-gray-600 mt-2">{featuredStories[0].description}</p>
                <span className="timestamp mt-2 block">{featuredStories[0].timestamp}</span>
              </div>
            )}

            <div className="border-t border-gray-200 pt-4">
              {featuredStories.slice(1).map((story) => (
                <div
                  key={story.id}
                  className="py-3 border-b border-gray-100 cursor-pointer group"
                  onClick={() => navigate(`/story/${story.id}`)}
                >
                  <span className="label-small text-gray-500">{story.category}</span>
                  <h3 className="headline-md text-gray-900 mt-1 group-hover:text-orange-700 transition-colors">
                    {story.headline}
                  </h3>
                  <span className="timestamp">{story.timestamp}</span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN (25%) - Sidebar */}
          <div className="col-span-12 lg:col-span-3 space-y-6">
            
            {/* Videos Section */}
            <div>
              <div className="flex items-center justify-between border-b border-gray-300 pb-2 mb-3">
                <h2 className="label-small text-gray-500">VIDEOS</h2>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </div>
              <div className="space-y-3">
                {sidebarSections.videos.map((video) => (
                  <div key={video.id} className="flex items-start space-x-3 cursor-pointer group">
                    <div className="w-16 h-10 bg-gray-200 flex-shrink-0 flex items-center justify-center">
                      <PlayCircle className="w-5 h-5 text-gray-500" />
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-gray-800 group-hover:text-orange-700 transition-colors line-clamp-2">
                        {video.headline}
                      </h4>
                      <span className="text-xs text-gray-500">{video.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Opinion Section */}
            <div>
              <div className="flex items-center justify-between border-b border-gray-300 pb-2 mb-3">
                <h2 className="label-small text-gray-500">OPINION</h2>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </div>
              <div className="space-y-3">
                {sidebarSections.opinion.map((item) => (
                  <div key={item.id} className="cursor-pointer group">
                    <span className="text-xs text-orange-700 font-medium">{item.author}</span>
                    <h4 className="text-sm font-medium text-gray-800 group-hover:text-orange-700 transition-colors mt-0.5">
                      {item.headline}
                    </h4>
                  </div>
                ))}
              </div>
            </div>

            {/* Trending Section */}
            <div>
              <div className="flex items-center justify-between border-b border-gray-300 pb-2 mb-3">
                <h2 className="label-small text-gray-500">TRENDING</h2>
              </div>
              <div className="space-y-2">
                {sidebarSections.trending.map((item) => (
                  <div key={item.id} className="flex items-center justify-between cursor-pointer group py-1">
                    <span className="text-sm font-medium text-orange-700 group-hover:text-orange-800">
                      {item.headline}
                    </span>
                    <span className="text-xs text-gray-500">{item.posts}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Advertisement Placeholder */}
            <div className="border border-gray-200 bg-gray-50 p-4 text-center">
              <span className="text-xs text-gray-400">Advertisement</span>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-300 py-8 mt-8">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="text-center flex-1">
              <span className="text-xl font-bold text-gray-900">Economic Times</span>
              <span className="text-orange-700 ml-1">AI</span>
              <p className="text-xs text-gray-500 mt-2">© 2026 Economic Times. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}