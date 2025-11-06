import { useState } from 'react';
import { Star, ThumbsUp, MessageSquare } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Textarea } from './ui/textarea';
import { Avatar } from './ui/avatar';
import { Badge } from './ui/badge';
import { User, Review } from '../App';

type ReviewsPageProps = {
  currentUser: User | null;
};

const mockReviews: (Review & { reviewerName: string; reviewerImage: string; matchedName: string })[] = [
  {
    id: '1',
    userId: 'user1',
    matchedUserId: 'user2',
    rating: 5,
    comment: 'Had an amazing connection! The matching algorithm really works. We share so many common interests and had great conversations.',
    timestamp: new Date(Date.now() - 86400000),
    reviewerName: 'Sarah J.',
    reviewerImage: 'https://images.unsplash.com/photo-1745434159123-4908d0b9df94?w=100&h=100&fit=crop',
    matchedName: 'Michael C.'
  },
  {
    id: '2',
    userId: 'user3',
    matchedUserId: 'user4',
    rating: 4,
    comment: 'Great platform! Found someone with similar hobbies. The chat feature is smooth and user-friendly.',
    timestamp: new Date(Date.now() - 172800000),
    reviewerName: 'Emma W.',
    reviewerImage: 'https://images.unsplash.com/photo-1716827172706-9f4c36b039eb?w=100&h=100&fit=crop',
    matchedName: 'James R.'
  },
  {
    id: '3',
    userId: 'user5',
    matchedUserId: 'user6',
    rating: 5,
    comment: 'SmartMatch changed my life! Met my partner here 6 months ago and we\'re still going strong. Highly recommend!',
    timestamp: new Date(Date.now() - 259200000),
    reviewerName: 'David P.',
    reviewerImage: 'https://images.unsplash.com/photo-1551524779-dc6cc00eb2bb?w=100&h=100&fit=crop',
    matchedName: 'Olivia M.'
  },
  {
    id: '4',
    userId: 'user7',
    matchedUserId: 'user8',
    rating: 4,
    comment: 'Love the interface and the quality of matches. The profile information is detailed which helps make better connections.',
    timestamp: new Date(Date.now() - 345600000),
    reviewerName: 'Rachel K.',
    reviewerImage: 'https://images.unsplash.com/photo-1553969732-9cb8664f822f?w=100&h=100&fit=crop',
    matchedName: 'Alex T.'
  }
];

export default function ReviewsPage({ currentUser }: ReviewsPageProps) {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [comment, setComment] = useState('');
  const [reviews, setReviews] = useState(mockReviews);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0 || !comment.trim()) return;

    const newReview = {
      id: Date.now().toString(),
      userId: currentUser?.id || 'current-user',
      matchedUserId: 'matched-user',
      rating,
      comment,
      timestamp: new Date(),
      reviewerName: currentUser?.name || 'You',
      reviewerImage: currentUser?.image || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      matchedName: 'Recent Match'
    };

    setReviews([newReview, ...reviews]);
    setRating(0);
    setComment('');
  };

  const calculateAverageRating = () => {
    const sum = reviews.reduce((acc, review) => acc + review.rating, 0);
    return (sum / reviews.length).toFixed(1);
  };

  const getRatingDistribution = () => {
    const distribution = [0, 0, 0, 0, 0];
    reviews.forEach(review => {
      distribution[review.rating - 1]++;
    });
    return distribution.reverse();
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    }).format(date);
  };

  const ratingDistribution = getRatingDistribution();
  const maxCount = Math.max(...ratingDistribution);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-pink-600 mb-2">
          Feedback & Reviews
        </h1>
        <p className="text-gray-600">
          Share your experience and read what others have to say
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Reviews Stats & Form */}
        <div className="space-y-6">
          {/* Overall Rating */}
          <Card className="p-6">
            <h3 className="text-gray-900 mb-4">Overall Rating</h3>
            <div className="text-center">
              <div className="text-4xl mb-2">{calculateAverageRating()}</div>
              <div className="flex justify-center gap-1 mb-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-5 h-5 ${
                      star <= Math.round(parseFloat(calculateAverageRating()))
                        ? 'text-yellow-400 fill-yellow-400'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <p className="text-sm text-gray-500">{reviews.length} reviews</p>
            </div>

            <div className="mt-6 space-y-2">
              {[5, 4, 3, 2, 1].map((star, index) => (
                <div key={star} className="flex items-center gap-2">
                  <span className="text-sm text-gray-600 w-3">{star}</span>
                  <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                  <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-yellow-400"
                      style={{
                        width: `${maxCount > 0 ? (ratingDistribution[index] / maxCount) * 100 : 0}%`
                      }}
                    />
                  </div>
                  <span className="text-sm text-gray-500 w-8 text-right">
                    {ratingDistribution[index]}
                  </span>
                </div>
              ))}
            </div>
          </Card>

          {/* Leave Review */}
          <Card className="p-6">
            <h3 className="text-gray-900 mb-4">Leave a Review</h3>
            <form onSubmit={handleSubmitReview} className="space-y-4">
              <div>
                <label className="block text-sm mb-2">Your Rating</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHoveredRating(star)}
                      onMouseLeave={() => setHoveredRating(0)}
                      className="transition-transform hover:scale-110"
                    >
                      <Star
                        className={`w-8 h-8 ${
                          star <= (hoveredRating || rating)
                            ? 'text-yellow-400 fill-yellow-400'
                            : 'text-gray-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm mb-2">Your Experience</label>
                <Textarea
                  placeholder="Share your experience with SmartMatch..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  rows={4}
                  required
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-pink-500 hover:bg-pink-600"
                disabled={rating === 0 || !comment.trim()}
              >
                Submit Review
              </Button>
            </form>
          </Card>
        </div>

        {/* Reviews List */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-gray-900">User Reviews</h3>
            <Badge variant="secondary">{reviews.length} reviews</Badge>
          </div>

          <div className="space-y-4">
            {reviews.map((review) => (
              <Card key={review.id} className="p-6">
                <div className="flex items-start gap-4">
                  <Avatar className="w-12 h-12">
                    <img
                      src={review.reviewerImage}
                      alt={review.reviewerName}
                      className="w-full h-full object-cover"
                    />
                  </Avatar>

                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p>{review.reviewerName}</p>
                        <p className="text-sm text-gray-500">
                          Matched with {review.matchedName}
                        </p>
                      </div>
                      <span className="text-sm text-gray-500">
                        {formatDate(review.timestamp)}
                      </span>
                    </div>

                    <div className="flex gap-1 mb-3">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-4 h-4 ${
                            star <= review.rating
                              ? 'text-yellow-400 fill-yellow-400'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>

                    <p className="text-gray-600 mb-4">{review.comment}</p>

                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <button className="flex items-center gap-1 hover:text-pink-600 transition-colors">
                        <ThumbsUp className="w-4 h-4" />
                        Helpful
                      </button>
                      <button className="flex items-center gap-1 hover:text-pink-600 transition-colors">
                        <MessageSquare className="w-4 h-4" />
                        Reply
                      </button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
