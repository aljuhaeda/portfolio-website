// The sky over Bogor right now. Asked here, not in the browser, so visitors' addresses never reach the weather service.
const URL = "https://api.open-meteo.com/v1/forecast?latitude=-6.595&longitude=106.816&current=temperature_2m,weather_code,is_day&timezone=Asia%2FJakarta";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const r = await fetch(URL, { signal: AbortSignal.timeout(5000), next: { revalidate: 900 } });
    if (!r.ok) throw new Error(`weather ${r.status}`);
    return Response.json((await r.json()).current, { headers: { "cache-control": "public, s-maxage=900" } });
  } catch {
    return new Response(null, { status: 502 }); // the site simply leaves the weather out
  }
}
