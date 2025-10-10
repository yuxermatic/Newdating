
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Crown, DollarSign, Star, Users, TrendingUp, CheckCircle } from "lucide-react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";

export default function BecomeModel() {
  const { toast } = useToast();
  const { data: currentUser } = useQuery({
    queryKey: ["/api/auth/me"],
  });

  const userId = (currentUser as any)?.user?.id;

  const { data: profileData } = useQuery({
    queryKey: ["/api/profiles/user", userId],
    enabled: !!userId,
  });

  const profile = (profileData as any)?.profile;

  const benefits = [
    {
      icon: DollarSign,
      title: "Earn Money",
      description: "Get paid for interactions and premium content",
    },
    {
      icon: Star,
      title: "Build Your Brand",
      description: "Grow your following and establish your presence",
    },
    {
      icon: Users,
      title: "Connect with Fans",
      description: "Build meaningful connections with your audience",
    },
    {
      icon: TrendingUp,
      title: "Increase Visibility",
      description: "Featured placement and priority in search results",
    },
  ];

  const requirements = [
    "Must be 18 years or older",
    "Valid government-issued ID for verification",
    "Active profile with at least 3 photos",
    "Complete profile information",
    "Agree to creator guidelines",
  ];

  if (!userId) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">Please log in to become a model</h1>
        <Link href="/login">
          <Button>Go to Login</Button>
        </Link>
      </div>
    );
  }

  if (profile?.isModel) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-8">
          <Crown className="h-16 w-16 text-yellow-500 mx-auto mb-4" />
          <h1 className="text-3xl font-bold mb-2">You're Already a Model!</h1>
          <p className="text-muted-foreground">View your earnings and stats in your dashboard</p>
        </div>
        <div className="text-center">
          <Link href="/dashboard">
            <Button size="lg">Go to Dashboard</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <Crown className="h-16 w-16 text-yellow-500 mx-auto mb-4" />
        <h1 className="text-4xl font-serif font-bold mb-4">Become a Featured Model</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Join our exclusive creator program and start earning while building meaningful connections
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {benefits.map((benefit) => (
          <Card key={benefit.title} className="p-6 text-center">
            <div className="bg-primary/10 p-3 rounded-full inline-block mb-4">
              <benefit.icon className="h-8 w-8 text-primary" />
            </div>
            <h3 className="font-bold mb-2">{benefit.title}</h3>
            <p className="text-sm text-muted-foreground">{benefit.description}</p>
          </Card>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <Card className="p-8">
          <h2 className="text-2xl font-bold mb-6">Requirements</h2>
          <div className="space-y-4">
            {requirements.map((req) => (
              <div key={req} className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-primary mt-0.5" />
                <span>{req}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-8 bg-gradient-to-br from-primary to-chart-2 text-white">
          <h2 className="text-2xl font-bold mb-4">Earnings Potential</h2>
          <div className="space-y-4">
            <div>
              <div className="text-3xl font-bold mb-1">$500 - $5,000+</div>
              <div className="text-white/80">Monthly average earnings</div>
            </div>
            <div className="border-t border-white/20 pt-4">
              <div className="text-lg font-semibold mb-2">Revenue Streams:</div>
              <ul className="space-y-2 text-white/90">
                <li>• Premium message fees</li>
                <li>• Featured profile placement</li>
                <li>• Exclusive content access</li>
                <li>• Event appearances</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>

      <div className="text-center">
        <Button size="lg" className="bg-yellow-500 hover:bg-yellow-600 text-black">
          Apply to Become a Model
        </Button>
        <p className="text-sm text-muted-foreground mt-4">
          Applications are reviewed within 24-48 hours
        </p>
      </div>
    </div>
  );
}
