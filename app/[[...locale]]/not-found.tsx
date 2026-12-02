import { asset } from '@/lib/assets'

export default function NotFound() {
  return <main style={{ maxWidth: 700, margin: '15vh auto', padding: 32 }}>
    <p style={{ color: '#a40720', fontWeight: 700 }}>Namma Virugambakkam</p>
    <h1>இந்தப் பக்கம் கிடைக்கவில்லை.</h1>
    <p>This page could not be found.</p>
    <a href={asset('/')} style={{ display: 'inline-block', marginTop: 24, color: '#a40720' }}>முகப்பிற்குச் செல்லுங்கள் · Back to home</a>
  </main>
}
