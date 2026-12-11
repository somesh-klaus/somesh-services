/*
 * Add an entry inside the brackets for each approved customer review.
 * Format: { name: "Customer name", event: "Event type", quote: "Customer's words",
 *           rating: 5, photo: "images/your-event-photo.webp", photoAlt: "Describe the photo" }
 * Only name and quote are required. Separate entries with commas.
 */
const customerReviews = [
];

const reviewGrid = document.querySelector('#review-grid');
if (reviewGrid) {
  for (const review of customerReviews) {
    if (typeof review?.name !== 'string' || !review.name.trim() ||
        typeof review.quote !== 'string' || !review.quote.trim()) continue;
    const card = document.createElement('figure');
    card.className = 'review-card';

    if (review.photo) {
      const photo = document.createElement('img');
      photo.src = review.photo;
      photo.alt = review.photoAlt || '';
      photo.loading = 'lazy';
      card.append(photo);
    }

    const body = document.createElement('div');
    body.className = 'review-body';
    if (Number.isInteger(review.rating) && review.rating >= 1 && review.rating <= 5) {
      const rating = document.createElement('span');
      rating.className = 'review-rating';
      rating.setAttribute('role', 'img');
      rating.setAttribute('aria-label', `${review.rating} out of 5 stars`);
      rating.textContent = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
      body.append(rating);
    }

    const quote = document.createElement('blockquote');
    quote.textContent = review.quote;
    body.append(quote);
    const attribution = document.createElement('figcaption');
    attribution.textContent = review.event ? `${review.name} · ${review.event}` : review.name;
    card.append(body, attribution);
    reviewGrid.append(card);
  }
  document.querySelector('#reviews-empty').hidden = reviewGrid.childElementCount > 0;
}
