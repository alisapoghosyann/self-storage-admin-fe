const checkEmailValidation = (value: string): boolean => {
  const regex =
    /^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/;
  const result = regex.test(value);
  return result;
};

export default checkEmailValidation;
