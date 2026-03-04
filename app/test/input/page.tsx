// This is a temporary test page — delete it before merging your PR!
import Input from "@/components/shared/Input";

export default function TestPage() {
  return (
    <div className="p-8 space-y-6">
      <h1 className="text-2xl font-bold mb-4">Component Playground</h1>

      {/* Normal input */}
      <Input
        label="Email"
        placeholder="you@example.com"
      />

      {/* Required input */}
      <Input
        label="Password"
        type="password"
        required
      />

      {/* Input with error */}
      <Input
        label="Username"
        error="Username is already taken"
        required
      />

      {/* Disabled input */}
      <Input
        label="Disabled Field"
        disabled
      />
    </div>
  );
}