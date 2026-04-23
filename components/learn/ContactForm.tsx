//components/learn/ContactForm
'use client';

import { useState } from "react";
import Input from "@/components/shared/Input";
import Textarea from "@/components/shared/Textarea";
import Button from "@/components/shared/Button";
import Alert from "@/components/shared/Alert";

export default function ContactForm() {
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
    const [errorMessage, setErrorMessage] = useState("");

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setStatus("loading");

        const formData = new FormData(e.currentTarget);
        const data = Object.fromEntries(formData.entries());

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || "Something went wrong");
            }

            setStatus("success");
            (e.target as HTMLFormElement).reset();
        } catch (err) {
            setStatus("error");
            setErrorMessage(err instanceof Error ? err.message : "Something went wrong");
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {/* role="alert" ensures screen readers announce the message immediately */}
            {status === "success" && (
                <Alert variant="success" role="alert">
                    Thank you! Your inquiry has been sent successfully.
                </Alert>
            )}

            {status === "error" && (
                <Alert variant="error" role="alert">
                    {errorMessage || "Failed to send message. Please try again."}
                </Alert>
            )}

            {/* 
          HONEPOT: aria-hidden and tabIndex={-1} ensure it is 
          invisible to screen readers and keyboard navigation. 
      */}
            <div className="hidden" aria-hidden="true">
                <input
                    type="text"
                    name="_honeypot"
                    tabIndex={-1}
                    autoComplete="off"
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Shared components handle the <label> associations internally */}
                <Input
                    label="Full Name"
                    name="name"
                    placeholder="Jane Doe"
                    required
                    disabled={status === "loading"}
                    className="bg-white"
                />
                <Input
                    label="Email Address"
                    name="email"
                    type="email"
                    placeholder="jane@example.com"
                    required
                    disabled={status === "loading"}
                    className="bg-white"
                />
            </div>

            <Input
                label="Subject"
                name="subject"
                placeholder="Inquiry regarding..."
                required
                disabled={status === "loading"}
                className="bg-white"
            />

            <Textarea
                label="Message"
                name="message"
                placeholder="How can we help you?"
                required
                rows={5}
                disabled={status === "loading"}
                className="bg-white"
            />

            <Button
                type="submit"
                variant="primary"
                className="w-full md:w-auto"
                disabled={status === "loading"}
            >
                {status === "loading" ? "Sending..." : "Send Message"}
            </Button>
        </form>
    );
}
