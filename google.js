const F = ['id','displayName','formattedAddress','nationalPhoneNumber','internationalPhoneNumber','websiteUri','rating','userRatingCount','googleMapsUri'];
export async function google(path, fields, body) {
  const res = await fetch(`https://places.googleapis.com/v1/${path}`, {
    method: body ? 'POST' : 'GET',
    headers: { 'Content-Type': 'application/json', 'X-Goog-Api-Key': process.env.GOOGLE_MAPS_API_KEY, 'X-Goog-FieldMask': fields },
    body: body && JSON.stringify(body), cache: 'no-store',
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error?.message || 'Google request failed');
  return data;
}
export const fields = (prefix = '') => F.map(f => prefix + f).join(',');
