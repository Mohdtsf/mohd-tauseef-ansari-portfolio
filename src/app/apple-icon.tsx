import { ImageResponse } from 'next/og';

// Image metadata
export const size = {
  width: 180,
  height: 180,
};
export const contentType = 'image/png';

// Image generation
export default function Icon() {
  return new ImageResponse(
    (
      // ImageResponse JSX element
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#05050A',
          padding: '12px',
        }}
      >
        <div
          style={{
            fontSize: 80,
            color: '#00F5FF',
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '6px solid #00F5FF',
            borderRadius: '24px',
            fontWeight: 'bold',
            fontFamily: 'monospace',
          }}
        >
          &gt;_
        </div>
      </div>
    ),
    // ImageResponse options
    {
      ...size,
    }
  );
}
