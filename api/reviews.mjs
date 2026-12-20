/** On-demand Google Places (New) reviews. Requires a Google Maps Platform key + Place ID. */
const json = (body, status = 200) => Response.json(body, {
  status, headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' }
});
const isHttp = value => typeof value === 'string' && /^https:\/\/[^\s]+$/i.test(value);

export default {
  async fetch(request) {
    if (request.method !== 'GET') return json({ error: 'Method not allowed' }, 405);
    const key = process.env.GOOGLE_PLACES_API_KEY;
    const placeId = process.env.GOOGLE_PLACE_ID;
    if (!key || !placeId) return json({ available: false, reason: 'not_configured' });
    if (!/^[A-Za-z0-9_-]{8,256}$/.test(placeId)) return json({ available: false, reason: 'invalid_place_id' }, 503);
    try {
      const url = 'https://places.googleapis.com/v1/places/' + encodeURIComponent(placeId) + '?languageCode=en';
      const result = await fetch(url, {
        headers: {
          'X-Goog-Api-Key': key,
          'X-Goog-FieldMask': 'displayName,googleMapsUri,rating,userRatingCount,reviews'
        },
        signal: AbortSignal.timeout(7500)
      });
      if (!result.ok) {
        console.error('Google Places reviews request failed', { status: result.status });
        return json({ available: false, reason: 'provider_error' }, 503);
      }
      const place = await result.json();
      const reviews = Array.isArray(place.reviews) ? place.reviews.slice(0,5).map(r => ({
        text: String(r.originalText?.text || r.text?.text || ''),
        rating: Number.isFinite(r.rating) ? Math.max(0,Math.min(5,r.rating)) : null,
        published: String(r.relativePublishTimeDescription || ''),
        author: String(r.authorAttribution?.displayName || 'Google reviewer'),
        authorUrl: isHttp(r.authorAttribution?.uri) ? r.authorAttribution.uri : null,
        authorPhoto: isHttp(r.authorAttribution?.photoUri) ? r.authorAttribution.photoUri : null,
        reviewUrl: isHttp(r.googleMapsUri) ? r.googleMapsUri : (isHttp(place.googleMapsUri) ? place.googleMapsUri : null)
      })).filter(r => r.text) : [];
      return json({
        available: true,
        name: String(place.displayName?.text || ''),
        reviews,
        rating: Number.isFinite(place.rating) ? place.rating : null,
        count: Number.isInteger(place.userRatingCount) ? place.userRatingCount : null,
        mapsUrl: isHttp(place.googleMapsUri) ? place.googleMapsUri : null
      });
    } catch (error) {
      console.error('Google Places review retrieval unavailable', error?.name || 'unknown');
      return json({ available: false, reason: 'provider_error' }, 503);
    }
  }
};
