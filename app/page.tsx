import { states } from "@/data/states";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-green-50">
      
      {/* Hero Section */}
      <section className="text-center py-20 px-6">
        <h1 className="text-5xl font-bold mb-4">
          Bharat Tourism Explorer 🇮🇳
        </h1>

        <p className="text-gray-600 text-lg mb-8">
          Discover India's Hidden Gems
        </p>

        <div className="max-w-md mx-auto">
          <Input
            placeholder="Search State, City or Tourist Place..."
          />
        </div>
      </section>

      {/* Featured States */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <h2 className="text-3xl font-bold mb-8">
          Featured States
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {states.map((state) => (
            <Card
              key={state.id}
              className="hover:shadow-lg transition cursor-pointer"
            >
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold">
                  {state.name}
                </h3>

                <p className="text-gray-500 mt-2">
                  {state.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

    </main>
  );
}