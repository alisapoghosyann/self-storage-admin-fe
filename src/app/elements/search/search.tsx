import React, { ChangeEvent, useCallback, Suspense, useRef } from 'react';
import TextField from '../input/input';
import SearchIcon from '@/assets/icons/search.svg';
import { useRouter, useSearchParams } from 'next/navigation';
import Spinner from '@/app/reusable/spinner';

const SearchInput = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const search = searchParams.get('search') || '';
  const debounceTimeout = useRef<NodeJS.Timeout | null>(null);

  const handleChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const value = event.target.value;

      if (debounceTimeout.current) {
        clearTimeout(debounceTimeout.current);
      }

      debounceTimeout.current = setTimeout(() => {
        const params = new URLSearchParams(searchParams.toString());

        if (value) {
          params.set('search', value);
        } else {
          params.delete('search');
        }

        router.replace(`?${params.toString()}`);
      }, 1000);
    },
    [router, searchParams],
  );

  return (
    <div>
      <TextField
        defaultValue={search}
        onChange={handleChange}
        id="search"
        placeholder="Search..."
        inputClassName="py-2 max-w-[143px] w-max duration-100 outline-none transition-width focus:max-w-[263px] mr-4 gap-3 text-sm/[22.4px]"
        prefixIcon={<SearchIcon />}
      />
    </div>
  );
};

const Search = () => {
  return (
    <Suspense fallback={<Spinner />}>
      <SearchInput />
    </Suspense>
  );
};

export default Search;
