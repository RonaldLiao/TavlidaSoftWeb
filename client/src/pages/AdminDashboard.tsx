import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { LogOut, Mail, Building2, Calendar, User } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import type { Contact } from "@shared/schema";
import { format } from "date-fns";

export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  const sessionQuery = useQuery<{ success: boolean; isAuthenticated: boolean }>({
    queryKey: ["/api/admin/session"],
  });

  useEffect(() => {
    if (sessionQuery.data) {
      setIsAuthenticated(sessionQuery.data.isAuthenticated);
      if (!sessionQuery.data.isAuthenticated) {
        setLocation("/admin/login");
      }
    }
  }, [sessionQuery.data, setLocation]);

  const contactsQuery = useQuery<{ success: boolean; contacts: Contact[] }>({
    queryKey: ["/api/contacts"],
    enabled: isAuthenticated === true,
  });

  const handleLogout = async () => {
    try {
      await apiRequest("POST", "/api/admin/logout", {});
      toast({
        title: "Logged Out",
        description: "You have been logged out successfully",
      });
      setLocation("/admin/login");
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to logout",
        variant: "destructive",
      });
    }
  };

  if (isAuthenticated === null || !isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Checking authentication...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">
              Tavlida<span className="text-primary">Soft</span> Admin
            </h1>
            <p className="text-sm text-muted-foreground">Contact Form Submissions</p>
          </div>
          <Button onClick={handleLogout} variant="outline" data-testid="button-logout">
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h2 className="text-3xl font-semibold tracking-tight mb-2">
            Contact Submissions
          </h2>
          <p className="text-muted-foreground">
            View and manage all contact form submissions
          </p>
        </div>

        {contactsQuery.isLoading ? (
          <div className="flex items-center justify-center py-12">
            <p className="text-muted-foreground">Loading contacts...</p>
          </div>
        ) : contactsQuery.error ? (
          <Card>
            <CardContent className="py-8 text-center">
              <p className="text-destructive">Failed to load contacts</p>
            </CardContent>
          </Card>
        ) : contactsQuery.data?.contacts.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <Mail className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-lg font-medium">No submissions yet</p>
              <p className="text-sm text-muted-foreground">
                Contact form submissions will appear here
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {contactsQuery.data?.contacts.map((contact) => (
              <Card key={contact.id} data-testid={`contact-card-${contact.id}`} className="hover-elevate">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-1 flex-1">
                      <CardTitle className="flex items-center gap-2">
                        <User className="h-5 w-5 text-primary" />
                        {contact.name}
                      </CardTitle>
                      <CardDescription className="space-y-1">
                        <div className="flex items-center gap-2">
                          <Mail className="h-4 w-4" />
                          <a 
                            href={`mailto:${contact.email}`} 
                            className="hover:underline"
                            data-testid={`link-email-${contact.id}`}
                          >
                            {contact.email}
                          </a>
                        </div>
                        {contact.company && (
                          <div className="flex items-center gap-2">
                            <Building2 className="h-4 w-4" />
                            {contact.company}
                          </div>
                        )}
                      </CardDescription>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      {format(new Date(contact.createdAt), "MMM dd, yyyy 'at' h:mm a")}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="bg-muted/50 rounded-md p-4">
                    <p className="text-sm font-medium mb-2">Message:</p>
                    <p className="text-sm whitespace-pre-wrap" data-testid={`text-message-${contact.id}`}>
                      {contact.message}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
