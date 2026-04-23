interface ContactInfoProps {
    variant?: "full" | "compact";
    className?: string;
    address?: string;
    phone?: string;
    fax?: string;
    tty?: string;
    email?: string;
    hours?: string;
    lbhours?: string;

}

export default function ContactInfo({
    variant = "full",
    className = "",
    phone = "(801) 466-5565",
    fax = "(801) 466-2363",
    tty = "(801) 466-5565",
    email = "uilc@uilc.org",
    address = "3445 South Main Street, Salt Lake City, UT 84115",
    hours = "Monday–Friday, 9:00 AM – 5:00 PM",
    lbhours = "Monday–Friday, 8:00 AM – 3:30PM",
}: ContactInfoProps) {


    return (
        <div className={`space-y-2 text-black ${className}`}>
            <address className="not-italic">
                <strong>Address: </strong>
                {address}
            </address>

            <div>
                <strong>Phone: </strong>
                <a href={`tel:${phone}`} className="text-inherit hover:underline">
                    {phone}
                </a>
            </div>

            <div>
                <strong>Email: </strong>
                <a href={`mailto:${email}`} className="text-inherit hover:underline">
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

                    <div>
                        <strong>Loan Bank Hours: </strong>
                        {lbhours}
                    </div>
                </>
            )}
        </div>
    );
}