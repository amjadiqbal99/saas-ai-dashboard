import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-black text-white">
      <div className="container mx-auto px-4 text-center">
        <h1 className="mb-4 text-5xl font-bold">
          AI-Powered <span className="text-indigo-500">SaaS Dashboard</span>
        </h1>
        <p className="mb-8 text-xl text-zinc-400">Manage projects, analyze data, and leverage AI assistance</p>
        <div className="flex gap-4 justify-center">
          <Button asChild className="bg-indigo-600 hover:bg-indigo-700 text-white">
            <Link href="/signup">Get Started</Link>
          </Button>
          <Button asChild variant="outline" className="border-zinc-800 bg-zinc-900 text-white hover:bg-zinc-800">
            <Link href="/login">Sign In</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
