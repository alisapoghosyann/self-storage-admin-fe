const formatNotWholeNumbers = (value: string, max?: number) => {
  const maximal = max ? max : 100000;
  const maxLength = String(maximal).length;

  if (value == '') return '';

  const numericValue = value?.includes('.')
    ? value.split('.').map(String)
    : value;

  if (value?.includes('.')) {
    if (!isNaN(Number(value))) {
      if (Number(numericValue[0]) <= maximal && Number(numericValue[0]) > 0) {
        return (
          (Number(numericValue[0]) < maximal &&
            numericValue[1].length < 3 &&
            `${numericValue[0]}.${numericValue[1]}`) ||
          (Number(numericValue[0]) == maximal && numericValue[0])
        );
      }
    }
  } else {
    if (!isNaN(Number(value))) {
      if (Number(numericValue) > 0) {
        if (numericValue.length > maxLength || Number(numericValue) > maximal) {
          return null;
        }
        return Number(numericValue);
      }
    }
  }
};

export default formatNotWholeNumbers;
