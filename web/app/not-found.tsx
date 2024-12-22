import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4 text-center">
      <h1 className="text-5xl font-bold text-foreground mb-3">404</h1>
      <p className="text-lg text-muted-foreground mb-6">
        The page or property you are looking for could not be found.
      </p>
      <div className="flex gap-3">
        <Link href="/">
          <Button>Go Home</Button>
        </Link>
        <Link href="/browse">
          <Button variant="outline">Browse Properties</Button>
        </Link>
      </div>
    </div>
  )
}
