'use client';
import { useState } from 'react';
import Image from 'next/image';
import ProfileAvatar from '@/assets/images/profile-avatar.png';
import VerticalActionIcon from '@/assets/icons/vertical-dots.svg';
import VerticalWhiteIcon from '@/assets/icons/vertical-white-dots.svg';
import Dropdown from '@/app/reusable/popover/dropdown';
import FileUpload from '@/app/reusable/file/file-upload';
import EditFile from './edit';
import { Text, TextStyle } from '@/app/elements/typography/text';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { validationSchema } from './validation';

import Drawner from '@/app/reusable/drawner/drawner';
import { useModalState } from '@/hooks/useModalState';
const User = () => {
  const methods = useForm({
    resolver: yupResolver(validationSchema),
    mode: 'onBlur',
  });
  const { modalState, toggleModal } = useModalState();
  const [avatarUrl, setAvatarUrl] = useState<string>(ProfileAvatar.src);

  const handleAvatarUpload = (url: string) => {
    setAvatarUrl(url);
    toggleModal('upload', false);
  };

  const onSubmit = () => {};
  const selectItems: { [key: string]: { onClick: () => void } } = {
    Upload: {
      onClick: () => {
        toggleModal('upload', true);
      },
    },
    Edit: {
      onClick: () => {
        toggleModal('edit', true);
      },
    },
    Delete: { onClick: () => {} },
  };

  const items = [{ title: 'Upload' }, { title: 'Edit' }, { title: 'Delete' }];

  return (
    <div className="inline-block">
      <form
        onSubmit={methods.handleSubmit(onSubmit)}
        className="flex h-full flex-col justify-between gap-7"
      ></form>
      <Text
        style={TextStyle.BodyBaseLargeMedium}
        className="text-gray-900"
        value="Personal Information"
      />
      <div className="relative mb-11 mt-7 flex h-max w-max items-end justify-end">
        <Image
          src={avatarUrl}
          alt="Profile Image"
          width={146}
          height={146}
          className="h-36 w-36 rounded-full object-cover"
        />
        <Dropdown
          btnClassName="absolute bottom-0 right-0 flex rounded-full border-white border-2 hover:bg-primary-600 hover:rounded-full group"
          onClick={(title) => selectItems[title].onClick()}
          items={items}
          poper={
            <div className="flex items-center justify-center rounded-full border border-primary-600 bg-white p-3 group-hover:border-transparent group-hover:bg-primary-600">
              <VerticalWhiteIcon className="hidden group-hover:block" />
              <VerticalActionIcon className="block group-hover:hidden" />
            </div>
          }
        />
      </div>
      <Drawner
        type="modal"
        value="Upload Profile Picture"
        onClose={() => toggleModal('upload', false)}
        isOpen={modalState.upload}
        className="w-[525px]"
      >
        <Controller
          name="profileLogo"
          control={methods.control}
          render={({ field }) => (
            <FileUpload
              onUpload={handleAvatarUpload}
              placeholder="Select a file or drag and drop here"
              profile={true}
              acceptedTypes={{
                'image/jpeg': [],
                'image/png': [],
                'image/svg+xml': [],
              }}
              maxFiles={1}
              onFilesChange={(file) => field.onChange(file)}
            />
          )}
        />
        {methods.formState.errors.profileLogo?.message && (
          <Text
            style={TextStyle.BodySmallRegular}
            value={methods.formState.errors.profileLogo.message}
            className="text-red-600"
          />
        )}
      </Drawner>
      <Drawner
        type="modal"
        value="Edit Profile Picture"
        onClose={() => toggleModal('edit', false)}
        isOpen={modalState.edit}
        className="w-[525px]"
      >
        <EditFile />
      </Drawner>
    </div>
  );
};

export default User;
