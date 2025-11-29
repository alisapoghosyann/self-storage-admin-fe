'use client';
import React from 'react';
import Button from '@/app/elements/button/button';
import CircularCropEffect from './crop';

const EditFile = () => {
  return (
    <>
      <div className="h-56 w-full rounded-[10px]">
        <CircularCropEffect />
      </div>
      <div className="mt-4 flex items-center justify-end gap-2">
        <Button
          variant="secondary"
          type="button"
          className="h-12 w-[100px] opacity-100"
        >
          Cancel
        </Button>
        <Button type="button" variant="primary" className="h-12 w-[100px]">
          Update
        </Button>
      </div>
    </>
  );
};

export default EditFile;
