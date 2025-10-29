"use client";

import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Shuffle, Sparkles } from "lucide-react";

// Random article data
const randomArticles = {
  featured: [
    {
      image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&h=300&fit=crop",
      category: "FASHION",
      title: "The Ultimate Guide to Minimalist Wardrobe Essentials",
      excerpt: "Discover how to build a capsule wardrobe that works for every season. Quality over quantity has never been more relevant..."
    },
    {
      image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&h=300&fit=crop",
      category: "WELLNESS",
      title: "Morning Routines That Transform Your Day",
      excerpt: "Start your day with intention and purpose. These science-backed habits will boost your energy and productivity..."
    },
    {
      image: "https://images.unsplash.com/photo-1540221652346-e5dd6b50f3e7?w=400&h=300&fit=crop",
      category: "BEAUTY",
      title: "Natural Skincare: The Power of Plant-Based Ingredients",
      excerpt: "Embrace the beauty of nature with these organic skincare solutions. Your skin will thank you for making the switch..."
    },
    {
      image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&h=300&fit=crop",
      category: "TRENDS",
      title: "Sustainable Fashion: The Future is Now",
      excerpt: "Eco-friendly fashion is no longer a niche market. Learn how to make conscious choices without sacrificing style..."
    }
  ],
  main: {
    image: "https://images.unsplash.com/photo-1558769132-cb1aea1f1f57?w=800&h=600&fit=crop",
    category: "LIFESTYLE",
    title: "The Art of Slow Living: Finding Balance in a Fast-Paced World",
    excerpt: "In our rush to do everything, we often forget to do what matters. Discover the transformative power of slowing down and being present..."
  },
  feed: [
    {
      category: "CULTURE",
      title: "The Renaissance of Artisan Craftsmanship",
      excerpt: "Handmade goods are experiencing a remarkable comeback. Meet the makers who are keeping traditional crafts alive in the modern world..."
    },
    {
      category: "WELLNESS",
      title: "Mindful Movement: Beyond Traditional Exercise",
      excerpt: "Fitness isn't just about burning calories. Explore how intentional movement can improve both physical and mental well-being..."
    },
    {
      category: "BEAUTY",
      title: "The Science of Beauty Sleep: It's Not a Myth",
      excerpt: "Quality sleep is the ultimate beauty treatment. Discover the scientific connection between rest and radiant skin..."
    },
    {
      category: "LIFESTYLE",
      title: "Digital Detox: Reclaiming Your Time and Attention",
      excerpt: "Our devices dominate our lives, but it doesn't have to be this way. Learn practical strategies for a healthier relationship with technology..."
    }
  ],
  editorChoice: [
    {
      image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=200&h=200&fit=crop",
      category: "BEAUTY",
      title: "K-Beauty Secrets: The 10-Step Routine Explained"
    },
    {
      image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=200&h=200&fit=crop",
      category: "FASHION",
      title: "Vintage Shopping: Finding Hidden Treasures"
    },
    {
      image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&h=200&fit=crop",
      category: "WELLNESS",
      title: "Yoga for Beginners: Start Your Journey Today"
    },
    {
      image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=200&h=200&fit=crop",
      category: "TRENDS",
      title: "Color Psychology: Dressing for Success"
    },
    {
      image: "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=200&h=200&fit=crop",
      category: "CULTURE",
      title: "Coffee Culture Around the World"
    },
    {
      image: "https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?w=200&h=200&fit=crop",
      category: "LIFESTYLE",
      title: "The Minimalist Home: Less is More"
    }
  ],
  trending: [
    {
      image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600&h=400&fit=crop",
      category: "FASHION",
      title: "Street Style Trends from Fashion Week 2025"
    },
    {
      image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&h=400&fit=crop",
      category: "TRAVEL",
      title: "Wanderlust: The Most Instagrammable Destinations"
    },
    {
      image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=400&fit=crop",
      category: "FASHION",
      title: "The Return of 90s Fashion: Y2K Aesthetic"
    }
  ],
  styleArticles: [
    {
      image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=600&h=400&fit=crop",
      category: "FASHION",
      title: "Capsule Wardrobe Essentials for Every Season",
      excerpt: "Build a versatile wardrobe with these timeless pieces. Quality investment items that will last for years to come..."
    },
    {
      image: "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=600&h=400&fit=crop",
      category: "WELLNESS",
      title: "The Ultimate Guide to Self-Care Sundays",
      excerpt: "Transform your Sundays into a sanctuary of rest and rejuvenation. Simple rituals that make a big difference..."
    },
    {
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&h=400&fit=crop",
      category: "LIFESTYLE",
      title: "Work-Life Balance: Setting Healthy Boundaries",
      excerpt: "Success isn't just about career achievements. Learn how to create harmony between professional and personal life..."
    },
    {
      image: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=600&h=400&fit=crop",
      category: "CULTURE",
      title: "The Art of Conversation: Lost Skills in the Digital Age",
      excerpt: "Meaningful connections start with genuine dialogue. Rediscover the power of face-to-face communication..."
    }
  ],
  recentStories: [
    "The Psychology of Color in Interior Design",
    "Meditation Apps That Actually Work",
    "Zero-Waste Living: A Beginner's Guide",
    "The Best Books to Read This Season",
    "Plant-Based Eating: Getting Started"
  ]
};

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#fafaf9] to-[#f5f3f0]">
      {/* Header */}
      <header className="bg-gradient-to-r from-white via-[#fff5f0] to-white border-b sticky top-0 z-50 shadow-md backdrop-blur-sm bg-opacity-95">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between py-4 text-sm">
            <div className="hidden md:flex items-center gap-2 text-gray-600">
              <Sparkles className="w-4 h-4 text-[#d4a574]" />
              <span className="font-medium">Tuesday, Oct 28, 2025</span>
            </div>
            <div className="md:hidden w-10"></div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-[#d4a574] animate-pulse"></div>
              <h1 className="text-2xl md:text-5xl font-extrabold bg-gradient-to-r from-[#b8856a] via-[#d4a574] to-[#8b6f47] bg-clip-text text-transparent tracking-tight">
                StyleVerse
              </h1>
              <div className="w-2 h-2 rounded-full bg-[#d4a574] animate-pulse"></div>
            </div>
            <div className="flex items-center gap-3">
              <button className="hover:text-[#d4a574] transition-all hover:scale-110" aria-label="Random post">
                <Shuffle className="w-5 h-5" />
              </button>
              <button className="hover:text-[#d4a574] transition-all hover:scale-110" aria-label="Search">
                <Search className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-[65px] z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <ul className="flex items-center justify-center gap-3 md:gap-8 py-4 text-xs md:text-sm font-bold flex-wrap">
            <li><a href="#" className="hover:text-[#d4a574] transition-all hover:scale-105 relative group">
              HOME
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#d4a574] group-hover:w-full transition-all duration-300"></span>
            </a></li>
            <li><a href="#" className="hover:text-[#d4a574] transition-all hover:scale-105 relative group">
              BEAUTY
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#d4a574] group-hover:w-full transition-all duration-300"></span>
            </a></li>
            <li><a href="#" className="hover:text-[#d4a574] transition-all hover:scale-105 relative group">
              LIFESTYLE
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#d4a574] group-hover:w-full transition-all duration-300"></span>
            </a></li>
            <li><a href="#" className="hover:text-[#d4a574] transition-all hover:scale-105 relative group hidden md:inline">
              WELLNESS
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#d4a574] group-hover:w-full transition-all duration-300"></span>
            </a></li>
            <li><a href="#" className="hover:text-[#d4a574] transition-all hover:scale-105 relative group">
              TRENDS
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#d4a574] group-hover:w-full transition-all duration-300"></span>
            </a></li>
            <li><a href="#" className="hover:text-[#d4a574] transition-all hover:scale-105 relative group">
              CULTURE
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#d4a574] group-hover:w-full transition-all duration-300"></span>
            </a></li>
          </ul>
        </div>
      </nav>

      {/* Gilt Announcement Banner */}
      <div className="bg-gradient-to-r from-[#d4a574] via-[#b8856a] to-[#d4a574] sticky top-[125px] z-30">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-center gap-3 text-white text-sm md:text-base font-semibold">
            <Sparkles className="w-5 h-5 animate-pulse" />
            <span className="text-center">
              🎉 <strong>Gilt Flash Sale</strong> - Up to 70% OFF Designer Brands | Limited Time Only!
            </span>
            <a href="https://www.gilt.com/" target="_blank" rel="noopener noreferrer" className="ml-2 hidden md:inline-flex">
              <Button size="sm" variant="outline" className="border-white text-white hover:bg-white hover:text-[#d4a574]">
                Shop Now
              </Button>
            </a>
          </div>
        </div>
      </div>

      {/* Featured Partner - Gilt */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#1a1a1a] via-[#2d2520] to-[#1a1a1a] p-8 md:p-12 shadow-2xl border border-[#d4a574]/30 mb-8">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#d4a574] rounded-full filter blur-3xl opacity-10"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#b8856a] rounded-full filter blur-3xl opacity-10"></div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Sparkles className="w-6 h-6 text-[#d4a574]" />
                <span className="text-[#d4a574] text-sm font-bold uppercase tracking-wider">Featured Partner</span>
              </div>

              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
                Gilt
              </h2>

              <p className="text-xl text-[#d4a574] font-semibold mb-4">
                Luxury Flash Sales - Up to 70% Off
              </p>

              <p className="text-gray-300 mb-6 leading-relaxed">
                Discover designer fashion, home décor, and exclusive experiences at unbeatable prices.
                Gilt brings you hand-picked luxury items from top brands, available for a limited time only.
                Join millions of savvy shoppers and elevate your style without breaking the bank.
              </p>

              <div className="flex flex-wrap gap-3 mb-6">
                <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-[#d4a574]/30">
                  <span className="text-white text-sm">Designer Brands</span>
                </div>
                <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-[#d4a574]/30">
                  <span className="text-white text-sm">Flash Sales</span>
                </div>
                <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-[#d4a574]/30">
                  <span className="text-white text-sm">Exclusive Access</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <a href="https://www.gilt.com/" target="_blank" rel="noopener noreferrer">
                  <Button className="bg-gradient-to-r from-[#d4a574] to-[#b8856a] hover:from-[#b8856a] hover:to-[#d4a574] text-white px-8 py-6 text-lg font-bold shadow-xl hover:shadow-2xl transition-all hover:scale-105">
                    Shop Gilt Now
                  </Button>
                </a>
                <a href="https://www.gilt.com/" target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" className="border-2 border-[#d4a574] text-[#d4a574] hover:bg-[#d4a574] hover:text-white px-8 py-6 text-lg font-bold transition-all">
                    Learn More
                  </Button>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img
                  src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=300&h=400&fit=crop"
                  alt="Designer Fashion"
                  className="w-full h-64 object-cover rounded-lg shadow-lg hover:scale-105 transition-transform duration-300"
                />
                <img
                  src="https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=300&h=300&fit=crop"
                  alt="Luxury Accessories"
                  className="w-full h-48 object-cover rounded-lg shadow-lg hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="space-y-4 mt-8">
                <img
                  src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=300&h=300&fit=crop"
                  alt="Home Decor"
                  className="w-full h-48 object-cover rounded-lg shadow-lg hover:scale-105 transition-transform duration-300"
                />
                <img
                  src="https://images.unsplash.com/photo-1562183241-b937e95585b6?w=300&h=400&fit=crop"
                  alt="Designer Shoes"
                  className="w-full h-64 object-cover rounded-lg shadow-lg hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-8 pt-8 border-t border-white/10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold text-[#d4a574] mb-1">70%</div>
                <div className="text-gray-400 text-sm">Discount Up To</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-[#d4a574] mb-1">500+</div>
                <div className="text-gray-400 text-sm">Top Brands</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-[#d4a574] mb-1">Daily</div>
                <div className="text-gray-400 text-sm">New Sales</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-[#d4a574] mb-1">10M+</div>
                <div className="text-gray-400 text-sm">Happy Members</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content - Three Column Layout */}
      <div className="max-w-7xl mx-auto px-4 py-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Sidebar - Featured Posts */}
          <aside className="lg:col-span-3">
            <div className="relative pb-3 mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <span className="w-1 h-6 bg-gradient-to-b from-[#d4a574] to-[#b8856a] rounded-full"></span>
                Featured Posts
              </h2>
              <a href="#" className="text-sm hover:text-[#d4a574] font-semibold transition-all">View All &gt;</a>
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#d4a574] via-[#b8856a] to-transparent"></div>
            </div>

            <div className="space-y-6">
              {randomArticles.featured.map((article, index) => (
                <FeaturedCard
                  key={index}
                  image={article.image}
                  category={article.category}
                  title={article.title}
                  excerpt={article.excerpt}
                />
              ))}
            </div>
          </aside>

          {/* Main Content Area */}
          <main className="lg:col-span-6">
            <MainArticle
              image={randomArticles.main.image}
              category={randomArticles.main.category}
              title={randomArticles.main.title}
              excerpt={randomArticles.main.excerpt}
            />

            <div className="mt-8 space-y-6">
              {randomArticles.feed.map((item, index) => (
                <ArticleCard
                  key={index}
                  category={item.category}
                  title={item.title}
                  excerpt={item.excerpt}
                />
              ))}
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-center gap-2 mt-8">
              <Button variant="default" className="bg-gradient-to-r from-[#d4a574] to-[#b8856a] hover:from-[#b8856a] hover:to-[#d4a574] w-10 h-10">1</Button>
              <Button variant="outline" className="w-10 h-10 hover:bg-[#d4a574] hover:text-white hover:border-[#d4a574]">2</Button>
              <Button variant="outline" className="w-10 h-10 hover:bg-[#d4a574] hover:text-white hover:border-[#d4a574]">&rarr;</Button>
            </div>
          </main>

          {/* Right Sidebar - Editor Choice */}
          <aside className="lg:col-span-3">
            <div className="relative pb-3 mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <span className="w-1 h-6 bg-gradient-to-b from-[#d4a574] to-[#b8856a] rounded-full"></span>
                Editor Choice
              </h2>
              <a href="#" className="text-sm hover:text-[#d4a574] font-semibold transition-all">View All &gt;</a>
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#d4a574] via-[#b8856a] to-transparent"></div>
            </div>

            <div className="space-y-4">
              {randomArticles.editorChoice.map((item, index) => (
                <EditorCard
                  key={index}
                  image={item.image}
                  category={item.category}
                  title={item.title}
                />
              ))}
            </div>

            {/* Gilt Quick Access */}
            <div className="bg-gradient-to-br from-[#2d2520] to-[#1a1a1a] p-6 rounded-lg shadow-lg border-2 border-[#d4a574]">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-5 h-5 text-[#d4a574]" />
                <h3 className="font-bold text-white">Gilt Flash Sale</h3>
              </div>
              <img
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&h=250&fit=crop"
                alt="Gilt"
                className="w-full h-40 object-cover rounded-lg mb-4"
              />
              <p className="text-gray-300 text-sm mb-4">
                Up to 70% off luxury brands. New sales daily!
              </p>
              <a href="https://www.gilt.com/" target="_blank" rel="noopener noreferrer" className="block">
                <Button className="w-full bg-gradient-to-r from-[#d4a574] to-[#b8856a] hover:from-[#b8856a] hover:to-[#d4a574] shadow-md">
                  Shop Now
                </Button>
              </a>
            </div>

            {/* Search Widget */}
            <div className="mt-8 bg-white p-5 rounded-lg shadow-sm border border-gray-100">
              <h3 className="font-bold mb-3 flex items-center gap-2">
                <Search className="w-4 h-4 text-[#d4a574]" />
                Search
              </h3>
              <div className="flex gap-2">
                <Input placeholder="Discover more..." className="flex-1" />
                <Button className="bg-gradient-to-r from-[#d4a574] to-[#b8856a] hover:from-[#b8856a] hover:to-[#d4a574] px-6 shadow-md">Search</Button>
              </div>
            </div>

            {/* Featured Banner */}
            <div className="mt-8 bg-gradient-to-br from-[#fff5f0] to-[#ffeee5] p-6 rounded-lg shadow-md border border-[#d4a574]/20">
              <h3 className="font-bold mb-3 text-[#8b6f47]">Seasonal Collection</h3>
              <img
                src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=300&fit=crop"
                alt="Seasonal Style"
                className="w-full rounded-lg shadow-sm"
              />
            </div>

            {/* Special Offer */}
            <div className="mt-8 relative overflow-hidden rounded-lg shadow-lg">
              <div className="absolute inset-0 bg-gradient-to-br from-[#d4a574]/10 to-[#b8856a]/10"></div>
              <div className="relative bg-gradient-to-r from-[#3d3530] to-[#5a4a3a] p-8 rounded-lg text-center">
                <h3 className="text-2xl font-bold text-white mb-2">Limited Time Offer</h3>
                <p className="text-[#d4a574] text-xl font-semibold mb-4">30% OFF</p>
                <p className="text-gray-300 text-sm">New Arrivals Collection</p>
              </div>
            </div>

            {/* Recent Articles */}
            <div className="mt-8 bg-white p-5 rounded-lg shadow-sm border border-gray-100">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#d4a574]" />
                Recent Stories
              </h3>
              <ul className="space-y-3 text-sm">
                {randomArticles.recentStories.map((story, index) => (
                  <li key={index}>
                    <a href="#" className="hover:text-[#d4a574] transition-colors flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#d4a574] mt-1.5 flex-shrink-0"></span>
                      <span>{story}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        {/* Second Editor Choice Section - Celebrity */}
        <div className="mt-12">
          <div className="relative pb-3 mb-8 flex items-center justify-between">
            <h2 className="text-2xl font-bold flex items-center gap-3">
              <span className="w-1.5 h-8 bg-gradient-to-b from-[#d4a574] to-[#b8856a] rounded-full"></span>
              Trending Now
            </h2>
            <a href="#" className="text-sm hover:text-[#d4a574] font-semibold transition-all">View All &gt;</a>
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#d4a574] via-[#b8856a] to-transparent"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {randomArticles.trending.map((item, index) => (
              <CelebCard
                key={index}
                image={item.image}
                category={item.category}
                title={item.title}
              />
            ))}
          </div>
        </div>

        {/* Additional Style Articles */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {randomArticles.styleArticles.map((item, index) => (
            <StyleArticle
              key={index}
              image={item.image}
              category={item.category}
              title={item.title}
              excerpt={item.excerpt}
            />
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-[#3d3530] via-[#2c2520] to-[#3d3530] text-white py-12 mt-16 border-t-4 border-[#d4a574]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-6">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-[#d4a574] to-[#b8856a] bg-clip-text text-transparent mb-2">
              StyleVerse
            </h2>
            <p className="text-gray-400 text-sm">Where Style Meets Substance</p>
          </div>
          <div className="flex flex-wrap justify-center gap-8 text-sm mb-6">
            <a href="#" className="hover:text-[#d4a574] transition-all">About</a>
            <a href="#" className="hover:text-[#d4a574] transition-all">Contact</a>
            <a href="#" className="hover:text-[#d4a574] transition-all">Privacy Policy</a>
            <a href="#" className="hover:text-[#d4a574] transition-all">Terms and Conditions</a>
          </div>
          <div className="text-center text-xs text-gray-500">
            © 2025 StyleVerse. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

function MainArticle({ image, category, title, excerpt }: { image: string; category: string; title: string; excerpt: string }) {
  return (
    <Card className="overflow-hidden shadow-sm">
      <img src={image} alt={title} className="w-full h-80 object-cover" />
      <div className="p-6">
        <span className="text-xs font-semibold text-[#d4a574] uppercase">{category}</span>
        <h2 className="text-2xl font-bold mt-2 mb-3 leading-tight">{title}</h2>
        <p className="text-gray-600 text-sm leading-relaxed">{excerpt}</p>
      </div>
    </Card>
  );
}

function ArticleCard({ category, title, excerpt }: { category: string; title: string; excerpt: string }) {
  return (
    <Card className="p-4 shadow-sm">
      <span className="text-xs font-semibold text-[#d4a574] uppercase">{category}</span>
      <h3 className="text-lg font-bold mt-2 mb-2 leading-tight">{title}</h3>
      <p className="text-gray-600 text-sm leading-relaxed">{excerpt}</p>
    </Card>
  );
}

function FeaturedCard({ image, category, title, excerpt }: { image: string; category: string; title: string; excerpt: string }) {
  return (
    <Card className="overflow-hidden shadow-sm">
      <img src={image} alt={title} className="w-full h-40 object-cover" />
      <div className="p-4">
        <span className="text-xs font-semibold text-[#d4a574] uppercase">{category}</span>
        <h3 className="text-base font-bold mt-2 mb-2 leading-tight">{title}</h3>
        <p className="text-gray-600 text-xs leading-relaxed">{excerpt}</p>
      </div>
    </Card>
  );
}

function EditorCard({ image, category, title }: { image: string; category: string; title: string }) {
  return (
    <div className="flex gap-3">
      <img src={image} alt={title} className="w-20 h-20 object-cover rounded" />
      <div className="flex-1">
        <span className="text-xs font-semibold text-[#d4a574] uppercase">{category}</span>
        <h4 className="text-sm font-bold mt-1 leading-tight">{title}</h4>
      </div>
    </div>
  );
}

function CelebCard({ image, category, title }: { image: string; category: string; title: string }) {
  return (
    <Card className="overflow-hidden">
      <img src={image} alt={title} className="w-full h-64 object-cover" />
      <div className="p-4">
        <span className="text-xs font-semibold text-[#d4a574] uppercase">{category}</span>
        <h3 className="text-lg font-bold mt-2 leading-tight">{title}</h3>
      </div>
    </Card>
  );
}

function StyleArticle({ image, category, title, excerpt }: { image: string; category: string; title: string; excerpt: string }) {
  return (
    <Card className="overflow-hidden">
      <img src={image} alt={title} className="w-full h-52 object-cover" />
      <div className="p-5">
        <span className="text-xs font-semibold text-[#d4a574] uppercase">{category}</span>
        <h3 className="text-xl font-bold mt-2 mb-2 leading-tight">{title}</h3>
        <p className="text-gray-600 text-sm leading-relaxed">{excerpt}</p>
      </div>
    </Card>
  );
}
