"use client";

import { useState } from "react";
import {
  Send,
  User,
  Leaf,
  Clock,
  CheckCheck,
  ArrowLeft,
  Package,
  MapPin,
  Calendar,
  MessageSquare,
  Plus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

// Types pour les messages et conversations
interface Message {
  id: number;
  senderId: string;
  senderName: string;
  senderType: "Producteur" | "Client";
  content: string;
  timestamp: string;
  read: boolean;
}

interface Product {
  id: number;
  name: string;
  price: string;
  quantity: string;
  image: string;
}

interface Conversation {
  id: number;
  participant: {
    id: string;
    name: string;
    type: "Producteur" | "Client";
    avatar?: string;
  };
  product: Product;
  lastMessage: string;
  unreadCount: number;
  status: "active" | "negotiating" | "closed";
  messages: Message[];
}

export default function MessageriePage() {
  const [selectedConversation, setSelectedConversation] =
    useState<Conversation | null>(null);
  const [newMessage, setNewMessage] = useState("");
  const [showMobileList, setShowMobileList] = useState(true);

  // Données mockées pour les conversations
  const [conversations, setConversations] = useState<Conversation[]>([
    {
      id: 1,
      participant: {
        id: "client1",
        name: "Restaurant Le Gourmet",
        type: "Client",
      },
      product: {
        id: 1,
        name: "Tomates Bio",
        price: "2.50€/kg",
        quantity: "500kg disponibles",
        image: "🍅",
      },
      lastMessage: "Je suis intéressé par 100kg. Pouvez-vous faire un prix ?",
      unreadCount: 2,
      status: "negotiating",
      messages: [
        {
          id: 1,
          senderId: "client1",
          senderName: "Restaurant Le Gourmet",
          senderType: "Client",
          content:
            "Bonjour, je suis intéressé par vos tomates bio. Quels sont vos prix pour une commande de 100kg ?",
          timestamp: "2024-01-15T10:30:00",
          read: true,
        },
        {
          id: 2,
          senderId: "producer1",
          senderName: "Ferme Bio du Sud",
          senderType: "Producteur",
          content:
            "Bonjour ! Nos tomates bio sont à 2.50€/kg. Pour 100kg, je peux vous faire un prix à 2.30€/kg.",
          timestamp: "2024-01-15T10:35:00",
          read: true,
        },
        {
          id: 3,
          senderId: "client1",
          senderName: "Restaurant Le Gourmet",
          senderType: "Client",
          content: "Je suis intéressé par 100kg. Pouvez-vous faire un prix ?",
          timestamp: "2024-01-15T10:40:00",
          read: false,
        },
      ],
    },
    {
      id: 2,
      participant: {
        id: "client2",
        name: "Épicerie Nature",
        type: "Client",
      },
      product: {
        id: 2,
        name: "Miel Artisanal",
        price: "8.00€/pot",
        quantity: "200 pots disponibles",
        image: "🍯",
      },
      lastMessage: "Parfait, je prends 50 pots. Envoyez-moi la facture.",
      unreadCount: 0,
      status: "active",
      messages: [
        {
          id: 1,
          senderId: "client2",
          senderName: "Épicerie Nature",
          senderType: "Client",
          content: "Votre miel est excellent ! Je voudrais commander 50 pots.",
          timestamp: "2024-01-14T14:00:00",
          read: true,
        },
        {
          id: 2,
          senderId: "producer1",
          senderName: "Ferme Bio du Sud",
          senderType: "Producteur",
          content:
            "Merci ! Je peux vous livrer la semaine prochaine. Le total sera de 400€.",
          timestamp: "2024-01-14T14:15:00",
          read: true,
        },
        {
          id: 3,
          senderId: "client2",
          senderName: "Épicerie Nature",
          senderType: "Client",
          content: "Parfait, je prends 50 pots. Envoyez-moi la facture.",
          timestamp: "2024-01-14T14:20:00",
          read: true,
        },
      ],
    },
  ]);

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedConversation) return;

    const newMsg: Message = {
      id: Date.now(),
      senderId: "producer1",
      senderName: "Producteur",
      senderType: "Producteur",
      content: newMessage,
      timestamp: new Date().toISOString(),
      read: true,
    };

    const updatedConversations = conversations.map((conv) => {
      if (conv.id === selectedConversation.id) {
        return {
          ...conv,
          messages: [...conv.messages, newMsg],
          lastMessage: newMessage,
        };
      }
      return conv;
    });

    setConversations(updatedConversations);
    setNewMessage("");

    const updatedConv = updatedConversations.find(
      (c) => c.id === selectedConversation.id,
    );
    if (updatedConv) {
      setSelectedConversation(updatedConv);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return (
          <Badge variant="default" className="bg-green-500">
            Actif
          </Badge>
        );
      case "negotiating":
        return (
          <Badge variant="secondary" className="bg-yellow-500">
            En négociation
          </Badge>
        );
      case "closed":
        return <Badge variant="outline">Clôturé</Badge>;
      default:
        return null;
    }
  };

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = Math.abs(now.getTime() - date.getTime()) / 36e5;

    if (diffInHours < 24) {
      return date.toLocaleTimeString("fr-FR", {
        hour: "2-digit",
        minute: "2-digit",
      });
    } else {
      return date.toLocaleDateString("fr-FR", {
        day: "2-digit",
        month: "2-digit",
      });
    }
  };

  return (
    <div className="container mx-auto p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Messagerie</h1>
        <p className="text-muted-foreground">
          Échangez avec vos clients et fournisseurs
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Conversations</p>
                <p className="text-2xl font-bold">{conversations.length}</p>
                <p className="text-xs text-muted-foreground">
                  {conversations.filter((c) => c.status === "active").length}{" "}
                  actives
                </p>
              </div>
              <MessageSquare className="size-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">En négociation</p>
                <p className="text-2xl font-bold">
                  {
                    conversations.filter((c) => c.status === "negotiating")
                      .length
                  }
                </p>
                <p className="text-xs text-muted-foreground">
                  prix en discussion
                </p>
              </div>
              <Clock className="size-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">
                  Messages non lus
                </p>
                <p className="text-2xl font-bold">
                  {conversations.reduce((sum, c) => sum + c.unreadCount, 0)}
                </p>
                <p className="text-xs text-muted-foreground">à traiter</p>
              </div>
              <Send className="size-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Taux de réponse</p>
                <p className="text-2xl font-bold">95%</p>
                <p className="text-xs text-muted-foreground">
                  +2% vs semaine dernière
                </p>
              </div>
              <CheckCheck className="size-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main content */}
      <div className="flex h-[calc(100vh-300px)] gap-4">
        {/* Liste des conversations */}
        <div
          className={`${
            showMobileList || !selectedConversation
              ? "w-full md:w-80 flex-shrink-0"
              : "hidden md:block md:w-80 flex-shrink-0"
          } bg-card rounded-lg border overflow-hidden`}
        >
          <div className="p-4 border-b bg-muted/50 flex items-center justify-between">
            <h2 className="font-semibold flex items-center gap-2">
              <MessageSquare className="size-4" />
              Conversations
            </h2>
            <Button size="sm" variant="ghost">
              <Plus className="size-4" />
            </Button>
          </div>
          <div className="overflow-y-auto h-[calc(100%-57px)]">
            {conversations.map((conv) => (
              <button
                key={conv.id}
                onClick={() => {
                  setSelectedConversation(conv);
                  setShowMobileList(false);
                }}
                className={`w-full p-4 text-left hover:bg-muted/50 transition-colors border-b ${
                  selectedConversation?.id === conv.id ? "bg-muted" : ""
                }`}
              >
                <div className="flex items-start gap-3">
                  <Avatar>
                    <AvatarFallback>
                      {conv.participant.type === "Producteur" ? (
                        <Leaf className="size-4" />
                      ) : (
                        <User className="size-4" />
                      )}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium truncate">
                        {conv.participant.name}
                      </span>
                      {conv.unreadCount > 0 && (
                        <Badge variant="default" className="ml-2 bg-primary">
                          {conv.unreadCount}
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm">{conv.product.image}</span>
                      <span className="text-xs text-muted-foreground truncate">
                        {conv.product.name}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground truncate">
                      {conv.lastMessage}
                    </p>
                    <div className="flex items-center justify-between mt-1">
                      {getStatusBadge(conv.status)}
                      <span className="text-xs text-muted-foreground">
                        {formatDate(
                          conv.messages[conv.messages.length - 1]?.timestamp ||
                            "",
                        )}
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Zone de chat */}
        {selectedConversation ? (
          <div
            className={`flex-1 bg-card rounded-lg border overflow-hidden flex flex-col ${
              showMobileList ? "hidden md:flex" : "flex"
            }`}
          >
            {/* Header du chat */}
            <div className="p-4 border-b bg-muted/50">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="md:hidden"
                    onClick={() => setShowMobileList(true)}
                  >
                    <ArrowLeft className="size-4" />
                  </Button>
                  <Avatar>
                    <AvatarFallback>
                      {selectedConversation.participant.type ===
                      "Producteur" ? (
                        <Leaf className="size-4" />
                      ) : (
                        <User className="size-4" />
                      )}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold">
                      {selectedConversation.participant.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {selectedConversation.participant.type}
                    </p>
                  </div>
                </div>
                {getStatusBadge(selectedConversation.status)}
              </div>

              {/* Info produit */}
              <Card className="mt-3">
                <CardContent className="p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Package className="size-4 text-muted-foreground" />
                      <span className="text-sm font-medium">
                        {selectedConversation.product.image}{" "}
                        {selectedConversation.product.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin className="size-3" />
                        {selectedConversation.product.price}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="size-3" />
                        {selectedConversation.product.quantity}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {selectedConversation.messages.map((message, index) => {
                const isProducer = message.senderType === "Producteur";
                const showAvatar =
                  index === 0 ||
                  selectedConversation.messages[index - 1]?.senderId !==
                    message.senderId;

                return (
                  <div
                    key={message.id}
                    className={`flex ${isProducer ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`flex items-end gap-2 max-w-[70%] ${isProducer ? "flex-row-reverse" : ""}`}
                    >
                      {showAvatar && (
                        <Avatar className="size-8 flex-shrink-0">
                          <AvatarFallback>
                            {isProducer ? (
                              <Leaf className="size-3" />
                            ) : (
                              <User className="size-3" />
                            )}
                          </AvatarFallback>
                        </Avatar>
                      )}
                      <div>
                        {showAvatar && (
                          <p
                            className={`text-xs text-muted-foreground mb-1 ${isProducer ? "text-right" : ""}`}
                          >
                            {message.senderName}
                          </p>
                        )}
                        <div
                          className={`rounded-lg p-3 ${
                            isProducer
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted"
                          }`}
                        >
                          <p className="text-sm">{message.content}</p>
                        </div>
                        <div
                          className={`flex items-center gap-1 mt-1 ${isProducer ? "justify-end" : ""}`}
                        >
                          <span className="text-xs text-muted-foreground">
                            {formatDate(message.timestamp)}
                          </span>
                          {isProducer && message.read && (
                            <CheckCheck className="size-3 text-muted-foreground" />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Input de message */}
            <div className="p-4 border-t">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="flex gap-2"
              >
                <Input
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Écrivez votre message..."
                  className="flex-1"
                />
                <Button type="submit" disabled={!newMessage.trim()}>
                  <Send className="size-4" />
                </Button>
              </form>
            </div>
          </div>
        ) : (
          <div className="flex-1 bg-card rounded-lg border flex items-center justify-center hidden md:flex">
            <div className="text-center">
              <MessageSquare className="size-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-semibold mb-2">
                Sélectionnez une conversation
              </h3>
              <p className="text-sm text-muted-foreground">
                Choisissez une conversation dans la liste pour commencer à
                échanger
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
