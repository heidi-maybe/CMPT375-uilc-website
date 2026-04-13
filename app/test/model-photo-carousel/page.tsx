import ModelPhotoCarousel from "@/components/shared/ModelPhotoCarousel";

export default function CarouselTestPage() {
  const natureSet = [
    { img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800", title: "Valley Peaks", text: "The majestic views of the northern valleys." },
    { img: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800", title: "Mist Forest", text: "Ancient trees shrouded in the morning dew." }
  ];

  const citySet = [
    { img: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800", title: "Urban Pulse", text: "Life moving fast in the heart of the city." },
    { img: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800", title: "Night Skyline", text: "The glowing lights of the metropolitan area." }
  ];

  return (
    <div className="p-12 space-y-16 max-w-4xl mx-auto bg-gray-50 min-h-screen">
      <header>
        <h1 className="text-3xl font-extrabold text-gray-900">Gallery Showcase</h1>
        <p className="text-gray-500 mt-2">Premium Interactive Carousels</p>
      </header>

      <section>
        <h2 className="text-sm font-uppercase tracking-widest text-gray-400 mb-4">01 NATURE SERIES</h2>
        <ModelPhotoCarousel slides={natureSet} title="Nature Showcase" />
      </section>

      <section>
        <h2 className="text-sm font-uppercase tracking-widest text-gray-400 mb-4">02 URBAN SERIES</h2>
        <ModelPhotoCarousel slides={citySet} title="City Showcase" />
      </section>
    </div>
  );
}