import { Helmet } from "react-helmet-async";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import BrandHeader from "@/components/BrandHeader";

interface ProfileData {
  id: string;
  display_name: string | null;
  avatar_url: string | null;
  bio: string | null;
}

const Profile = () => {
  const { user, loading } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState<ProfileData | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (loading) return;
    if (!user) {
      navigate("/login");
      return;
    }

    const load = async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select("id, display_name, avatar_url, bio")
        .eq("id", user.id)
        .maybeSingle();

      if (error) {
        toast({ title: "Failed to load profile", description: error.message, variant: "destructive" });
        return;
      }

      setForm(
        data ?? {
          id: user.id,
          display_name: "",
          avatar_url: "",
          bio: "",
        }
      );
    };

    load();
  }, [user, loading, navigate, toast]);

  const handleSave = async () => {
    if (!form || !user) return;
    setSaving(true);
    const { error } = await supabase.from("profiles").upsert({
      id: user.id,
      display_name: form.display_name,
      avatar_url: form.avatar_url,
      bio: form.bio,
    });
    setSaving(false);

    if (error) {
      toast({ title: "Save failed", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Profile saved", description: "Your changes have been saved." });
    }
  };

  const canonical = typeof window !== "undefined" ? window.location.href : "";

  return (
    <>
      <BrandHeader />
      <main className="container mx-auto max-w-2xl py-12">
        <Helmet>
          <title>Profile | Hearth Beacon Marketing</title>
        <meta name="description" content="Manage your profile information and account settings." />
        <link rel="canonical" href={canonical} />
      </Helmet>

      <h1 className="sr-only">User Profile</h1>

      <Card>
        <CardHeader>
          <CardTitle>Your Profile</CardTitle>
          <CardDescription>Update your public information</CardDescription>
        </CardHeader>
        <CardContent>
          {!form ? (
            <div className="h-24 animate-pulse rounded-md bg-muted" />
          ) : (
            <div className="grid gap-6">
              <div className="grid gap-2">
                <Label htmlFor="display_name">Display name</Label>
                <Input
                  id="display_name"
                  value={form.display_name ?? ""}
                  onChange={(e) => setForm({ ...form, display_name: e.target.value })}
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="avatar_url">Avatar URL</Label>
                <Input
                  id="avatar_url"
                  value={form.avatar_url ?? ""}
                  onChange={(e) => setForm({ ...form, avatar_url: e.target.value })}
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="bio">Bio</Label>
                <Textarea
                  id="bio"
                  value={form.bio ?? ""}
                  onChange={(e) => setForm({ ...form, bio: e.target.value })}
                  rows={5}
                />
              </div>
            </div>
          )}
        </CardContent>
        <CardFooter className="justify-end">
          <Button onClick={handleSave} disabled={!form || saving}>{saving ? "Saving..." : "Save"}</Button>
        </CardFooter>
      </Card>
    </main>
    </>
  );
};

export default Profile;
