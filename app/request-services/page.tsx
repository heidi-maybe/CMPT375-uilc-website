import type { Metadata } from "next";
import Breadcrumb from "@/components/shared/Breadcrumb";
import CilSuiteIntakeForm from "@/components/help/CilSuiteIntakeForm";

export const metadata: Metadata = {
    title: "Request Services | UILC",
    description: "Complete an intake form to request services from the Utah Independent Living Center.",
};

export default function IntakePage() {
    const eepUrl = process.env.NEXT_PUBLIC_CILSUITE_EEP_INTAKE_URL;
    const ilUrl = process.env.NEXT_PUBLIC_CILSUITE_IL_INTAKE_URL;

    // Fallback if environment variables are missing
    if (!eepUrl || !ilUrl) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-8">
                <h1 className="text-3xl font-bold text-[var(--color-primary)]">System Error</h1>
                <p className="mt-4">Intake forms are currently unavailable. Please contact us at (801) 466-5565.</p>
            </div>
        );
    }

    return (
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-12 py-8">
            <Breadcrumb
                items={[
                    { label: "Home", href: "/" },
                    { label: "Programs & Services", href: "/programs" },
                    { label: "Request Services" },
                ]}
            />

            <header className="mt-6 border-b-[5px] border-[var(--color-primary-dark)] pb-3">
                <h1 className="text-4xl md:text-5xl font-black text-[var(--color-gray-900)]">
                    Request Services
                </h1>
            </header>

            <p className="mt-6 text-lg text-[var(--color-gray-700)] mb-12 max-w-3xl leading-relaxed">
                Online intakes go directly to our coordination team. Please choose the form that best fits
                your needs. If you are a professional making a referral, you may use these same forms.
            </p>

            <div className="grid grid-cols-1 gap-16">
                {/* EEP Section */}
                <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-4">
                        <h2 className="text-2xl font-bold text-[var(--color-primary)] mb-4">
                            EEP Self-Intake
                        </h2>
                        <p className="text-[var(--color-gray-600)]">
                            Use this form if you are interested in our <strong>Equal Employment Program</strong>.
                            This program focuses on workplace readiness, job coaching, and employment support.
                        </p>
                    </div>
                    <div className="lg:col-span-8 bg-[var(--color-gray-50)] p-4 rounded-xl border border-[var(--color-gray-200)]">
                        <CilSuiteIntakeForm
                            intakeUrl={eepUrl}
                            title="EEP Self-Intake Form"
                        />
                    </div>
                </section>

                <hr className="border-[var(--color-gray-200)]" />

                {/* IL Section */}
                <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-4">
                        <h2 className="text-2xl font-bold text-[var(--color-primary)] mb-4">
                            IL Self-Intake
                        </h2>
                        <p className="text-[var(--color-gray-600)]">
                            Use this form for <strong>Independent Living</strong> services. This covers
                            general support, advocacy, life skills training, and peer mentoring.
                        </p>
                    </div>
                    <div className="lg:col-span-8 bg-[var(--color-gray-50)] p-4 rounded-xl border border-[var(--color-gray-200)]">
                        <CilSuiteIntakeForm
                            intakeUrl={ilUrl}
                            title="IL Self-Intake Form"
                        />
                    </div>
                </section>
            </div>
        </div>
    );
}