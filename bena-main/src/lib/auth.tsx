"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import {
  PROFILE_DASHBOARDS,
  type ProfileSlug,
} from "@/lib/dashboards";

export type AuthUser = {
  name: string;
  type: string;
  slug: ProfileSlug;
  region: string;
  phone: string;
  initials: string;
  avatarColor: string;
};

type AuthContextValue = {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (user: AuthUser, redirectTo?: string | null) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

const STORAGE_KEY = "bena.auth";

function slugFromType(type: string): ProfileSlug {
  const entry = Object.values(PROFILE_DASHBOARDS).find((d) => d.profileType === type);
  return (entry?.slug ?? "producteur") as ProfileSlug;
}

function readInitialUser(): AuthUser | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AuthUser;
    if (!parsed?.slug) return null;
    return parsed;
  } catch {
    return null;
  }
}

function persist(user: AuthUser | null) {
  try {
    if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* ignore */
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(readInitialUser);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(false);
  }, []);

  const login = (next: AuthUser, redirectTo?: string | null) => {
    persist(next);
    setUser(next);
    const target = redirectTo || `/dashboard/${next.slug}`;
    if (typeof window !== "undefined") window.location.href = target;
  };

  const logout = () => {
    persist(null);
    setUser(null);
    if (typeof window !== "undefined") window.location.href = "/";
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth doit être utilisé dans un AuthProvider");
  return ctx;
}

export function makeUser(params: {
  name: string;
  type: string;
  region?: string;
  phone?: string;
  initials?: string;
  avatarColor?: string;
}): AuthUser {
  const initials =
    params.initials ??
    params.name
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() ?? "")
      .join("");
  return {
    name: params.name,
    type: params.type,
    slug: slugFromType(params.type),
    region: params.region ?? "Ouagadougou",
    phone: params.phone ?? "70 00 00 00",
    initials,
    avatarColor: params.avatarColor ?? "bg-primary",
  };
}

type DemoAccount = {
  email: string;
  password: string;
  user: AuthUser;
};

export const DEMO_ACCOUNTS: DemoAccount[] = [
  { email: "amadou@bena.bf", password: "bena1234", user: makeUser({ name: "Amadou Traoré", type: "Producteur", region: "Ouagadougou", phone: "70 44 55 66", initials: "AT", avatarColor: "bg-amber-600" }) },
  { email: "coopespoir@bena.bf", password: "bena1234", user: makeUser({ name: "Coopérative Espoir", type: "Coopérative", region: "Plateau Central", phone: "70 11 22 33", initials: "CE", avatarColor: "bg-emerald-600" }) },
  { email: "agrifert@bena.bf", password: "bena1234", user: makeUser({ name: "AgriFert SA", type: "Fournisseur", region: "Bobo-Dioulasso", phone: "70 77 88 99", initials: "AF", avatarColor: "bg-sky-600" }) },
  { email: "banquedufaso@bena.bf", password: "bena1234", user: makeUser({ name: "Banque du Faso", type: "Banque", region: "National", phone: "70 00 11 22", initials: "BF", avatarColor: "bg-indigo-600" }) },
  { email: "transroute@bena.bf", password: "bena1234", user: makeUser({ name: "TransRoute Plus", type: "Transporteur", region: "Ouagadougou", phone: "70 33 44 55", initials: "TR", avatarColor: "bg-rose-600" }) },
  { email: "assuragri@bena.bf", password: "bena1234", user: makeUser({ name: "AssurAgri", type: "Assurance", region: "National", phone: "70 66 77 88", initials: "AA", avatarColor: "bg-teal-600" }) },
  { email: "federationriz@bena.bf", password: "bena1234", user: makeUser({ name: "Fédération Riz", type: "Organisation agricole", region: "Commune de Bama", phone: "70 99 00 11", initials: "FR", avatarColor: "bg-lime-600" }) },
  { email: "fatoukone@bena.bf", password: "bena1234", user: makeUser({ name: "Fatou Koné", type: "Agro-business", region: "Bobo-Dioulasso", phone: "70 22 33 44", initials: "FK", avatarColor: "bg-orange-600" }) },
  { email: "microcredi@bena.bf", password: "bena1234", user: makeUser({ name: "MicroCredi", type: "Microfinance", region: "Koudougou", phone: "70 55 66 77", initials: "MC", avatarColor: "bg-cyan-600" }) },
  { email: "inoussa@bena.bf", password: "bena1234", user: makeUser({ name: "Dr. Inoussa", type: "Chercheur", region: "Ouagadougou", phone: "70 88 99 00", initials: "DI", avatarColor: "bg-violet-600" }) },
  { email: "kapitalvert@bena.bf", password: "bena1234", user: makeUser({ name: "Kapital Vert", type: "Investisseur", region: "National", phone: "70 10 20 30", initials: "KV", avatarColor: "bg-fuchsia-600" }) },
  { email: "amaratraore@bena.bf", password: "bena1234", user: makeUser({ name: "Amara Traoré", type: "Étudiant", region: "Dédougou", phone: "70 40 50 60", initials: "AT", avatarColor: "bg-pink-600" }) },
  { email: "minagri@bena.bf", password: "bena1234", user: makeUser({ name: "Ministère de l'Agriculture", type: "Institution publique", region: "National", phone: "70 70 80 90", initials: "MA", avatarColor: "bg-blue-600" }) },
  { email: "terreverte@bena.bf", password: "bena1234", user: makeUser({ name: "ONG Terre Verte", type: "ONG", region: "National", phone: "70 60 70 80", initials: "TV", avatarColor: "bg-teal-600" }) },
  { email: "admin@bena.bf", password: "bena1234", user: makeUser({ name: "Administrateur BENA", type: "Administration", region: "National", phone: "70 00 00 00", initials: "AD", avatarColor: "bg-slate-700" }) },
];

export function verifyCredentials(email: string, password: string): AuthUser | null {
  const account = DEMO_ACCOUNTS.find(
    (a) => a.email.toLowerCase() === email.trim().toLowerCase() && a.password === password
  );
  return account ? account.user : null;
}

export function RequireAuth({ children }: { children: ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  // Redirection vers la connexion si la session est absente (effet de bord légitime).
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace(`/auth/connexion?redirect=${encodeURIComponent("/dashboard")}`);
    }
  }, [isLoading, isAuthenticated, router]);

  if (isLoading || !isAuthenticated) {
    return (
      <div className="grid min-h-screen place-items-center bg-muted/30">
        <div className="flex flex-col items-center gap-3 text-muted-foreground">
          <span className="size-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          <p className="text-sm">Vérification de la session…</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
