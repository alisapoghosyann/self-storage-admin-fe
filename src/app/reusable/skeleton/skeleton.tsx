const Skeleton = () => {
  return (
    <div className="flex items-center justify-center">
      <div role="status" className="w-full animate-pulse">
        <div className="mb-4 h-[64px] rounded-xl bg-gray-200"></div>
        <div className="mb-2.5 h-[64px] rounded-xl bg-gray-200"></div>
        <div className="mb-2.5 h-[64px] rounded-xl bg-gray-200"></div>
        <div className="mb-2.5 h-[64px] rounded-xl bg-gray-200"></div>
        <div className="mb-2.5 h-[64px] rounded-xl bg-gray-200"></div>
        <div className="h-[64px] rounded-xl bg-gray-200"></div>
        <span className="sr-only">Loading...</span>
      </div>
    </div>
  );
};

export default Skeleton;
