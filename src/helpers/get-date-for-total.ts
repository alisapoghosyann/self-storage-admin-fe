const getDateForTotal = (date: string) => {
  const newDate = new Date(date);
  const year = newDate.getFullYear();
  const month = newDate.getMonth();
  const day = newDate.getDate();
  const lastDay = new Date(year, month == 11 ? 0 : month + 1, 0).getDate();
  const monthName = newDate.toLocaleString('en-US', { month: 'short' });

  return `(${day}-${lastDay} ${monthName})`;
};

export { getDateForTotal };
