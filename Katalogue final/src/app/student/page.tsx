import { AppHeader } from "@/components/AppHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { societies } from "@/lib/data";
import Link from "next/link";

export default function StudentDashboard() {
  return (
    <div className="min-h-screen bg-background">
      <AppHeader title="All Societies" />
      <main className="container mx-auto p-4 md:p-6 lg:p-8">
        <div className="text-center mb-8">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Explore Societies</h2>
            <p className="text-muted-foreground mt-2">Click on a society to see their latest posts and events.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {societies.map((society) => (
            <Link href={`/student/${society.id}`} key={society.id}>
              <Card className="group h-full w-full transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl cursor-pointer overflow-hidden">
                <CardHeader className="flex flex-col items-center justify-center p-6 bg-primary/5">
                  <div className="p-4 bg-background rounded-full border shadow-sm mb-3">
                    <society.Icon className="h-10 w-10 text-primary" />
                  </div>
                </CardHeader>
                <CardContent className="p-4 text-center bg-background">
                  <CardTitle className="font-headline text-xl">{society.name}</CardTitle>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
