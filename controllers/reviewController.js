import Tour from "../models/Tour.js";
import User from "../models/User.js";
import Review from "../models/Review.js";

// Create a new review
export const createReview = async (req, res) => {
  const { tourId } = req.params;
  const userId = req.user?._id; // Ensure userId exists

  // Check if user is authenticated
  if (!userId) {
    return res.status(401).json({ success: false, message: "User not authenticated" });
  }

  // Validate request body
  const { rating, comment } = req.body;
  if (!rating || !comment) {
    return res.status(400).json({ success: false, message: "Rating and comment are required" });
  }

  const newReview = new Review({ ...req.body, tourId, userId });

  try {
    // Save the review
    const savedReview = await newReview.save();

    // Update the reviews array of the related tour
    await Tour.findByIdAndUpdate(tourId, {
      $push: { reviews: savedReview._id },
    });

    res.status(200).json({ success: true, message: "Review submitted", data: savedReview });
  } catch (error) {
    // Log error details for debugging
    console.error("Review submission error:", error.message);
    res.status(500).json({ success: false, message: "Failed to submit review", error: error.message });
  }
};

// Fetch all reviews
export const fetchReviews = async (req, res) => {
  try {
    const reviews = await Review.find()
      .populate("tourId", "title") // Populate with tour title
      .populate("userId", "name email"); // Populate with user name and email

    res.status(200).json({ success: true, data: reviews });
  } catch (error) {
    // Log error details for debugging
    console.error("Fetching reviews error:", error.message);
    res.status(500).json({ success: false, message: "Failed to fetch reviews", error: error.message });
  }
};
