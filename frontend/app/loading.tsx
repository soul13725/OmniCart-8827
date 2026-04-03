import { Spinner } from "@/components/ui/spinner";

export default function Loading() {
  return (
    <div className="page-shell flex min-h-[40vh] items-center justify-center">
      <Spinner />
    </div>
  );
}
