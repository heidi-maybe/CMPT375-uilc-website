"use client";

import Accordion from "@/components/shared/Accordion";

export default function AccordionTestPage() {
    const basicItems = [
        { title: "What services does UILC provide?", 
            content: <p>UILC provides independent living skills training, equipment loans, advocacy support, and more.</p>, },
        { title: "How much do services cost?", 
            content: <p>All UILC core services are provided free of charge.</p>, },
        { title: "What counties do you serve?", 
            content: <p>We serve Salt Lake, Tooele, and Summit counties.</p>, },
    ];
    
    const longItems = [
        { title: "More Details", 
            content: (
            <div className="space-y-3">
                <p>There are <strong>3 pillars</strong> we follow for our members.</p>
                <ul className="list-disc pl-5">
                    <li>Help</li>
                    <li>Support</li>
                    <li>Learn</li>
                </ul>
                <p>More writing:</p>
                <p>Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos. Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeo.</p>
            </div>
            )},
    ];
    
    return (
    <div className="p-8 space-y-10 max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold">Accordion Component Test</h1>
        
        {/* --- Variants Section --- */}
        <section className="space-y-3">
            <h2 className="text-xl font-semibold">Color Variants</h2>
            <div className="flex gap-4 flex-wrap">
                <Accordion variant="primary" items={basicItems} />
                <Accordion variant="secondary" items={basicItems} />
                <Accordion variant="outline" items={basicItems} />
            </div>
        </section>
        
        {/* --- Items Section --- */}
        <section className="space-y-3">
            <h2 className="text-xl font-semibold">Specific Items</h2>
            <div className="flex gap-4 flex-wrap grid grid-cols-3">
                <div><Accordion variant="primary" items={[basicItems[0]]} /></div>
                <div><Accordion variant="secondary" items={[basicItems[1]]} /></div>
                <div><Accordion variant="outline" items={[basicItems[2]]} /></div>
            </div>
        </section>
        
        {/* --- Custom Styling & Passthrough --- */}
        <section className="space-y-3">
            <h2 className="text-xl font-semibold">Custom Styling</h2>
            <Accordion items={basicItems} className="w-sm" />
        </section>
        
        {/* --- Content & Edge Cases --- */}
        <section className="space-y-3">
            <h2 className="text-xl font-semibold">Edge Cases</h2>
            <div className="space-y-6">
                <div>
                    <p className="text-sm text-gray-500 mb-2">Long text:</p>
                    <Accordion items={longItems} />
                </div>
            <div>
                <p className="text-sm text-gray-500 mb-2">Very Long Title Wrapping:</p>
                <Accordion 
                items={[
                { 
                  title: "A really long title to write a really long title and see the overflow wrapping. Going to continuing to write so that it spills over and is on multiple lines for the accordion item.", 
                  content: <p>Still works.</p> 
                }
              ]} 
            />
            </div>
        </div>
    </section>
    </div>
    );
}