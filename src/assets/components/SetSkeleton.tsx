import Skeleton from "react-loading-skeleton";

function SetSkeleton({
  Text,
  Type,
  context = false,
}: {
  Text: string;
  Type?: string;
  context?: boolean;
}) {
  if (context) return <Skeleton />;
  if (!Text) return <Skeleton />;
  return <>{Type ? `${Type}${Text}` : Text}</>;
}

export default SetSkeleton;
