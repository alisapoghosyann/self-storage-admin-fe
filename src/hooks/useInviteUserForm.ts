import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { validationSchema } from '@/app/components/users/validation';
import { useModalState } from '@/hooks/useModalState';
import { useState } from 'react';
import { useCreateUser } from '@/api/users/create';
import {
  CreateUserRequestBody,
  User,
  UserFormValues,
} from '@/types/data-types/users';
import { toast } from 'react-toastify';
import Cookies from 'js-cookie';
import { useSearchParams } from 'next/navigation';
import { useGetUsers } from '@/api/users/get-user';
import { InvalidateQueryFilters, useQueryClient } from '@tanstack/react-query';
import { useUpdateUser } from '@/api/users/update';
interface IPermission {
  name: string;
  id: number;
}

export const useInviteUserForm = ({ onCloseModal = () => {} } = {}) => {
  const searchParams = useSearchParams();
  const userId = searchParams.get('id') || '';
  const methods = useForm({
    mode: 'onBlur',
    resolver: yupResolver(validationSchema),
    defaultValues: JSON.parse(localStorage.getItem('createUserForm') || '{}'),
  });
  const { data: existingUser, isPending: isFetchingExistingUser } = useGetUsers(
    {
      id: userId,
      self: false,
      select: (data: User) => {
        const userPermissions = data.facilityList.reduce(
          (acc, facility) => {
            acc[facility.name] = facility.permissions.map((perm) => ({
              id: perm.id,
              name: perm.name,
              facilityId: facility.id,
            }));
            return acc;
          },
          {} as Record<string, IPermission[]>,
        );

        const updatedChosenPermissions = Object.entries(userPermissions).map(
          ([facility, permissions]) => ({
            facility,
            permissions,
          }),
        );

        const userFacilities = data?.facilityList?.map((facility) => ({
          id: facility.id,
          name: facility.name,
        }));
        methods.reset(data);
        methods.setValue('chosenPermissions', updatedChosenPermissions, {
          shouldValidate: true,
        });
        methods.setValue('phoneNumbers', data?.phoneNumbers || []);

        methods.setValue('chosenFacilities', userFacilities, {
          shouldValidate: true,
        });
        return data;
      },
    },
  );

  const { mutateAsync: createUser, isPending: isPendingCreateUser } =
    useCreateUser();

  const { mutateAsync: updateUser, isPending: isPendingUpdateUser } =
    useUpdateUser();
  const isPending = isPendingCreateUser || isPendingUpdateUser;

  const companyId = Cookies.get('companyId') ?? '';
  const queryClient = useQueryClient();

  const [activeDisclosurePanel, setActiveDisclosurePanel] = useState<{
    open: boolean;
    close: () => void;
    key?: number;
    index?: number;
  } | null>(null);
  const [newlyCreatedUser, setNewlyCreatedUser] =
    useState<CreateUserRequestBody | null>(null);
  const [isClosedRightSide, setIsClosedRightSide] = useState<boolean>(false);
  const { toggleModal } = useModalState();
  const {
    handleSubmit,
    formState,
    getValues,
    formState: { errors },
    watch,
  } = methods;

  const values = getValues();
  const formErrors = Object.keys(formState.errors).length === 0;
  const isFormValid = formErrors;

  const isGeneralInfoValid = ![
    'email',
    'firstName',
    'lastName',
    'jobTitle',
    'phoneNumbers',
  ].some((field) => errors[field]);
  let isFacilitiesValid: boolean = !errors.chosenFacilities;
  const isAdmin = Cookies.get('isAdmin') === 'true';
  if (userId && !isAdmin) {
    isFacilitiesValid = isFacilitiesValid;
  }

  const isPermissionsValid = !errors.chosenPermissions;
  if (values.phoneNumbers === undefined) {
    methods.setValue('phoneNumbers', [
      {
        phoneCountryCode: '1',
        phoneNumber: '',
        extension: null,
        SMSCapable: false,
      },
    ]);
  }
  const generalInformationIsCompleted =
    values.email &&
    values.firstName &&
    values.jobTitle &&
    values.phoneNumbers?.length;
  const facilitiesIsCompleted = () => {
    if (values && values.chosenFacilities) {
      if (userId) {
        return values.chosenFacilities.length > 0;
      }
      return values.chosenFacilities.length > 0;
    }
  };

  const permissionsIsCompleted = () => {
    if (!values?.chosenPermissions || values.chosenPermissions.length === 0) {
      return false;
    }
    return values.chosenPermissions.every(
      (facility: { facility: string; permissions: IPermission[] }) =>
        Array.isArray(facility.permissions) && facility.permissions.length > 0,
    );
  };

  const isAtLeastOneValueForAccordion = (index: number) => {
    if (index === 0) {
      return watch([
        'email',
        'firstName',
        'lastName',
        'jobTitle',
        'phoneNumbers',
      ]).some((value) => value !== undefined && value !== '');
    } else if (index === 1) {
      return (watch('chosenFacilities') || []).length > 0;
    } else if (index === 2) {
      return (watch('chosenPermissions') || []).length > 0;
    }
    return false;
  };

  const variantOfCheck = (index: number) => {
    if (index === 0 && generalInformationIsCompleted && isGeneralInfoValid)
      return 'checked';
    if (index === 0 && !isGeneralInfoValid) return 'error';
    if (index === 1 && facilitiesIsCompleted() && isFacilitiesValid)
      return 'checked';
    if (index === 1 && !isFacilitiesValid) return 'error';
    if (index === 2 && permissionsIsCompleted() && isPermissionsValid)
      return 'checked';
    if (index === 2 && !isPermissionsValid) return 'error';
    if (activeDisclosurePanel?.index === index) return 'active';
    return 'secondary';
  };

  const defineDisabled = (index: number) => {
    if (index === 0) return false;
    return variantOfCheck(index - 1) !== 'checked';
  };

  const defineDisableForNextButton = (index: number) => {
    if (index === 0) return !generalInformationIsCompleted;
    if (index === 1) return !facilitiesIsCompleted();
    if (index === 2) return !permissionsIsCompleted();
  };

  const handleCloseRightSide = () => {
    setActiveDisclosurePanel(null);
    setIsClosedRightSide(true);
  };

  const onSubmit = async (data: UserFormValues) => {
    if (
      isClosedRightSide &&
      isFormValid &&
      generalInformationIsCompleted &&
      facilitiesIsCompleted() &&
      permissionsIsCompleted()
    ) {
      try {
        const chosenFacilityNames = new Set(
          data.chosenFacilities.map((facility) => facility.name),
        );
        const filteredPermissions = data.chosenPermissions.filter((perm) =>
          chosenFacilityNames.has(perm.facility),
        );

        const permissions = filteredPermissions.map((perm) => ({
          facilityName: perm.facility,
          facilityId:
            Number(perm?.permissions?.find((p) => p.facilityId)?.facilityId) ||
            undefined,
          companyId: Number(companyId),
          permissions: perm.permissions?.map((p) => p.id) || [],
        }));
        const selectedFacilitiesIds = data.chosenFacilities.map(
          (facility) => facility.id,
        );

        const requestBody: CreateUserRequestBody = {
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          jobTitle: data.jobTitle,
          phone: data.phoneNumbers.map((phone) => {
            const cleanedPhoneNumber = String(phone.phoneNumber)
              .replace(/\D/g, '')
              .replace(/^1/, '');
            return {
              phoneCountryCode: Number(phone.phoneCountryCode),
              phoneNumber: Number(cleanedPhoneNumber),
              extension: Number(phone.extension) || 1,
              SMSCapable: phone.SMSCapable,
            };
          }),
          permissions,
        };

        if (userId) {
          const formData = new FormData();

          Object.entries(requestBody).forEach(([key, value]) => {
            if (value !== null && value !== undefined && value !== 0) {
              if (typeof value === 'object') {
                formData.append(key, JSON.stringify(value));
              } else {
                formData.append(key, String(value));
              }
            }
          });

          await updateUser({
            id: userId,
            data: formData as unknown as CreateUserRequestBody,
          });
          toast.success('User updated successfully');
        } else {
          requestBody.companyId = Number(companyId);
          const response = await createUser({
            data: requestBody as unknown as CreateUserRequestBody,
            facilityIds: selectedFacilitiesIds,
          });
          toast.success('User created successfully');
          setNewlyCreatedUser(response);
        }

        localStorage.removeItem('createUserForm');
        methods.reset();
        onCloseModal();
        await queryClient.invalidateQueries([
          'users',
        ] as InvalidateQueryFilters);
      } catch (err) {
        if (err instanceof Error) {
          toast.error(err.message);
        } else {
          toast.error('An unexpected error occurred. Please try again.');
        }
      }
    }
  };

  return {
    methods,
    activeDisclosurePanel,
    setActiveDisclosurePanel,
    isClosedRightSide,
    setIsClosedRightSide,
    toggleModal,
    handleSubmit,
    onSubmit,
    isFormValid,
    variantOfCheck,
    defineDisabled,
    isAtLeastOneValueForAccordion,
    handleCloseRightSide,
    isPending,
    watch,
    data: newlyCreatedUser || existingUser,
    userId,
    isFetchingExistingUser,
    defineDisableForNextButton,
  };
};
