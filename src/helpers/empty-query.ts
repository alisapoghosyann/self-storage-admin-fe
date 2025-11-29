import { ReadonlyURLSearchParams } from 'next/navigation';

export const closeDrawner = ({
  searchParams,
  param = 'id',
}: {
  searchParams: ReadonlyURLSearchParams;
  param?: string | string[];
}) => {
  const params = new URLSearchParams(searchParams.toString());

  if (Array.isArray(param)) {
    param.forEach((p) => params.delete(p));
  } else if (param) {
    params.delete(param);
  }

  const newQuery = params.toString();
  const newUrl = newQuery
    ? `${window.location.pathname}?${newQuery}`
    : window.location.pathname;

  window.history.replaceState({}, '', newUrl);
};
