"use client";

import { useRouter, useSearchParams } from "next/navigation";

import { Button } from "@/components/ui/button";

export function Pagination({
  count,
  page,
  pageSize = 12
}: {
  count: number;
  page: number;
  pageSize?: number;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const totalPages = Math.max(1, Math.ceil(count / pageSize));

  const navigate = (nextPage: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(nextPage));
    router.push(`/products?${params.toString()}`);
  };

  return (
    <div className="flex items-center justify-center gap-3">
      <Button variant="outline" onClick={() => navigate(page - 1)} disabled={page <= 1}>
        Previous
      </Button>
      <span className="text-sm text-muted-foreground">
        Page {page} of {totalPages}
      </span>
      <Button variant="outline" onClick={() => navigate(page + 1)} disabled={page >= totalPages}>
        Next
      </Button>
    </div>
  );
}
