import type React from "react";
import Skeleton from "react-loading-skeleton";

function SetSkeleton({
  children,
  Type,
  context = false,
  width,
  height,
}: {
  children: React.ReactNode;
  Type?: string;
  context?: boolean;
  width?: string;
  height?: string;
}) {
  if (context || !children)
    return <Skeleton width={width ?? "8rem"} height={height ?? "1em"} />;
  return (
    <>
      {Type}
      {children}
    </>
  );
}

export default SetSkeleton;
