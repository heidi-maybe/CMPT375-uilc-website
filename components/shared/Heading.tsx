import { ReactNode } from "react";

interface HeadingProps {
    children: ReactNode;
    level?: 1 | 2 | 3 | 4;
    className?: string;
    centered?: boolean;
}

// 4. Export the component function with defaults
export default function Heading({
    children,
    level = 2,
    className = "",
    centered = false,
}: HeadingProps) {
    const baseClasses = 'text-gray-900 ' + (centered ? `text-center ${className}` : className);
    switch (level) {
        case 1:
            return (
                <h1 className={`text-4xl sm:text-5xl font-bold ${baseClasses}`}>
                    {children}
                </h1>
            );

        case 2:
            return (
                <h2 className={`text-3xl sm:text-4xl font-bold ${baseClasses}`}>
                    {children}
                </h2>
            );

        case 3:
            return (
                <h3 className={`text-2xl sm:text-3xl font-semibold ${baseClasses}`}>
                    {children}
                </h3>
            );

        case 4:
            return (
                <h4 className={`text-xl sm:text-2xl font-semibold ${baseClasses}`}>
                    {children}
                </h4>
            );
    }
}
