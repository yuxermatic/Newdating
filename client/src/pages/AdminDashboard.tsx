
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { apiRequest } from "@/lib/queryClient";
import { Users, UserCheck, Calendar, Heart } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function AdminDashboard() {
  const { toast } = useToast();

  const { data: stats } = useQuery({
    queryKey: ["admin-stats"],
    queryFn: () => apiRequest("GET", "/api/admin/stats"),
  });

  const { data: usersData, refetch: refetchUsers } = useQuery({
    queryKey: ["admin-users"],
    queryFn: () => apiRequest("GET", "/api/admin/users"),
  });

  const { data: profilesData, refetch: refetchProfiles } = useQuery({
    queryKey: ["admin-profiles"],
    queryFn: () => apiRequest("GET", "/api/admin/profiles"),
  });

  async function verifyProfile(profileId: string) {
    try {
      await apiRequest("PATCH", `/api/admin/users/${profileId}/verify`, {});
      toast({
        title: "Success",
        description: "Profile verified successfully",
      });
      refetchProfiles();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to verify profile",
        variant: "destructive",
      });
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-serif font-bold mb-8">Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.stats.totalUsers || 0}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Verified Users</CardTitle>
            <UserCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.stats.verifiedUsers || 0}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Events</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.stats.totalEvents || 0}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Matches</CardTitle>
            <Heart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.stats.totalMatches || 0}</div>
          </CardContent>
        </Card>
      </div>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Recent Users</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {usersData?.users.slice(0, 10).map((user: any) => (
              <div key={user.id} className="flex items-center justify-between border-b pb-2">
                <div>
                  <p className="font-medium">{user.email}</p>
                  <p className="text-sm text-muted-foreground">
                    Joined {new Date(user.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex gap-2">
                  {user.isEmailVerified ? (
                    <Badge variant="default">Verified</Badge>
                  ) : (
                    <Badge variant="secondary">Not Verified</Badge>
                  )}
                  {user.role === 'admin' && (
                    <Badge variant="destructive">Admin</Badge>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Profile Management</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {profilesData?.profiles.slice(0, 10).map((profile: any) => (
              <div key={profile.id} className="flex items-center justify-between border-b pb-2">
                <div>
                  <p className="font-medium">{profile.name}, {profile.age}</p>
                  <p className="text-sm text-muted-foreground">
                    {profile.city}, {profile.country}
                  </p>
                </div>
                <div className="flex gap-2">
                  {profile.isVerified ? (
                    <Badge variant="default">Verified</Badge>
                  ) : (
                    <Button size="sm" onClick={() => verifyProfile(profile.id)}>
                      Verify
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
