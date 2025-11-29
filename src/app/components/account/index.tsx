import TextField from '@/app/elements/input/input';
import SearchIcon from '@/assets/icons/search.svg';

const Account = () => {
  return (
    <div className="flex items-center gap-6">
      <TextField
        prefixIcon={<SearchIcon />}
        placeholder="Search anything..."
        id="header-search"
        inputClassName="py-3 text-sm/[22.4px]"
      />
    </div>
  );
};

export default Account;
