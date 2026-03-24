import { FormPageUIProps } from '../common-type';

export type ResetPasswordUIProps = FormPageUIProps<{
  password: string;
  token: string;
}>;
