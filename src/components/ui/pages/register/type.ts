import { FormPageUIProps } from '../common-type';

export type RegisterUIProps = FormPageUIProps<{
  name: string;
  email: string;
  password: string;
}>;
