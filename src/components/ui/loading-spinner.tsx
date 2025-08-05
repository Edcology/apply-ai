import { Loader2 } from "lucide-react"

export default function LoadingSpinner() {
  return (
    <div className="flex justify-center items-center">
      <Loader2 className="h-5 w-5 animate-spin" />
    </div>
  )
}
