import AnimatedCardStack from "@/components/animated-card-stack"

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <h1 className="mb-8 text-2xl font-bold text-foreground">Infinite card stack</h1>
      <AnimatedCardStack />
    </main>
  )
}
