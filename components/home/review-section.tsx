"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

// Type for review
interface Review {
  author_name: string;
  profile_photo_url: string;
  rating: number;
  text: string;
  relative_time_description: string;
}

export default function ReviewsSection() {
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    async function fetchReviews() {
      try {
        const res = await fetch("/api/reviews");
        const data = await res.json();
        setReviews(data.reviews || []);
      } catch (error) {
        console.error("Error fetching reviews:", error);
      }
    }
    fetchReviews();
  }, []);

  return (
    <section className="w-full bg-white py-12 px-6 md:px-16 text-center">
      <h2 className="text-2xl font-bold mb-2">
        Hear From Our <span className="text-[#167DB8]">Customers</span>
      </h2>
      <p className="text-gray-600 mb-6">
        Discover how customers across Qatar trust us for reliable IT products,
        quick support, and transparent service.
      </p>

      {/* Carousel */}
      <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide">
        {reviews.map((review, idx) => (
          <motion.div
            key={idx}
            className="min-w-[300px] max-w-[350px] snap-center border rounded-lg p-5 shadow bg-gray-50"
            whileHover={{ scale: 1.03 }}
          >
            <div className="flex items-center gap-3 mb-3">
              
              <img
                src={review.profile_photo_url}
                alt={review.author_name}
                className="w-10 h-10 rounded-full"
              />
              <div className="text-left">
                <h4 className="font-semibold">{review.author_name}</h4>
                <p className="text-sm text-gray-500">
                  {review.relative_time_description}
                </p>
              </div>
            </div>
            <p className="text-yellow-500 mb-2">
              {"★".repeat(review.rating)} {"☆".repeat(5 - review.rating)}
            </p>
            <p className="text-gray-700 text-sm">{review.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
