import { ProfileUI } from '@ui-pages';
import { Preloader } from '@ui';
import { FC, SyntheticEvent, useEffect } from 'react';
import { useDispatch, useSelector } from '@store';
import {
  selectProfileError,
  selectProfileLoading,
  selectUser,
  updateUser
} from '@slices/userSlice';
import { TRegisterData } from '@api';
import { useForm } from '../../hooks/useForm';

export const Profile: FC = () => {
  const dispatch = useDispatch();
  const user = useSelector(selectUser);
  const isProfileLoading = useSelector(selectProfileLoading);
  const profileError = useSelector(selectProfileError);

  const {
    values: formValue,
    handleChange,
    setValues
  } = useForm({
    name: '',
    email: '',
    password: ''
  });

  useEffect(() => {
    setValues({
      name: user?.name || '',
      email: user?.email || '',
      password: ''
    });
  }, [user, setValues]);

  const isFormChanged =
    formValue.name !== user?.name ||
    formValue.email !== user?.email ||
    !!formValue.password;

  const handleSubmit = (e: SyntheticEvent) => {
    e.preventDefault();

    const updatedUserData: Partial<TRegisterData> = {};

    if (formValue.name !== user?.name) {
      updatedUserData.name = formValue.name;
    }

    if (formValue.email !== user?.email) {
      updatedUserData.email = formValue.email;
    }

    if (formValue.password) {
      updatedUserData.password = formValue.password;
    }

    if (Object.keys(updatedUserData).length > 0) {
      dispatch(updateUser(updatedUserData));
    }
  };

  const handleCancel = (e: SyntheticEvent) => {
    e.preventDefault();
    setValues({
      name: user?.name || '',
      email: user?.email || '',
      password: ''
    });
  };

  if (isProfileLoading) {
    return <Preloader />;
  }

  return (
    <ProfileUI
      formValue={formValue}
      isFormChanged={isFormChanged}
      handleCancel={handleCancel}
      handleSubmit={handleSubmit}
      handleInputChange={handleChange}
      updateUserError={profileError ?? undefined}
    />
  );
};
