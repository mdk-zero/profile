"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const onBlogHost = () => window.location.hostname.startsWith("blog.");

// Posts live at /blog/<slug> in the app. On blog.mdk0.tech the proxy serves them at
// /<slug>, so there the link drops the prefix. Server render and first paint use the
// /blog form, which the proxy redirects to the short one, so it works without JS too.
export function BlogLink({
  slug,
  ...props
}: { slug?: string } & Omit<React.ComponentProps<typeof Link>, "href">) {
  const short = useSyncExternalStore(subscribe, onBlogHost, () => false);
  const base = short ? "" : "/blog";
  const href = slug ? `${base}/${encodeURIComponent(slug)}` : base || "/";
  return <Link href={href} {...props} />;
}
