const Note = ({
  page,
  name,
  short,
}: {
  page: string;
  name: string;
  short?: boolean;
}) => {
  return (
    <div className="max-w-[485px] rounded-xl border border-primary-200 bg-primary-50 p-4">
      <span className="text-sm text-gray-600">
        <span className="font-semibold">Note: </span>
        <span>This {page} will belong to </span>
        <span className="font-semibold">{name} </span>
        {short ? (
          <span> facility.</span>
        ) : (
          <span>
            facility. To choose an other facility, update facility selection on
            the left side panel.
          </span>
        )}
      </span>
    </div>
  );
};

export default Note;
