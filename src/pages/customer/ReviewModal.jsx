import { Loader2, Star, X } from "lucide-react";
import { useState } from "react";
import { upsertReview } from "../../services/customerService";
import toast from "react-hot-toast";

const ReviewModal = ({ booking, onClose, onSuccess }) => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (rating === 0) return;

    setSubmitting(true);
    try {
      const res = await upsertReview({
        bookingId: booking._id,
        rating,
        comment,
      });
      onSuccess();
      onClose();

      toast.success(res.message);
    } catch (err) {
      console.error("Review error:", err);
      toast.error(err.response?.data?.message || "Failed to submit review.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex items-center justify-center p-6">
      <div className="bg-white rounded-[40px] p-8 max-w-md w-full animate-in zoom-in-95 duration-200 relative">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-gray-400 hover:text-gray-600"
        >
          <X size={24} />
        </button>

        <div className="text-center mb-8">
          <h2 className="text-2xl font-black text-gray-900 mb-2">
            Rate your Session
          </h2>
          <p className="text-gray-500 font-medium">
            How was your experience with {booking.therapistId.firstName}?
          </p>
        </div>

        <div className="flex justify-center gap-2 mb-8">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              onMouseEnter={() => setHover(star)}
              onMouseLeave={() => setHover(0)}
              className="transition-transform active:scale-90"
            >
              <Star
                size={40}
                className={
                  star <= (hover || rating)
                    ? "text-yellow-400 fill-yellow-400"
                    : "text-gray-200"
                }
              />
            </button>
          ))}
        </div>

        <textarea
          placeholder="What did you like or what can be improved?"
          className="w-full bg-gray-50 border-none rounded-2xl p-4 text-sm font-medium mb-4 focus:ring-2 focus:ring-teal-500 min-h-[120px] resize-none"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />

        <div className="bg-orange-100 mb-3 text-orange-600 p-1 rounded-xl text-xs text-center">
          Warning: You can only rate one time per completed booking.
        </div>
        <button
          disabled={rating === 0 || submitting}
          onClick={handleSubmit}
          className="w-full bg-teal-600 text-white py-4 rounded-2xl font-black text-lg shadow-xl shadow-teal-100 hover:bg-teal-700 transition disabled:opacity-50 disabled:bg-gray-300"
        >
          {submitting ? (
            <Loader2 className="animate-spin mx-auto" />
          ) : (
            "Submit Review"
          )}
        </button>
      </div>
    </div>
  );
};

export default ReviewModal;
