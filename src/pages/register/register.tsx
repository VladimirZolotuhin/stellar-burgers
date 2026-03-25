import { FC, SyntheticEvent } from 'react';
import { RegisterUI } from '@ui-pages';
import { Preloader } from '@ui';
import { useDispatch, useSelector } from '@store';
import {
  registerUser,
  selectAuthError,
  selectAuthLoading
} from '@slices/userSlice';
import { useForm } from '../../hooks/useForm';

export const Register: FC = () => {
  const dispatch = useDispatch();
  const authError = useSelector(selectAuthError);
  const isAuthLoading = useSelector(selectAuthLoading);

  const { values, handleChange } = useForm({
    name: '',
    email: '',
    password: ''
  });

  const handleSubmit = (e: SyntheticEvent) => {
    e.preventDefault();
    dispatch(
      registerUser({
        email: values.email,
        name: values.name,
        password: values.password
      })
    );
  };

  if (isAuthLoading) {
    return <Preloader />;
  }

  return (
    <RegisterUI
      errorText={authError || ''}
      values={values}
      handleChange={handleChange}
      handleSubmit={handleSubmit}
    />
  );
};
