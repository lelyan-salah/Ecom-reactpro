export const LOGIN_FORM_DEFAULT_VALUES = {
  emailOrPhone: "",
  password: "",
};

export const LOGIN_FORM_FIELDS = [
  {
    name: "emailOrPhone",
    label: "Email or Phone Number",
    rules: {
      required: "Email or Phone Number is required",
      pattern: {
        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$|^\+?[1-9]\d{1,14}$/,
        message: "Enter a valid email or phone number",
      },
    },
  },
  {
    name: "password",
    label: "Password",
    secureText: true,
    rules: {
      required: "Password is required",
      minLength: {
        value: 6,
        message: "Password must be at least 6 characters",
      },
    },
  },
];
