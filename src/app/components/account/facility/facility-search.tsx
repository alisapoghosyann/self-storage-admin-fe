import TextField from '@/app/elements/input/input';
import SearchIcon from '@/assets/icons/search.svg';

interface FacilitySearchProps {
  search: string;
  onSearch: (value: string) => void;
}

const FacilitySearch: React.FC<FacilitySearchProps> = ({
  search,
  onSearch,
}) => {
  return (
    <div className="relative mb-[14px]">
      <TextField
        defaultValue={search}
        id="search"
        placeholder="Search..."
        inputClassName="py-4 gap-3 text-sm/[22.4px]"
        suffixIcon={<SearchIcon />}
        onChange={(e) => onSearch(e.target.value)}
      />
    </div>
  );
};

export default FacilitySearch;
