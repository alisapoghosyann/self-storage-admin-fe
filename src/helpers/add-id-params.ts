import { ReadonlyURLSearchParams } from 'next/navigation';

export const addParams = (
  id: string,
  searchParams: ReadonlyURLSearchParams,
  type = 'id',
  isAdd = false,
) => {
  const params = new URLSearchParams(searchParams.toString());
  if (isAdd) {
    params.append(type, id);
  } else {
    params.set(type, id);
  }
  const newUrl = `${window.location.pathname}?${params.toString()}`;
  window.history.pushState({}, '', newUrl);
};

export const deleteParams = () => {
  const newUrl = `${window.location.pathname}`;
  window.history.pushState({}, '', newUrl);
};
