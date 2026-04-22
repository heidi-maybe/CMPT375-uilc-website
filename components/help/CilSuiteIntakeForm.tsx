"use client";

interface CilSuiteIntakeFormProps {
    intakeUrl: string;
    title: string;
}

export default function CilSuiteIntakeForm({ intakeUrl, title }: CilSuiteIntakeFormProps) {
    return (
        <div className="my-8 w-full">
            <div className="relative w-full overflow-hidden" style={{ paddingTop: '75%', minHeight: '600px' }}>
                <iframe
                    src={intakeUrl}
                    title={title}
                    aria-label={title}
                    loading="lazy"
                    className="absolute top-0 left-0 w-full h-full border-0"
                    sandbox="allow-forms allow-scripts allow-same-origin allow-popups"
                />
            </div>

            <div className="mt-4 p-4 bg-[var(--color-gray-50)] rounded-[var(--radius-md)] border border-gray-200">
                <p className="text-sm text-[var(--color-gray-600)]">
                    Having trouble with the form above?
                    <a
                        href={intakeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-1 text-[var(--color-primary)] underline font-medium"
                    >
                        Click here to open the {title} in a new tab.
                    </a>
                </p>
                <p className="text-sm text-[var(--color-gray-600)] mt-2">
                    You can also complete your intake by calling our office at <strong>(801) 466-5900</strong>.
                </p>
            </div>
        </div>
    );
}