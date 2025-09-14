import InputField from './InputField';

const meta = {
  title: 'Components/InputField',
  component: InputField,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['filled', 'outlined', 'ghost'],
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
    },
    type: {
      control: { type: 'select' },
      options: ['text', 'password', 'email', 'number'],
    },
  },
};

export default meta;

export const Default = {
  args: {
    placeholder: 'Enter your text',
  },
};

export const WithLabel = {
  args: {
    label: 'Email Address',
    placeholder: 'Enter your email',
    type: 'email',
  },
};

export const WithHelperText = {
  args: {
    label: 'Password',
    placeholder: 'Enter your password',
    type: 'password',
    helperText: 'Password must be at least 8 characters long',
  },
};

export const WithError = {
  args: {
    label: 'Email Address',
    placeholder: 'Enter your email',
    value: 'invalid-email',
    invalid: true,
    errorMessage: 'Please enter a valid email address',
  },
};

export const Disabled = {
  args: {
    label: 'Disabled Input',
    placeholder: 'This input is disabled',
    value: 'Disabled value',
    disabled: true,
  },
};

export const WithClearButton = {
  args: {
    label: 'Search',
    placeholder: 'Search...',
    value: 'Search term',
    showClearButton: true,
  },
};

export const WithPasswordToggle = {
  args: {
    label: 'Password',
    placeholder: 'Enter your password',
    type: 'password',
    showPasswordToggle: true,
  },
};

export const FilledVariant = {
  args: {
    label: 'Filled Input',
    placeholder: 'Enter your text',
    variant: 'filled',
  },
};

export const GhostVariant = {
  args: {
    label: 'Ghost Input',
    placeholder: 'Enter your text',
    variant: 'ghost',
  },
};

export const SmallSize = {
  args: {
    label: 'Small Input',
    placeholder: 'Enter your text',
    size: 'sm',
  },
};

export const LargeSize = {
  args: {
    label: 'Large Input',
    placeholder: 'Enter your text',
    size: 'lg',
  },
};

export const Required = {
  args: {
    label: 'Required Field',
    placeholder: 'This field is required',
    required: true,
  },
};

export const AllFeatures = {
  args: {
    label: 'Complete Input',
    placeholder: 'Enter your password',
    type: 'password',
    helperText: 'Password must be at least 8 characters',
    showClearButton: true,
    showPasswordToggle: true,
    variant: 'outlined',
    size: 'md',
    required: true,
  },
};
