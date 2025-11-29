const SuffixFt = ({ text }: { text: string }) => {
  return (
    <div className="flex items-center justify-center pr-[6px] text-gray-500">
      <div className="mr-[22px] h-10 w-[1px] bg-gray-200"></div>
      {text}
    </div>
  );
};

export default SuffixFt;
