
import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, XCircle, Loader2 } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";

export default function VerifyEmail() {
  const [, setLocation] = useLocation();
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");

    if (!token) {
      setStatus("error");
      setMessage("Invalid verification link");
      return;
    }

    verifyEmail(token);
  }, []);

  async function verifyEmail(token: string) {
    try {
      const response = await apiRequest("GET", `/api/auth/verify-email?token=${token}`);
      setStatus("success");
      setMessage(response.message || "Email verified successfully!");
    } catch (error: any) {
      setStatus("error");
      setMessage(error.message || "Verification failed");
    }
  }

  return (
    <div className="container mx-auto px-4 py-16 max-w-md">
      <Card>
        <CardHeader>
          <CardTitle className="text-center">Email Verification</CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-4">
          {status === "loading" && (
            <>
              <Loader2 className="h-16 w-16 animate-spin mx-auto text-primary" />
              <p className="text-muted-foreground">Verifying your email...</p>
            </>
          )}

          {status === "success" && (
            <>
              <CheckCircle className="h-16 w-16 mx-auto text-green-500" />
              <p className="text-lg font-medium">{message}</p>
              <Button onClick={() => setLocation("/login")} className="w-full">
                Continue to Login
              </Button>
            </>
          )}

          {status === "error" && (
            <>
              <XCircle className="h-16 w-16 mx-auto text-red-500" />
              <p className="text-lg font-medium text-red-500">{message}</p>
              <Button onClick={() => setLocation("/signup")} variant="outline" className="w-full">
                Back to Signup
              </Button>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
