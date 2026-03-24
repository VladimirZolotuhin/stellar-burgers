import { ChangeEvent, SyntheticEvent } from 'react';

export type FormPageUIProps<T extends Record<string, string>> = {
  errorText: string | undefined;
  values: T;
  handleChange: (event: ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: (event: SyntheticEvent) => void;
};

export type PageUIProps = FormPageUIProps<{ email: string }>;
