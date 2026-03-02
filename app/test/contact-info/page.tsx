import ContactInfo from "@/components/shared/ContactInfo";

export default function TestPage() {
    return (
        <div className="p-8 space-y-10 max-w-xl">
        <div>
            <h2 className="text-lg font-bold mb-2">Variant: full</h2>
            <ContactInfo variant="full" />
        </div>

        <div>
            <h2 className="text-lg font-bold mb-2">Variant: compact</h2>
            <ContactInfo variant="compact" />
        </div>
        </div>
    );
}