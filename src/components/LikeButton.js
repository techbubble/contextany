"use client";

import { useState, useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import { toggleLikeAction } from "@/app/library-actions";
import { HeartIcon } from "./Icons";

export default function LikeButton({ itemKey, count: initialCount, liked: initialLiked, className = "" }) {
  const [liked, setLiked] = useState(initialLiked);
  const [count, setCount] = useState(initialCount);
  const [, startTransition] = useTransition();
  const router = useRouter();
  const pathname = usePathname();

  function onClick(e) {
    e.preventDefault();
    e.stopPropagation();
    // Optimistic toggle, reconciled with the server's count.
    setLiked(!liked);
    setCount(count + (liked ? -1 : 1));
    startTransition(async () => {
      const res = await toggleLikeAction(itemKey);
      if (res.login) {
        setLiked(liked);
        setCount(count);
        router.push(`/login?next=${encodeURIComponent(pathname)}`);
      } else if (res.error) {
        setLiked(liked);
        setCount(count);
      } else {
        setLiked(res.liked);
        setCount(res.count);
      }
    });
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={`btn btn-link btn-sm p-0 text-decoration-none position-relative ${liked ? "text-danger" : "text-secondary"} ${className}`}
      style={{ zIndex: 2 }}
      aria-pressed={liked}
      aria-label={liked ? "Unlike" : "Like"}
      title={liked ? "Unlike" : "Like"}
    >
      <HeartIcon filled={liked} /> {count}
    </button>
  );
}
