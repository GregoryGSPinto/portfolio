import { ImageResponse } from '@vercel/og';
import { NextRequest } from 'next/server';

export const runtime = 'edge';

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const title = searchParams.get('title') || 'Gregory Guimarães';
  const subtitle =
    searchParams.get('subtitle') || 'Senior AI Solution Architect';

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'flex-start',
          backgroundColor: '#07080A',
          padding: '80px',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: '40px',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '72px',
              height: '72px',
              borderRadius: '16px',
              background: 'linear-gradient(180deg, #FFD58A, #F2B04C 55%, #C98426)',
              fontSize: '32px',
              fontWeight: 700,
              color: '#07080A',
            }}
          >
            GG
          </div>
        </div>
        <div
          style={{
            fontSize: '56px',
            fontWeight: 700,
            color: '#F2F2F0',
            lineHeight: 1.2,
            marginBottom: '16px',
            maxWidth: '900px',
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontSize: '28px',
            fontWeight: 400,
            color: '#B4B8BF',
            lineHeight: 1.4,
            maxWidth: '800px',
            marginBottom: '48px',
          }}
        >
          {subtitle}
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <div
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: '#F2B04C',
            }}
          />
          <div
            style={{
              fontSize: '20px',
              color: '#F2B04C',
              fontWeight: 500,
            }}
          >
            portfolio-gregory-tau.vercel.app
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    },
  );
}
