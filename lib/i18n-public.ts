import type { getMessages } from "next-intl/server";

// Texts only signed-in areas use. They are about half of all messages, so the
// public pages don't send them; components/AllMessages.tsx adds them back there.
const PRIVATE_NAMESPACES = ["dashboard", "connections", "posts", "messages", "notifications", "whish"];

type Messages = Awaited<ReturnType<typeof getMessages>>;

export function publicMessages(messages: Messages): Messages {
  return Object.fromEntries(Object.entries(messages).filter(([key]) => !PRIVATE_NAMESPACES.includes(key)));
}
