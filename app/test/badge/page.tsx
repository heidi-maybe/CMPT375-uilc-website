import Badge from "@/components/shared/Badge";

export default function TestPage() {
    return (
        <div className="p-8 space-y-4">
            <h1 className="text-2xl font-bold">Testing Badge Component</h1>

            <div className="space-x-2">
                <Badge>Default</Badge>
                <Badge variant="primary">Primary</Badge>
                <Badge variant="secondary">Secondary</Badge>
                <Badge variant="success">Success</Badge>
                <Badge variant="warning">Warning</Badge>
                <Badge variant="error">Error</Badge>
            </div>

            {/* Test className passthrough */}
            <Badge className="uppercase tracking-widest">
                Custom Class
            </Badge>
        </div>
    );
}
