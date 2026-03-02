import { ReactNode } from "react";

interface ContactInfoProps {
    variant?: "full" | "compact";
    className?: string;
}

export default function ContactInfo ({
    variant = "full",
    className = "",
}: ContactInfoProps) {
    const phone = "(801) 466-5565";
    const fax = "(801) 466-2363";
    const tty = "(801) 466-5565";
    const email = "uilc@uilc.org";
    const address = "3445 South Main Street, Salt Lake City, UT 84115";
    const hours = "Monday–Friday, 9:00 AM – 5:00 PM";

    return (
        <div className={`space-y-2 text-[var(--color-gray-600)] ${className}`}>
            <address className="not-italic">
                <strong>Address: </strong>
                 {address}
            </address>

        <div>
            <strong>Phone: </strong>
            <a href={`tel:${phone}`} className="text-[var(--color-primary)] hover:underline">
                {phone}
            </a>
        </div>

        <div>
            <strong>Email: </strong>
            <a href={`mailto:${email}`} className="text-[var(--color-primary)] hover:underline">
                {email}
            </a>
        </div>

        {variant === "full" && (
        <>
        <div>
            <strong>Fax: </strong>
            {fax}
        </div>
        <div>
            <strong>TTY: </strong>
            {tty}
        </div>
        <div>
            <strong>Hours: </strong>
            {hours}
        </div>
        </>
      )}
    </div>
  );
}