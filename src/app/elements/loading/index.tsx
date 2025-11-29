import { twMerge } from 'tailwind-merge';

const Loading = ({
  status = 'none',
}: {
  status?: 'none' | 'loading' | 'success' | 'error';
}) => {
  const isLoading = status === 'loading';

  return (
    <div
      className={twMerge(
        'relative h-3 w-[124px] overflow-hidden rounded-2xl',
        status == 'success'
          ? 'bg-primary-400'
          : status === 'error'
            ? 'bg-red-500'
            : 'bg-primary-100',
      )}
    >
      {isLoading ? (
        <div className="absolute h-3 w-10 animate-loading rounded-2xl bg-primary-400 transition-transform duration-500 ease-in-out" />
      ) : null}
    </div>
  );
};

export default Loading;
