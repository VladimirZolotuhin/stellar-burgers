import { FormPageUIProps } from '../common-type';

export type LoginUIProps = FormPageUIProps<{
  email: string;
  password: string;
}>;
