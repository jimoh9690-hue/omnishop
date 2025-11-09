
import React, { useState } from 'react';
import useStore from '../store/useStore';
import { PencilAltIcon } from './icons';

const ReviewsView: React.FC = () => {
  const { reviews, addReview } = useStore();
  const [newReview, setNewReview] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newReview.trim()) {
      addReview(newReview.trim());
      setNewReview('');
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-xl mb-8">
        <h2 className="text-3xl font-bold mb-4 flex items-center gap-2">
          <PencilAltIcon className="h-8 w-8 text-indigo-500" />
          <span>Leave a Review</span>
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">Share your thoughts about your experience with OmniShop!</p>
        <form onSubmit={handleSubmit}>
          <textarea
            value={newReview}
            onChange={(e) => setNewReview(e.target.value)}
            rows={4}
            className="w-full p-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-indigo-500 focus:outline-none transition"
            placeholder="Write your review here..."
          />
          <button 
            type="submit"
            className="mt-4 w-full sm:w-auto bg-indigo-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-indigo-700 transition-all duration-300 shadow-lg disabled:bg-indigo-400"
            disabled={!newReview.trim()}
          >
            Submit Review
          </button>
        </form>
      </div>

      <div className="space-y-6">
        <h3 className="text-2xl font-bold">What Others Are Saying</h3>
        {reviews.length > 0 ? reviews.map(review => (
          <div key={review.id} className="bg-white dark:bg-gray-800 p-5 rounded-lg shadow-md border-l-4 border-indigo-500">
            <p className="text-gray-700 dark:text-gray-300 italic">"{review.text}"</p>
            <div className="text-right text-sm text-gray-500 dark:text-gray-400 mt-3 font-semibold">
              - {review.userName} on {new Date(review.date).toLocaleDateString()}
            </div>
          </div>
        )) : (
            <div className="text-center bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md">
                <p className="text-gray-600 dark:text-gray-400">No reviews yet. Be the first to share your feedback!</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default ReviewsView;
