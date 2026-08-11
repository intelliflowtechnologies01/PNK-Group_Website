import { ImageResponse } from 'next/og';

export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#09131C',
          color: '#F4F5F6',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', fontSize: 72, fontWeight: 700, letterSpacing: -2 }}>
          PNK<span style={{ color: '#B38D5C' }}>.</span>
        </div>
        <div style={{ fontSize: 28, fontWeight: 300, marginTop: 16, color: '#B38D5C', textTransform: 'uppercase', letterSpacing: 6 }}>
          Constructions
        </div>
        <div style={{ fontSize: 18, fontWeight: 300, marginTop: 24, opacity: 0.6 }}>
          Construction Company in Hyderabad
        </div>
      </div>
    ),
    { ...size },
  );
}
