import { Skeleton } from "@mui/material";

export default function SkeletonThreads() {
  return (
    <>
      <div className="areagridcontent">
        <Skeleton variant="rectangular" height={300} animation="pulse" sx={{ borderRadius: 1, margin: 1 }} />
        <Skeleton variant="rectangular" height={300} animation="pulse" sx={{ borderRadius: 1, margin: 1 }} />
        <Skeleton variant="rectangular" height={300} animation="pulse" sx={{ borderRadius: 1, margin: 1 }} />
        <Skeleton variant="rectangular" height={300} animation="pulse" sx={{ borderRadius: 1, margin: 1 }} />
      </div>
    </>
  );
}
