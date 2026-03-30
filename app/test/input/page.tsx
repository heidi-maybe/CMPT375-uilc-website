import Input from "@/components/shared/Input";

export default function InputTestPage() {
  return (
    <div className="p-8 space-y-6 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Input Component Test</h1>

      {/* Normal input */}
      <Input label="Email" placeholder="you@example.com" />

      {/* Required input */}
      <Input label="Password" type="password" required />

      {/* Input with error */}
      <Input label="Username" error="Username is already taken" required />

      {/* Disabled input */}
      <Input label="Disabled Field" disabled />
    </div>
  );
}
