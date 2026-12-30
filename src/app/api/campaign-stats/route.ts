import { NextResponse } from 'next/server';

function extractTextByClass(html: string, classFragments: string[], fallback: string): string {
  for (const fragment of classFragments) {
    const escaped = fragment.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`<([a-zA-Z0-9]+)[^>]*class=["'][^"']*${escaped}[^"']*["'][^>]*>([\\s\\S]*?)<\\/\\1>`, 'i');
    const match = html.match(regex);
    if (match?.[2]) {
      const text = match[2].replace(/<[^>]+>/g, '').trim();
      if (text) return text;
    }
  }
  return fallback;
}

export async function GET() {
  try {
    const CAMPAIGN_URL = 'https://gogetfunding.com/safipay-%d8%a7%d9%88%d9%84%db%8c%d9%86-%d8%a8%d8%a7%d9%86%da%a9-%d8%af%db%8c%d8%ac%db%8c%d8%aa%d8%a7%d9%84-%d8%a8%d8%b1%d8%a7%db%8c-%d9%85%db%8c%d9%84%db%8c%d9%88%d9%86%d9%87%d8%a7-%d8%a7/';

    const res = await fetch(CAMPAIGN_URL, {
      cache: 'no-store',
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; SafiPayBot/1.0)'
      }
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch: ${res.status}`);
    }

    const html = await res.text();

    const raisedText = extractTextByClass(html, ['raised-amount', 'amount-raised', 'raised'], '0');
    const goalText = extractTextByClass(html, ['goal-amount', 'target-amount', 'goal'], '80000');
    const donorsText = extractTextByClass(html, ['donors-count', 'supporters-count', 'donor'], '0');

    const raised = parseFloat(raisedText.replace(/[$,]/g, '')) || 0;
    const goal = parseFloat(goalText.replace(/[$,]/g, '')) || 80000;
    const donors = parseInt(donorsText.replace(/[^0-9]/g, '')) || 0;
    const percentage = goal > 0 ? Math.round((raised / goal) * 100) : 0;

    return NextResponse.json({
      raised,
      goal,
      donors,
      percentage,
      last_updated: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error fetching GoGetFunding data:', error);

    return NextResponse.json({
      raised: 0,
      goal: 80000,
      donors: 0,
      percentage: 0,
      last_updated: new Date().toISOString(),
      error: 'Could not fetch live data'
    }, { status: 200 });
  }
}