import { createServerClient } from "@supabase/ssr";
import type { NextApiRequest } from "next";
import type { ServerResponse } from "node:http";
import { serialize } from "cookie";
import { getSupabaseConfig } from "@/lib/supabase/config";

type ResponseCookies = Pick<ServerResponse, "getHeader" | "setHeader">;

export function createPagesServerClient(
  request: Pick<NextApiRequest, "cookies">,
  response: ResponseCookies,
) {
  const { url, key } = getSupabaseConfig();

  return createServerClient(url, key, {
    cookieOptions: { secure: process.env.NODE_ENV === "production" },
    cookies: {
      getAll() {
        return Object.entries(request.cookies).flatMap(([name, value]) =>
          value === undefined ? [] : [{ name, value }],
        );
      },
      setAll(cookiesToSet) {
        const currentHeader = response.getHeader("Set-Cookie");
        const currentCookies = Array.isArray(currentHeader)
          ? currentHeader.map(String)
          : currentHeader
            ? [String(currentHeader)]
            : [];

        response.setHeader("Set-Cookie", [
          ...currentCookies,
          ...cookiesToSet.map(({ name, value, options }) =>
            serialize(name, value, options),
          ),
        ]);
      },
    },
  });
}
