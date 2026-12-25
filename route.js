import { google, fields } from '@/lib/google';
export async function POST(req) {
  try {
    const { query, area, pageToken } = await req.json();
    if (!query || !area) return Response.json({ error: 'أدخل النشاط والمنطقة' }, { status: 400 });
    const data = await google('places:searchText', fields('places.') + ',nextPageToken',
      { textQuery: `${query} في ${area}`, languageCode: 'ar', pageSize: 20, ...(pageToken && { pageToken }) });
    return Response.json(data);
  } catch (e) { return Response.json({ error: e.message }, { status: 502 }); }
}
