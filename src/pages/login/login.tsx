import { FC, SyntheticEvent } from 'react';
import { LoginUI } from '@ui-pages';
import { Preloader } from '@ui';
import { useDispatch, useSelector } from '@store';
import {
  loginUser,
  selectAuthError,
  selectAuthLoading
} from '@slices/userSlice';
import { useForm } from '../../hooks/useForm';

export const Login: FC = () => {
  const dispatch = useDispatch();
  const authError = useSelector(selectAuthError);
  const isAuthLoading = useSelector(selectAuthLoading);

  const { values, handleChange } = useForm({ email: '', password: '' });

  const handleSubmit = (e: SyntheticEvent) => {
    e.preventDefault();
    dispatch(loginUser({ email: values.email, password: values.password }));
  };

  if (isAuthLoading) {
    return <Preloader />;
  }

  return (
    <LoginUI
      errorText={authError || ''}
      values={values}
      handleChange={handleChange}
      handleSubmit={handleSubmit}
    />
  );
};
