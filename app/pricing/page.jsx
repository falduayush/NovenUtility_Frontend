import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Check } from "lucide-react"

const plans = [
  {
    name: "Pro - 6 Months",
    description: "Best for short-term projects.",
    price: "$49",
    period: "/ 6 months",
    features: ["Access to all file tools", "Unlimited file uploads", "Up to 2GB file size", "Email support"],
    current: false,
  },
  {
    name: "Pro - 1 Year",
    description: "Best value for long-term use.",
    price: "$79",
    period: "/ 1 year",
    features: [
      "Access to all file tools",
      "Unlimited file uploads",
      "Up to 5GB file size",
      "Priority email support",
      "Early access to new features",
    ],
    current: true,
  },
]

export default function PricingPage() {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <div className="container mx-auto p-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight">Pricing Plans</h1>
            <p className="text-muted-foreground">
              Choose the plan that's right for you. Unlock powerful features and boost your productivity.
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2 max-w-4xl">
            {plans.map((plan, index) => (
              <Card key={index} className={plan.current ? "border-primary" : ""}>
                <CardHeader>
                  <CardTitle>{plan.name}</CardTitle>
                  <CardDescription>{plan.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="mb-6">
                    <div className="flex items-baseline">
                      <span className="text-3xl font-bold">{plan.price}</span>
                      <span className="text-muted-foreground ml-1">{plan.period}</span>
                    </div>
                  </div>
                  
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center">
                        <Check className="h-4 w-4 text-green-500 mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Button className="w-full" variant={plan.current ? "outline" : "default"}>
                    {plan.current ? "Current Plan" : "Get Started"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Subscription Management */}
          <Card className="mt-8 max-w-2xl">
            <CardHeader>
              <CardTitle>Manage Subscription</CardTitle>
              <CardDescription>
                Use the toggle below to simulate an active or expired subscription for demonstration purposes.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Subscription Active</p>
                  <p className="text-sm text-muted-foreground">Your subscription is currently active</p>
                </div>
                <Switch defaultChecked />
              </div>
              <Button variant="outline" className="mt-4">
                Cancel Subscription
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
