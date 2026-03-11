import ContactInfo from "@/components/shared/ContactInfo";

export default function TestPage() {
  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="font-bold mb-2">FULL VERSION ON LIGHT BACKGROUND - TEST</h1>
        <ContactInfo />
      </div>

      <div className="bg-[var(--color-primary)] p-4 rounded">
        <h1 className="font-bold mb-2 text-white">COMPACT VERSION ON DARK BACKGROUND - TEST</h1>
        <ContactInfo variant="compact" className="text-white" />
      </div>
    </div>
  );
}