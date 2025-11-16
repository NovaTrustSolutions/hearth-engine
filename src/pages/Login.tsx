import { Helmet } from "react-helmet-async";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import BrandHeader from "@/components/BrandHeader";
import Logo from "@/components/ui/logo";

const Login = () => {
  const { toast } = useToast();
  const { signIn, signUp } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignIn = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await signIn(email, password);
    setLoading(false);
    if (error) {
      toast({ title: "Sign in failed", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Welcome back!", description: "Signed in successfully." });
      navigate("/profile");
    }
  };

  const handleSignUp = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await signUp(email, password);
    setLoading(false);
    if (error) {
      toast({ title: "Sign up failed", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Check your email", description: "We sent a confirmation link to continue." });
      navigate("/profile");
    }
  };

  const canonical = typeof window !== "undefined" ? window.location.href : "";

  return (
    <>
      <BrandHeader />
      <main className="container mx-auto max-w-md py-12 min-h-screen flex items-center justify-center" style={{ background: 'linear-gradient(135deg, hsl(var(--background)), hsl(var(--brand-beacon-blue)/0.05), hsl(var(--brand-beacon-red)/0.03))' }}>
        <div className="w-full">
          <Helmet>
            <title>Login | Hearth Beacon Marketing</title>
            <meta name="description" content="Login or create your account to manage your profile." />
            <link rel="canonical" href={canonical} />
          </Helmet>

          <h1 className="sr-only">Login to Hearth Beacon Marketing</h1>

          <Card className="backdrop-blur-sm bg-white/95 shadow-xl border-white/50 transition-all duration-500 hover:shadow-2xl">
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <Logo size="md" className="transition-all duration-300 hover:scale-110" />
              </div>
              <CardTitle className="text-2xl bg-gradient-to-r from-[hsl(var(--brand-beacon-red))] to-[hsl(var(--brand-beacon-blue))] bg-clip-text text-transparent font-bold">Welcome</CardTitle>
              <CardDescription className="text-gray-600">Sign in or create a new account</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="signin">
                <TabsList className="grid grid-cols-2 bg-gray-100/50">
                  <TabsTrigger value="signin" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[hsl(var(--brand-beacon-red))] data-[state=active]:to-[hsl(var(--brand-flame-orange))] data-[state=active]:text-white transition-all duration-300">Sign in</TabsTrigger>
                  <TabsTrigger value="signup" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[hsl(var(--brand-beacon-blue))] data-[state=active]:to-[hsl(var(--brand-shield-blue))] data-[state=active]:text-white transition-all duration-300">Create account</TabsTrigger>
                </TabsList>

                <TabsContent value="signin" className="mt-6">
                  <form onSubmit={handleSignIn} className="grid gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required className="transition-all duration-300 focus:ring-2 focus:ring-[hsl(var(--brand-beacon-red)/0.3)] focus:border-[hsl(var(--brand-beacon-red))]" />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="password">Password</Label>
                      <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="transition-all duration-300 focus:ring-2 focus:ring-[hsl(var(--brand-beacon-red)/0.3)] focus:border-[hsl(var(--brand-beacon-red))]" />
                    </div>
                    <Button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-[hsl(var(--brand-beacon-red))] to-[hsl(var(--brand-flame-orange))] hover:from-[hsl(var(--brand-beacon-red)/0.9)] hover:to-[hsl(var(--brand-flame-orange)/0.9)] text-white transition-all duration-300 hover:scale-105 shadow-md hover:shadow-lg">{loading ? "Please wait..." : "Sign in"}</Button>
                  </form>
                </TabsContent>

                <TabsContent value="signup" className="mt-6">
                  <form onSubmit={handleSignUp} className="grid gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="email2">Email</Label>
                      <Input id="email2" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required className="transition-all duration-300 focus:ring-2 focus:ring-[hsl(var(--brand-beacon-blue)/0.3)] focus:border-[hsl(var(--brand-beacon-blue))]" />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="password2">Password</Label>
                      <Input id="password2" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="transition-all duration-300 focus:ring-2 focus:ring-[hsl(var(--brand-beacon-blue)/0.3)] focus:border-[hsl(var(--brand-beacon-blue))]" />
                    </div>
                    <Button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-[hsl(var(--brand-beacon-blue))] to-[hsl(var(--brand-shield-blue))] hover:from-[hsl(var(--brand-beacon-blue)/0.9)] hover:to-[hsl(var(--brand-shield-blue)/0.9)] text-white transition-all duration-300 hover:scale-105 shadow-md hover:shadow-lg">{loading ? "Please wait..." : "Create account"}</Button>
                  </form>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  );
};

export default Login;
