"use client";

import { useState } from "react";
import { MessageSquare, Send, Search, Phone, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { CONVERSATIONS, CHAT_SAMPLE, currentUser } from "@/lib/mock-data";

export default function MessageriePage() {
  const [active, setActive] = useState(CONVERSATIONS[0].id);
  const [msg, setMsg] = useState("");
  const [thread, setThread] = useState(CHAT_SAMPLE);

  const conv = CONVERSATIONS.find((c) => c.id === active)!;

  const send = () => {
    if (!msg.trim()) return;
    setThread((t) => [...t, { from: "me", text: msg, time: "Maintenant" }]);
    setMsg("");
  };

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex h-[calc(100vh-9rem)] overflow-hidden rounded-xl border bg-card">
        {/* Liste */}
        <aside className="w-full max-w-xs shrink-0 border-r">
          <div className="border-b p-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Rechercher…" className="pl-9" />
            </div>
          </div>
          <div className="overflow-y-auto">
            {CONVERSATIONS.map((c) => (
              <button
                key={c.id}
                onClick={() => setActive(c.id)}
                className={cn(
                  "flex w-full items-center gap-3 border-b p-3 text-left transition-colors hover:bg-muted",
                  active === c.id && "bg-muted"
                )}
              >
                <div className="relative">
                  <Avatar className="size-10"><AvatarFallback className={c.avatarColor}>{c.initials}</AvatarFallback></Avatar>
                  {c.online && <span className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-background bg-emerald-500" />}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{c.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{c.last}</p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="text-xs text-muted-foreground">{c.time}</span>
                  {c.unread > 0 && <span className="grid size-5 place-items-center rounded-full bg-primary text-xs text-primary-foreground">{c.unread}</span>}
                </div>
              </button>
            ))}
          </div>
        </aside>

        {/* Chat */}
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-center gap-3 border-b p-3">
            <Avatar className="size-9"><AvatarFallback className={conv.avatarColor}>{conv.initials}</AvatarFallback></Avatar>
            <div className="flex-1">
              <p className="text-sm font-semibold">{conv.name}</p>
              <p className="text-xs text-muted-foreground">{conv.type}{conv.online ? " · en ligne" : ""}</p>
            </div>
            <Button variant="ghost" size="icon"><Phone className="size-4" /></Button>
            <Button variant="ghost" size="icon"><Video className="size-4" /></Button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-muted/30 p-4">
            {thread.map((m, i) => (
              <div key={i} className={cn("flex", m.from === "me" ? "justify-end" : "justify-start")}>
                <div className={cn(
                  "max-w-[75%] rounded-2xl px-4 py-2 text-sm",
                  m.from === "me" ? "bg-bena-gradient text-white" : "bg-background"
                )}>
                  <p>{m.text}</p>
                  <p className={cn("mt-1 text-right text-[10px]", m.from === "me" ? "text-white/70" : "text-muted-foreground")}>{m.time}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2 border-t p-3">
            <Input
              placeholder="Écrivez un message…"
              value={msg}
              onChange={(e) => setMsg(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
            />
            <Button size="icon" onClick={send} className="bg-bena-gradient"><Send className="size-4" /></Button>
          </div>
        </div>
      </div>
    </div>
  );
}
