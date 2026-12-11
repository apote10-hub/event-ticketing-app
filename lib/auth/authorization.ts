import { redirect } from "next/navigation";
import { UserRole } from "@/generated/prisma/enums";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export type AuthorizedUser = {
  id: string;
  name: string | null;
  email: string;
  role: UserRole;
};

export async function getCurrentUser(): Promise<AuthorizedUser | null> {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return null;

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      suspendedAt: true,
    },
  });

  if (!user || user.suspendedAt) return null;

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  };
}

export async function requireUser(): Promise<AuthorizedUser> {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return user;
}

export async function requireRole(
  ...allowedRoles: UserRole[]
): Promise<AuthorizedUser> {
  const user = await requireUser();
  if (!allowedRoles.includes(user.role)) redirect("/forbidden");
  return user;
}

export async function authorizeApiRequest(
  allowedRoles?: readonly UserRole[],
): Promise<
  | { ok: true; user: AuthorizedUser }
  | { ok: false; response: Response }
> {
  const user = await getCurrentUser();
  if (!user) {
    return {
      ok: false,
      response: Response.json({ error: "Unauthorized" }, { status: 401 }),
    };
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return {
      ok: false,
      response: Response.json({ error: "Forbidden" }, { status: 403 }),
    };
  }

  return { ok: true, user };
}
