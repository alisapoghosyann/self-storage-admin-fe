export const formatDate = (inputDate: string): string => {
  const formattedDate: Date = new Date(inputDate);
  const month = formattedDate.getMonth() + 1;
  const day = formattedDate.getDate();
  const year = formattedDate.getFullYear();

  const formattedMonth = month < 10 ? `0${month}` : `${month}`;
  const formattedDay = day < 10 ? `0${day}` : `${day}`;

  return `${formattedMonth}/${formattedDay}/${year}`;
};
