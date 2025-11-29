'use client';
import Button from '@/app/elements/button/button';
import { FormProvider, useFormContext } from 'react-hook-form';
import Accordion from '@/app/reusable/accordion';
import TextTick from '@/app/reusable/text-tick';
import XMarkIcon from '@/assets/icons/close.svg';
import { Text, TextStyle } from '@/app/elements/typography/text';
import Cookies from 'js-cookie';
import RefreshIcon from '@/assets/icons/refresh.svg';
import { toast } from 'react-toastify';
import { useRedeployWebsite } from '@/api/website/redeploy';

const Website = ({
  accordionIndex,
  currentAccordionIndex,
  setCurrentAccordionIndex,
  isOpenAll,
  disabled,
}: {
  accordionIndex: number;
  currentAccordionIndex: number;
  setCurrentAccordionIndex: (id: number) => void;
  isOpenAll: boolean;
  disabled?: boolean | undefined;
}) => {
  const methods = useFormContext();
  const hasValidationErrors = Object.keys(methods.formState.errors).length > 0;
  const accessToken = Cookies.get('accessToken');
  const companyId = Cookies.get('companyId');

  const websiteUrl = `${methods.watch('websiteUrl')}${
    methods.watch('websiteUrl')?.endsWith('/') ? '' : '/'
  }`;
  const { mutateAsync: redeployWebsite, isPending: isLoading } =
    useRedeployWebsite();

  const handleRedeploy = async () => {
    try {
      const strippedUrl = websiteUrl
        .replace(/^https?:\/\//, '')
        .replace(/\/$/, '');

      if (!strippedUrl) {
        toast.error('Website URL is required');
        return;
      }

      await redeployWebsite({ name: strippedUrl });
      toast.success(
        'Website redeploy requested successfully. Please check it in 5 minutes.',
      );
    } catch (error) {
      const requestError = error as { message: string };
      toast.error(requestError.message || 'Unexpected error during redeploy');
    }
  };

  return (
    <FormProvider {...methods}>
      <Accordion
        title="Website Information"
        openToRight
        className="border-0 border-inherit"
        showWarning={hasValidationErrors}
        accordionIndex={accordionIndex}
        isOpenAll={isOpenAll}
        currentAccordionIndex={currentAccordionIndex}
        classNameForButton="items-start h-auto min-h-14 py-4"
        setCurrentAccordionIndex={setCurrentAccordionIndex}
        disabled={disabled}
      >
        {({ close }) => (
          <div className="fixed top-[45px] z-10 h-[calc(100vh-90px)] w-[477px] overflow-auto rounded-2xl border border-gray-50 bg-gray-50 p-5 shadow-lg">
            <div className="border-b-200 mb-4 flex items-center justify-between border-b pb-4">
              <TextTick
                text="Website Information"
                additionalClassName="bg-gray-50"
              />
              <Button
                variant="ghost"
                className="disclosure-close-button p-0"
                type="button"
                onClick={() => close()}
              >
                <XMarkIcon
                  aria-hidden="true"
                  className="size-6 text-gray-900"
                />
              </Button>
            </div>
            <div className="flex max-w-[550px] flex-col gap-4">
              <a
                className="flex h-10 items-center justify-center rounded-xl bg-primary-100 active:border-[1px] active:border-primary-700"
                target="_blank"
                href={`${websiteUrl}dashboard/homepage-edit?accessToken=${accessToken}&companyId=${companyId}`}
              >
                <Text
                  className="text-primary-600"
                  style={TextStyle.BodySmMedium}
                  value="Go To Website Editor"
                />
              </a>

              <Text
                style={TextStyle.BodySmMedium}
                className="text-center text-gray-400"
                value={websiteUrl}
              />

              <Button
                type="button"
                className="flex items-center justify-center gap-2"
                variant="ghost"
                onClick={handleRedeploy}
                disabled={isLoading}
              >
                <RefreshIcon />
                <Text
                  value={isLoading ? 'Redeploying...' : 'Redeploy'}
                  style={TextStyle.BodySmSemiBold}
                  className="text-primary-600"
                />
              </Button>
            </div>
          </div>
        )}
      </Accordion>
    </FormProvider>
  );
};

export default Website;
