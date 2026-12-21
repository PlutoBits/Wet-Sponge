import type React from "react";
import Skeleton from "react-loading-skeleton";

function SetSkeleton({
  children,
  Type,
  context = false,
}: {
  children: React.ReactNode;
  Type?: string;
  context?: boolean;
}) {
  if (context || !children) return <Skeleton width="8rem" height="1em" />;
  return (
    <>
      {Type}
      {children}
    </>
  );
}

export default SetSkeleton;
