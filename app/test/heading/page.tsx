import Heading from "@/components/shared/Heading";

export default function HeadingTestPage() {
    return (
        <>
            <div className="p-8 space-y-10 max-w-4xl mx-auto">
                <Heading level={1}>Heading (1st level)</Heading>
                <Heading level={2}>Heading (2nd level)</Heading>
                <Heading level={3}>Heading (3rd level)</Heading>
                <Heading level={4}>Heading (4th level)</Heading>
            </div>

            <div className="p-8 space-y-10 max-w-4xl mx-auto">
                <Heading level={1} centered>Centered Heading (1st level)</Heading>
                <Heading level={2} centered>Centered Heading (2nd level)</Heading>
                <Heading level={3} centered>Centered Heading (3rd level)</Heading>
                <Heading level={4} centered>Centered Heading (4th level)</Heading>
            </div>

            <div className="p-8 space-y-10 max-w-4xl mx-auto">
                <Heading>Default Heading (2nd level, not centered)</Heading>
                <Heading level={3} centered className={"text-white! bg-black!"}>Centered Heading (3nd level) with class passthrough</Heading>
            </div>
        </>
    );
}
