"use client";

import Link from "next/link";

type Props = {
  isFree: boolean;
  slug: string;
};

export default function EnrollButton({
  isFree,
  slug,
}: Props) {
  if (isFree) {
    return (
      <Link
        href={`/courses/${slug}/enroll`}
        className="flex h-14 items-center justify-center rounded-2xl bg-green-500 font-bold text-black transition hover:bg-green-400"
      >
        Enroll Free
      </Link>
    );
  }

  return (
    <Link
      href={`/cart/add/${slug}`}
      className="flex h-14 items-center justify-center rounded-2xl bg-green-500 font-bold text-black transition hover:bg-green-400"
    >
      Add To Cart
    </Link>
  );
}