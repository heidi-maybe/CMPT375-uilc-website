import ModelPhotoCarousel from "@/components/shared/ModelPhotoCarousel";
import valleyImg from "../../../images/valley.jpg"; // Import as an object
import mistImg from "../../../images/mist.jpg";

export default function CarouselTestPage() {
  const natureSet = [
    { img: valleyImg, title: "Valley Peaks", text: "The majestic views of the northern valleys." },
    { img: mistImg, title: "Mist Forest", text: "Ancient trees shrouded in the morning dew." }
  ];

 

  return (
    <div className="p-12 space-y-16 max-w-4xl mx-auto bg-gray-50 min-h-screen">
      <header>
        <h1 className="text-3xl font-extrabold text-gray-900">Gallery Showcase</h1>
        <p className="text-gray-500 mt-2">Interactive Carousels</p>
      </header>

      <section title ="Nature Showcase 1">
        <h2 className="text-sm font-uppercase tracking-widest text-gray-600 mb-4">01 NATURE SERIES</h2>
        <ModelPhotoCarousel slides={natureSet} title="Nature Showcase" />
      </section>

      <section title="Nature Showcase 2">
        <h2 className="text-sm font-uppercase tracking-widest text-gray-600 mb-4">02 NATURE SERIES 2</h2>
        <ModelPhotoCarousel slides={natureSet} title="Nature Showcase" />
      </section>
    </div>
  );
}