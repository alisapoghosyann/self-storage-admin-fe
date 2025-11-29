import { useDropzone } from 'react-dropzone';
import { useMemo, useRef } from 'react';
import Button from '@/app/elements/button/button';
import { Text, TextStyle } from '@/app/elements/typography/text';
import DragAreaIcon from '@/assets/icons/drag-area.svg';
import { twMerge } from 'tailwind-merge';
import Image from 'next/image';
import CloseIcon from '@/assets/icons/close-icon.svg';

export interface FileUploadProps {
  acceptedTypes?: { [key: string]: string[] };
  maxFiles?: number;
  label?: string;
  onFilesChange?: (files: File[]) => void;
  onUpload?: (url: string) => void;
  value?: string;
  placeholder?: string;
  profile?: boolean;
  className?: string;
  files?: File[] | null;
  currentImageUrl?: string;
  isRequired?: boolean;
  customText?: string;
  containerClassName?: string;
}

const FileUpload = ({
  acceptedTypes = { 'image/*': [] },
  maxFiles = 1,
  onFilesChange = () => {},
  value = 'Facility Logo',
  placeholder = 'Insert Logo',
  profile = false,
  className,
  files,
  currentImageUrl,
  isRequired,
  customText,
  containerClassName,
}: FileUploadProps) => {
  const onDrop = (acceptedFiles: File[]) => {
    onFilesChange(acceptedFiles.slice(0, maxFiles));
  };

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleReplaceClick = () => {
    fileInputRef.current?.click();
  };

  const handleRemove = () => {
    fileInputRef.current!.value = '';
    onFilesChange([]);
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: acceptedTypes,
    disabled: !!files && files.length > 0,
  });

  const imageURL = useMemo(() => {
    if (Array.isArray(files) && files.length > 0) {
      return URL.createObjectURL(files[0]);
    }
    return currentImageUrl || '';
  }, [files, currentImageUrl]);

  return (
    <div className={twMerge('space-y-2', containerClassName)}>
      {!profile && (
        <div className="flex items-center gap-1">
          <Text
            style={TextStyle.BodySmMedium}
            value={value}
            className="text-gray-600"
          />
          {isRequired ? <span className="text-red-600">*</span> : null}
        </div>
      )}
      <div
        {...(files && files.length > 0 ? {} : getRootProps())}
        className={twMerge(
          'relative h-full w-full rounded-[10px] border-2 border-dashed text-center',
          isDragActive ? 'bg-primary-50' : 'bg-white',
          className,
        )}
      >
        <label
          htmlFor="file"
          className={twMerge(
            'absolute left-0 z-10 h-full w-full opacity-0',
            files && files.length > 0 ? 'cursor-not-allowed' : 'cursor-pointer',
          )}
        ></label>
        <input
          {...getInputProps()}
          type="file"
          ref={fileInputRef}
          id="file"
          onChange={(e) => {
            const newFiles = [...(e.target.files ?? [])];
            if (newFiles.length === 0) {
              return;
            }
            if (
              (!newFiles || (!!newFiles && !newFiles.length)) &&
              files &&
              files.length > 0
            ) {
              handleRemove();
            } else if (newFiles && newFiles.length && files && files.length) {
              onFilesChange(newFiles);
            }
            getInputProps().onChange?.(e);
          }}
        />
        {(files && files.length > 0 && files[0] instanceof File) ||
        currentImageUrl ? (
          <div className="flex h-full w-full">
            <Image
              src={imageURL}
              alt={'Uploaded Image'}
              className="pointer-events-none m-auto h-full w-auto flex-1 rounded-md object-contain"
              width={430}
              height={200}
            />
            <Button
              variant="ghost"
              className="absolute right-0 top-0 z-10 me-2 mt-2 p-0"
              type="button"
              onClick={handleRemove}
            >
              <CloseIcon />
            </Button>
          </div>
        ) : (
          <div className={twMerge('p-6', profile && 'py-11')}>
            <div className="flex flex-col items-center justify-center gap-2">
              <DragAreaIcon />
              <Text
                style={TextStyle.BodySmMedium}
                className="text-gray-900"
                value={placeholder}
              />
              <Text
                style={TextStyle.BodySmallRegular}
                className="text-gray-400"
                value={profile ? '' : customText ? customText : 'JPG, PNG, SVG'}
              />
            </div>
            <Text
              style={TextStyle.BodySmallRegular}
              className={twMerge('text-gray-400', profile && 'mb-6')}
              value={
                profile
                  ? 'JPG, PNG or PDF, file size no more than 10MB'
                  : 'file size no more than 5MB'
              }
            />
            {profile && (
              <Button
                variant="secondary"
                type="button"
                disabled={!files?.length}
                className="h-12 w-[118px] text-primary-600 opacity-100"
              >
                Select file
              </Button>
            )}
          </div>
        )}
      </div>

      <div
        className={twMerge('flex items-center gap-2', profile && 'justify-end')}
      >
        {!profile ? (
          <>
            {!files || files.length === 0 ? (
              <Button
                type="button"
                variant="upload"
                onClick={handleReplaceClick}
                className="mt-1 h-10 w-full px-4 py-2"
              >
                Upload
              </Button>
            ) : (
              <Button
                type="button"
                variant="upload"
                onClick={handleReplaceClick}
                className="h-10 w-full px-4 py-[8px]"
              >
                Update
              </Button>
            )}
          </>
        ) : (
          <>
            <Button
              variant="secondary"
              type="button"
              onClick={handleRemove}
              disabled={!files?.length}
              className="h-12 w-[100px] opacity-100"
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="upload"
              onClick={handleReplaceClick}
              disabled={!files?.length}
              className="h-12 w-[100px]"
            >
              Upload
            </Button>
          </>
        )}
      </div>
    </div>
  );
};

export default FileUpload;
