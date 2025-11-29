const formatPhoneNumber = (value: string) => {
  const formattedNumber = value
    .replace(/\D/g, '')
    .replace(
      /^1?(\d{0,3})(\d{0,3})?(\d{0,4})?(\d{0,1})$/,
      (_, area, central, line) => {
        let formatted = '+1 ';
        if (area) formatted += `(${area}`;
        if (central) formatted += `) ${central}`;
        if (line) formatted += ` - ${line}`;

        return formatted;
      },
    );
  return formattedNumber;
};

export default formatPhoneNumber;
