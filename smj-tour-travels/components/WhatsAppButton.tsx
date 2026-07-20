export default function WhatsAppButton() {
  const phone = "919805635580";

  const message =
    "Hello! 👋 Welcome to SMG Tour & Travels.\n\nI would like to book a taxi. Please share the details.";

  const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="whatsapp-float fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-green-500 shadow-2xl transition-all duration-300 hover:scale-125 hover:bg-green-600"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        className="h-9 w-9 fill-white"
      >
        <path d="M19.11 17.2c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.5-1.8-1.67-2.1-.17-.3-.02-.47.13-.62.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.5 0 1.47 1.07 2.9 1.22 3.1.15.2 2.1 3.2 5.1 4.48.72.3 1.28.48 1.72.62.72.23 1.38.2 1.9.12.58-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.08-.12-.27-.2-.57-.35zM16.02 3C8.84 3 3 8.84 3 16c0 2.53.74 5 2.13 7.12L3 29l6.05-2.08A12.93 12.93 0 0016.02 29C23.18 29 29 23.16 29 16S23.18 3 16.02 3zm0 23.64c-2.05 0-4.06-.55-5.82-1.6l-.42-.25-3.6 1.24 1.2-3.5-.28-.45a10.58 10.58 0 01-1.63-5.65c0-5.87 4.77-10.64 10.64-10.64 5.86 0 10.63 4.77 10.63 10.64s-4.77 10.64-10.63 10.64z" />
      </svg>
    </a>
  );
}