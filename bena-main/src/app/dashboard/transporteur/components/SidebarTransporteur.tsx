"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getMemberByType } from "@/lib/mock-data";

export function SidebarTransporteur({ className }: { className?: string }) {
  const member = getMemberByType("Transporteur");
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="text-base">Sidebar Transporteur</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground">
          Module Transporteur pour {member.name}.
        </p>
        <div className="flex flex-wrap gap-2">
          <Button size="sm" className="bg-bena-gradient">Action</Button>
          <Button size="sm" variant="outline">Détails</Button>
        </div>
      </CardContent>
    </Card>
  );
}

export default SidebarTransporteur;
