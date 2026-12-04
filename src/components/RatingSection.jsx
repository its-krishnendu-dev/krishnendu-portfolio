import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Star, Send, ChevronLeft, ChevronRight } from "lucide-react";

import Reveal from "../components/Reveal";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api/v1/ratings";

function RatingSection() {
  const [selectedRating, setSelectedRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");
  const [visitorName, setVisitorName] = useState("");

  const [ratings, setRatings] = useState([]);
  const [averageRating, setAverageRating] = useState(0);
  const [totalRatings, setTotalRatings] = useState(0);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Number of reviews to display at a time
  const [visibleCount, setVisibleCount] = useState(
    window.matchMedia("(min-width: 640px)").matches ? 2 : 1,
  );

  // Current starting position of the carousel
  const [currentIndex, setCurrentIndex] = useState(0);

  // Update visible reviews when screen size changes
  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 640px)");

    const handleScreenChange = (event) => {
      setVisibleCount(event.matches ? 2 : 1);
      setCurrentIndex(0);
    };

    mediaQuery.addEventListener("change", handleScreenChange);

    return () => {
      mediaQuery.removeEventListener("change", handleScreenChange);
    };
  }, []);

  // Fetch ratings from the backend
  const fetchRatings = async () => {
    try {
      const response = await fetch(API_URL);
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error("Unable to load ratings.");
      }

      setRatings(result.data.reviews);
      setAverageRating(result.data.averageRating);
      setTotalRatings(result.data.totalRatings);
    } catch (error) {
      setError(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  // Load ratings when the component appears
  useEffect(() => {
    fetchRatings();
  }, []);

  // Submit a new rating
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (selectedRating < 1 || selectedRating > 5) {
      setError("Please select a star rating.");
      return;
    }

    setSubmitting(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: visitorName.trim(),
          rating: selectedRating,
          comment: comment.trim(),
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to submit your rating.");
      }

      setSuccess("Thank you for sharing your feedback!");
      setSelectedRating(0);
      setHoverRating(0);
      setComment("");
      setVisitorName("");

      // Show the newest reviews after submission
      setCurrentIndex(0);

      // Refresh ratings after successful submission
      await fetchRatings();
    } catch (error) {
      setError(error.message || "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  // Navigate to previous reviews (one review at a time)
  const previousReviews = () => {
    setCurrentIndex((current) => Math.max(0, current - 1));
  };

  // Navigate to next reviews (one review at a time)
  const nextReviews = () => {
    setCurrentIndex((current) =>
      Math.min(ratings.length - visibleCount, current + 1),
    );
  };

  // Format review date
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // Reviews currently visible in the carousel
  const visibleReviews = ratings.slice(
    currentIndex,
    currentIndex + visibleCount,
  );

  // Check carousel navigation availability
  const hasPrevious = currentIndex > 0;
  const hasNext = currentIndex < ratings.length - visibleCount;

  return (
    <section
      id="ratings"
      className="container scroll-mt-20 py-16 sm:py-20 md:py-28"
    >
      {/* Section heading */}
      <Reveal direction="left">
        <div className="mb-8 sm:mb-10 md:mb-12">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-indigo-500 sm:text-sm">
            Community Feedback
          </p>

          <h2 className="text-3xl font-semibold leading-tight tracking-tight text-(--foreground) sm:text-4xl md:text-5xl">
            Your feedback <span className="text-indigo-500">matters.</span>
          </h2>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-(--muted) sm:text-base">
            Thank you for taking the time to explore my portfolio. I'd love to
            know what you think about my work, projects, and overall experience.
            Your honest feedback helps me learn, grow, and improve.
          </p>

          <p className="mt-3 text-sm font-medium text-indigo-500">
            — Krishnendu Guria
          </p>
        </div>
      </Reveal>

      {/* Rating summary and form */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Average rating */}
        <Reveal direction="up">
          <div
            className="flex h-full flex-col justify-center rounded-2xl border border-(--border) p-6 sm:p-8"
            style={{ backgroundColor: "var(--surface)" }}
          >
            <p className="text-sm font-medium text-(--muted)">
              Overall Portfolio Rating
            </p>

            <div className="mt-5 flex items-center gap-4">
              <span className="text-5xl font-semibold tracking-tight text-(--foreground)">
                {averageRating.toFixed(1)}
              </span>

              <div>
                <div className="flex gap-1 text-amber-400">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={18}
                      fill={
                        star <= Math.round(averageRating)
                          ? "currentColor"
                          : "none"
                      }
                    />
                  ))}
                </div>

                <p className="mt-2 text-xs text-(--muted)">
                  {totalRatings} {totalRatings === 1 ? "rating" : "ratings"}{" "}
                  received
                </p>
              </div>
            </div>

            <p className="mt-6 text-sm leading-7 text-(--muted)">
              Every rating and suggestion helps me understand how visitors
              experience my work.
            </p>
          </div>
        </Reveal>

        {/* Rating form */}
        <Reveal direction="up" delay={0.1}>
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-(--border) p-6 sm:p-8"
            style={{ backgroundColor: "var(--surface)" }}
          >
            <h3 className="text-xl font-semibold text-(--foreground)">
              Rate my portfolio
            </h3>

            <p className="mt-2 text-sm text-(--muted)">
              How would you rate your experience?
            </p>

            {/* Star selection */}
            <div
              className="mt-5 flex items-center gap-2"
              onMouseLeave={() => setHoverRating(0)}
            >
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setSelectedRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  aria-label={`Rate ${star} out of 5 stars`}
                  aria-pressed={selectedRating === star}
                  className="rounded-md p-1 text-amber-400 transition-transform duration-200 hover:scale-110 focus-visible:outline-2 focus-visible:outline-indigo-500"
                >
                  <Star
                    size={30}
                    fill={
                      star <= (hoverRating || selectedRating)
                        ? "currentColor"
                        : "none"
                    }
                  />
                </button>
              ))}
            </div>

            {/* Visitor name */}
            <label
              htmlFor="visitor-name"
              className="mt-6 block text-sm font-medium text-(--foreground)"
            >
              Your name
              <span className="ml-2 font-normal text-(--muted)">
                (Optional)
              </span>
            </label>

            <input
              id="visitor-name"
              type="text"
              value={visitorName}
              onChange={(event) => setVisitorName(event.target.value)}
              placeholder="Enter your name"
              maxLength={40}
              className="mt-3 w-full rounded-xl border border-(--border) bg-transparent p-4 text-sm text-(--foreground) outline-none transition-colors placeholder:text-(--muted) focus:border-indigo-500"
            />

            {/* Visitor comment */}
            <textarea
              id="rating-comment"
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              placeholder="Share your thoughts about my portfolio..."
              maxLength={500}
              rows={4}
              className="mt-3 w-full resize-none rounded-xl border border-(--border) bg-transparent p-4 text-sm leading-6 text-(--foreground) outline-none transition-colors placeholder:text-(--muted) focus:border-indigo-500"
            />

            <div className="mt-2 text-right text-xs text-(--muted)">
              {comment.length}/500
            </div>

            {/* Error message */}
            {error && (
              <p role="alert" className="mt-3 text-sm text-red-500">
                {error}
              </p>
            )}

            {/* Success message */}
            {success && (
              <p role="status" className="mt-3 text-sm text-emerald-500">
                {success}
              </p>
            )}

            {/* Submit button */}
            <button
              type="submit"
              disabled={submitting || selectedRating === 0}
              className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-indigo-500 px-5 py-3 text-sm font-medium text-white transition-all duration-300 hover:bg-indigo-600 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {submitting ? "Submitting..." : "Submit Feedback"}
              {!submitting && <Send size={16} />}
            </button>
          </form>
        </Reveal>
      </div>

      {/* Public reviews carousel */}
      <div className="mt-12 sm:mt-16">
        <Reveal direction="left">
          <div className="mb-6 flex items-center justify-between gap-4">
            <h3 className="text-xl font-semibold text-(--foreground) sm:text-2xl">
              Visitor Reviews
            </h3>

            <span className="text-xs text-(--muted) sm:text-sm">
              {totalRatings} total
            </span>
          </div>
        </Reveal>

        {loading ? (
          <p className="py-8 text-center text-sm text-(--muted)">
            Loading reviews...
          </p>
        ) : ratings.length === 0 ? (
          <div
            className="rounded-2xl border border-(--border) p-8 text-center"
            style={{ backgroundColor: "var(--surface)" }}
          >
            <p className="text-sm text-(--muted)">
              No reviews yet. Be the first to share your feedback!
            </p>
          </div>
        ) : (
          <>
            {/* Review cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {visibleReviews.map((review) => (
                <motion.article
                  key={review._id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  whileHover={{ y: -3 }}
                  className="flex min-h-48 flex-col rounded-2xl border border-(--border) p-5 transition-colors duration-300 hover:border-indigo-500/50 sm:p-6"
                  style={{ backgroundColor: "var(--surface)" }}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex gap-1 text-amber-400">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          size={15}
                          fill={star <= review.rating ? "currentColor" : "none"}
                        />
                      ))}
                    </div>

                    <span className="text-xs text-(--muted)">
                      {formatDate(review.createdAt)}
                    </span>
                  </div>

                  <p className="mt-4 flex-1 wrap-break-word text-sm leading-7 text-(--muted)">
                    {review.comment || "Shared a rating without a comment."}
                  </p>

                  <p className="mt-4 text-xs font-medium text-indigo-500">
                    {review.name || "Anonymous Visitor"}
                  </p>
                </motion.article>
              ))}
            </div>

            {/* Carousel navigation */}
            <div className="mt-6 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={previousReviews}
                disabled={!hasPrevious}
                aria-label="Previous reviews"
                className="group inline-flex min-h-10 items-center gap-2 rounded-full border border-indigo-500/30 px-4 py-2 text-sm text-indigo-500 transition-all duration-300 hover:border-indigo-500/60 hover:bg-indigo-500/10 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
              >
                <ChevronLeft
                  size={18}
                  className="transition-transform duration-300 group-hover:-translate-x-0.5"
                />
                <span className="hidden sm:inline">Previous</span>
              </button>

              <p className="text-xs tabular-nums text-(--muted) sm:text-sm">
                {currentIndex + 1}–
                {Math.min(currentIndex + visibleCount, ratings.length)} of{" "}
                {ratings.length}
              </p>

              <button
                type="button"
                onClick={nextReviews}
                disabled={!hasNext}
                aria-label="Next reviews"
                className="group inline-flex min-h-10 items-center gap-2 rounded-full border border-indigo-500/30 px-4 py-2 text-sm text-indigo-500 transition-all duration-300 hover:border-indigo-500/60 hover:bg-indigo-500/10 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
              >
                <span className="hidden sm:inline">Next</span>
                <ChevronRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

export default RatingSection;
