import { Header } from "@/components/ui/header";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function Home() {
  return (
    <div className="h-screen bg-gray-50 flex flex-col">
      <Header />
      <ScrollArea className="flex-1">
        <div className="px-6 pt-4 pb-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">
              Welcome to Scribe
            </h1>
            <p className="text-gray-600">Your AI-powered meeting companion</p>
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}
