export default function CallButton() {
  return (
    <a
      href="tel:+919805635580"
      aria-label="Call SMG Tour & Travels"
      className="call-float fixed bottom-6 left-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 shadow-2xl transition-all duration-300 hover:scale-125 hover:bg-blue-700"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-8 w-8 fill-white"
        viewBox="0 0 24 24"
      >
        <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.07 21 3 13.93 3 5c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.24.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
      </svg>
    </a>
  );
}