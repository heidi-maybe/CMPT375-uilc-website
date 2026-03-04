import Section from "@/components/shared/Section";

export default function SectionTestPage() {
  return (
    <main className = "min-h-screen">
      <Section id = "white" background="white">
        <h1 className = "text-3xl font-bold">White Section</h1>
      </Section>

      <Section id = "light" background="light">
        <h2 className = "text-3xl font-bold">Light Section</h2>
      </Section>

      <Section id = "primary" background="primary">
        <h2 className = "text-3xl font-bold">Primary Section</h2>
      </Section>

      <Section id = "dark" background="dark">
        <h2 className = "text-3xl font-bold">Dark Section</h2>
      </Section>
    </main>
  );
}
