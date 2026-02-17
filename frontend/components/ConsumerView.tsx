import React, { useState } from 'react';
import { Restaurant, Review } from '../types';
import { Star, AlertCircle, CheckCircle, ChevronRight, ArrowLeft, MapPin, ShieldCheck, UserCheck, Award, Medal, Trophy, MessageSquare, Send, BadgeCheck, ShoppingBag, ExternalLink } from 'lucide-react';

interface ConsumerViewProps {
  restaurants: Restaurant[];
  onAddReview: (restaurantId: string, review: Review) => void;
}

export const ConsumerView: React.FC<ConsumerViewProps> = ({ restaurants, onAddReview }) => {
  const [selectedRestaurantId, setSelectedRestaurantId] = useState<string | null>(null);
  
  // Form State
  const [newReviewText, setNewReviewText] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);

  const selectedRestaurant = restaurants.find(r => r.id === selectedRestaurantId);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRestaurantId || !newReviewText.trim()) return;

    setIsSubmittingReview(true);
    
    // Simulate network delay
    setTimeout(() => {
      const newReview: Review = {
        id: Date.now().toString(),
        author: 'Guest User', // In a real app, this would be the logged-in user
        rating: newReviewRating,
        date: new Date().toISOString().split('T')[0],
        text: newReviewText,
        verified: true // Simulating a verified purchase for the demo
      };

      onAddReview(selectedRestaurantId, newReview);
      setNewReviewText('');
      setNewReviewRating(5);
      setIsSubmittingReview(false);
    }, 600);
  };

  // --- DETAIL VIEW ---
  if (selectedRestaurant) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-6 animate-in fade-in slide-in-from-bottom-4">
        <button 
          onClick={() => setSelectedRestaurantId(null)}
          className="flex items-center gap-2 text-slate-500 hover:text-slate-900 mb-6 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Restaurants
        </button>

        {/* Hero Section */}
        <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden mb-8 shadow-lg">
          <img 
            src={selectedRestaurant.image} 
            alt={selectedRestaurant.name} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-6 md:p-8 text-white">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">{selectedRestaurant.name}</h1>
            <div className="flex items-center gap-4 text-sm md:text-base text-slate-200">
              <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {selectedRestaurant.address}</span>
              <span>•</span>
              <span>{selectedRestaurant.type}</span>
              <span>•</span>
              <span className="flex items-center gap-1 text-orange-400 font-bold"><Star className="h-4 w-4 fill-orange-400" /> {selectedRestaurant.rating}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Menu & Info & Reviews */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Description */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <h2 className="text-xl font-bold text-slate-900 mb-2">About</h2>
              <p className="text-slate-600 leading-relaxed">{selectedRestaurant.description}</p>
            </div>

            {/* Menu */}
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Popular Items</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {selectedRestaurant.menu.map(item => (
                  <div key={item.id} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex gap-4 hover:border-emerald-200 transition-colors">
                    <img src={item.image} alt={item.name} className="w-24 h-24 rounded-lg object-cover bg-slate-100" />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-bold text-slate-900">{item.name}</h3>
                        <p className="text-xs text-slate-500 line-clamp-2 mt-1">{item.description}</p>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <span className="font-medium text-slate-900">${item.price}</span>
                        <span className="text-xs text-slate-400">{item.calories} cal</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews Section */}
            <div id="reviews">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-slate-900">Customer Reviews</h2>
                <div className="flex items-center gap-2">
                  <span className="text-3xl font-bold text-slate-900">{selectedRestaurant.rating}</span>
                  <div className="flex flex-col">
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star 
                          key={star} 
                          className={`h-4 w-4 ${star <= Math.round(selectedRestaurant.rating) ? 'fill-orange-400 text-orange-400' : 'text-slate-300'}`} 
                        />
                      ))}
                    </div>
                    <span className="text-xs text-slate-500">{selectedRestaurant.reviews.length} reviews</span>
                  </div>
                </div>
              </div>

              {/* Add Review Form */}
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 mb-8">
                <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <MessageSquare className="h-4 w-4" /> Write a Review
                </h3>
                <form onSubmit={handleSubmitReview}>
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-slate-700 mb-1">Rating</label>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setNewReviewRating(star)}
                          className="focus:outline-none transition-transform hover:scale-110"
                        >
                          <Star 
                            className={`h-6 w-6 ${star <= newReviewRating ? 'fill-orange-400 text-orange-400' : 'text-slate-300'}`} 
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-slate-700 mb-1">Your Review</label>
                    <textarea
                      value={newReviewText}
                      onChange={(e) => setNewReviewText(e.target.value)}
                      placeholder="Share your experience..."
                      className="w-full p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none text-sm"
                      rows={3}
                      required
                    />
                  </div>
                  <button 
                    type="submit" 
                    disabled={isSubmittingReview}
                    className="px-4 py-2 bg-emerald-600 text-white text-sm font-medium rounded-lg hover:bg-emerald-700 transition-colors flex items-center gap-2 disabled:opacity-50"
                  >
                    {isSubmittingReview ? 'Submitting...' : <><Send className="h-4 w-4" /> Post Review</>}
                  </button>
                </form>
              </div>

              {/* Review List */}
              <div className="space-y-4">
                {selectedRestaurant.reviews.map((review) => (
                  <div key={review.id} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <div className="font-bold text-slate-900">{review.author}</div>
                          {review.verified && (
                            <span className="flex items-center gap-1 text-[10px] font-bold bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-full border border-emerald-100">
                              <BadgeCheck className="h-3 w-3" /> Verified Order
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-slate-500">{review.date}</div>
                      </div>
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star 
                            key={star} 
                            className={`h-3 w-3 ${star <= review.rating ? 'fill-orange-400 text-orange-400' : 'text-slate-200'}`} 
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-slate-600 text-sm">{review.text}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Order, Safety, Manager, Awards */}
          <div className="space-y-6">
            
            {/* Order Online Card */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-emerald-600" /> Order Online
              </h3>
              <div className="space-y-3">
                {selectedRestaurant.deliveryOptions.map((option) => (
                  <a
                    key={option.name}
                    href={option.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 rounded-lg border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50 transition-all group"
                  >
                    <span className="font-medium text-slate-700 group-hover:text-emerald-700">{option.name}</span>
                    <ExternalLink className="h-4 w-4 text-slate-400 group-hover:text-emerald-600" />
                  </a>
                ))}
              </div>
            </div>

            {/* Safety Score Card */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <ShieldCheck className="h-5 w-5 text-emerald-600" />
                <h3 className="font-bold text-slate-900">Food Safety Status</h3>
              </div>
              
              <div className="flex items-center justify-between mb-6">
                <div className="text-center">
                  <div className={`text-4xl font-black ${
                    selectedRestaurant.safetyGrade === 'A' ? 'text-emerald-600' : 
                    selectedRestaurant.safetyGrade === 'B' ? 'text-yellow-600' : 'text-red-600'
                  }`}>
                    {selectedRestaurant.safetyGrade}
                  </div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mt-1">Grade</div>
                </div>
                <div className="h-12 w-px bg-slate-100"></div>
                <div className="text-center">
                  <div className="text-4xl font-black text-slate-900">{selectedRestaurant.safetyScore}%</div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mt-1">Score</div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <CheckCircle className="h-4 w-4 text-emerald-500" />
                  <span>Passed last 3 random audits</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <CheckCircle className="h-4 w-4 text-emerald-500" />
                  <span>Daily temperature logs verified</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <CheckCircle className="h-4 w-4 text-emerald-500" />
                  <span>Staff hygiene certified</span>
                </div>
              </div>
            </div>

            {/* Awards & Certifications Card */}
            {selectedRestaurant.awards.length > 0 && (
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                  <Trophy className="h-5 w-5 text-amber-500" />
                  <h3 className="font-bold text-slate-900">Awards & Certifications</h3>
                </div>
                <div className="space-y-4">
                  {selectedRestaurant.awards.map(award => (
                    <div key={award.id} className="flex items-start gap-3">
                      <div className={`p-2 rounded-lg ${
                        award.type === 'safety' ? 'bg-emerald-50 text-emerald-600' :
                        award.type === 'quality' ? 'bg-purple-50 text-purple-600' :
                        'bg-blue-50 text-blue-600'
                      }`}>
                        {award.type === 'safety' ? <ShieldCheck className="h-5 w-5" /> :
                         award.type === 'quality' ? <Medal className="h-5 w-5" /> :
                         <Award className="h-5 w-5" />}
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 text-sm">{award.title}</div>
                        <div className="text-xs text-slate-500">{award.organization} • {award.year}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Manager Profile Card */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <UserCheck className="h-5 w-5 text-blue-600" />
                <h3 className="font-bold text-slate-900">Store Manager</h3>
              </div>
              
              <div className="flex items-center gap-4 mb-4">
                <img 
                  src={selectedRestaurant.managerImage} 
                  alt={selectedRestaurant.managerName} 
                  className="w-16 h-16 rounded-full border-2 border-slate-100 object-cover"
                />
                <div>
                  <div className="font-bold text-lg text-slate-900">{selectedRestaurant.managerName}</div>
                  <div className="text-xs text-emerald-600 font-medium bg-emerald-50 px-2 py-1 rounded-full inline-block mt-1">
                    Safety Certified Officer
                  </div>
                </div>
              </div>
              
              <p className="text-sm text-slate-500 italic">
                "I personally review our safety logs every morning to ensure your food is prepared to the highest standards."
              </p>
              
              <button className="w-full mt-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
                Contact Manager
              </button>
            </div>

          </div>
        </div>
      </div>
    );
  }

  // --- LIST VIEW ---
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Food Near You</h1>
        <p className="text-slate-500 mt-2">Order from restaurants with verified safety records.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {restaurants.map((rest) => (
          <div 
            key={rest.id} 
            onClick={() => setSelectedRestaurantId(rest.id)}
            className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-all hover:-translate-y-1 group cursor-pointer"
          >
            <div className="relative h-48 overflow-hidden">
              <img 
                src={rest.image} 
                alt={rest.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg shadow-sm flex items-center gap-1">
                <span className="text-xs font-bold text-slate-600">Delivery</span>
                <span className="text-xs text-slate-400">•</span>
                <span className="text-xs font-bold text-slate-600">30 min</span>
              </div>
            </div>

            <div className="p-5">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">{rest.name}</h3>
                  <p className="text-sm text-slate-500">{rest.type} • {rest.address}</p>
                </div>
                <div className={`flex flex-col items-center justify-center w-12 h-12 rounded-lg ${
                  rest.safetyGrade === 'A' ? 'bg-emerald-100 text-emerald-700' :
                  rest.safetyGrade === 'B' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  <span className="text-xs font-bold uppercase">Grade</span>
                  <span className="text-lg font-black leading-none">{rest.safetyGrade}</span>
                </div>
              </div>

              <div className="flex items-center gap-4 mt-4 pt-4 border-t border-slate-100">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-orange-400 text-orange-400" />
                  <span className="font-bold text-slate-700">{rest.rating}</span>
                  <span className="text-xs text-slate-400">({rest.reviews.length})</span>
                </div>
                <div className="h-4 w-px bg-slate-200"></div>
                <div className="flex items-center gap-1">
                  {rest.safetyScore >= 90 ? (
                    <CheckCircle className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <AlertCircle className="h-4 w-4 text-yellow-500" />
                  )}
                  <span className={`text-sm font-medium ${
                    rest.safetyScore >= 90 ? 'text-emerald-600' : 'text-yellow-600'
                  }`}>
                    {rest.safetyScore}% Safety Score
                  </span>
                </div>
              </div>
              
              <button className="w-full mt-4 py-2 bg-slate-50 text-slate-600 text-sm font-medium rounded-lg hover:bg-slate-100 transition-colors flex items-center justify-center gap-1">
                View Menu & Safety Details <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};