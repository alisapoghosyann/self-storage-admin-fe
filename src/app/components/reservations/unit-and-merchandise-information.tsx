import Button from '@/app/elements/button/button';
import TextField from '@/app/elements/input/input';
import SearchIcon from '@/assets/icons/search.svg';
import FilterIcon from '@/assets/icons/filter.svg';

const UnitAndMerchandiseInformation = () => {
  return (
    <div className="flex flex-col space-y-4">
      <div className="flex items-end justify-between">
        <TextField
          id="search"
          label="Search"
          suffixIcon={<SearchIcon />}
          suffixIconClassName="w-6 h-6"
          className="w-[354px]"
          placeholder="Search Unit ID, package name, type name, amenitites, unit sizes..."
        />
        <Button className="h-14 px-0 py-0" variant="secondary">
          <FilterIcon className />
        </Button>
      </div>
    </div>
  );
};

export default UnitAndMerchandiseInformation;
