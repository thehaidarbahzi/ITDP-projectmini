import { cache } from "react";
import { getSessionFromCookies } from "./session";
import { findUserById, toPublicUser, type PublicUser } from "./store";

export type CurrentUser = PublicUser | null;

export const getCurrentUser = cache(async (): Promise<CurrentUser> => {
  const session = await getSessionFromCookies();
  if (!session) return null;

  const user = await findUserById(session.userId);
  if (!user) return null;

  return toPublicUser(user);
});
