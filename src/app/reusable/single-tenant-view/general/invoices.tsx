import { Text, TextStyle } from '@/app/elements/typography/text';
import FileIcon from '@/assets/icons/file-text.svg';
import DownloadIcon from '@/assets/icons/download.svg';
import { useGetInvoiceByTenantId } from '@/api/invoice/getByTenantId';
import { useSearchParams } from 'next/navigation';
import Spinner from '../../spinner';

const SingleInvoice = ({
  name,
  size,
  url,
}: {
  name: string;
  size?: string;
  url?: string | null;
}) => (
  <div className="flex h-[58px] w-full items-center justify-between gap-2 rounded-2xl bg-primary-50 px-3">
    <div className="flex items-center gap-2">
      <div className="flex size-[42px] items-center justify-center rounded-2xl bg-white">
        <FileIcon />
      </div>
      <div className="flex flex-col">
        <Text
          className="text-gray-900"
          style={TextStyle.BodySmallSemiBold}
          value={name}
        />
        {size && (
          <Text
            className="text-gray-500"
            style={TextStyle.BodySmallRegular}
            value={size}
          />
        )}
      </div>
    </div>
    {url && (
      <a href={url} download className="cursor-pointer">
        <DownloadIcon />
      </a>
    )}
  </div>
);

const Invoices = () => {
  const searchParams = useSearchParams();
  const tenantId = searchParams.get('id');
  const { data, isLoading, isError } = useGetInvoiceByTenantId(tenantId || '');

  return (
    <div className="gap flex h-[calc(100vh-570px)] flex-col gap-2.5">
      {isLoading && (
        <div className="flex items-center justify-center py-10">
          <Spinner />
        </div>
      )}
      {isError && (
        <Text
          value="Failed to load invoices."
          className="text-red-600"
          style={TextStyle.BodyBaseLargeSemibold}
        />
      )}
      {!isLoading && !data?.length && !isError && (
        <Text
          value="No invoices"
          className="text-gray-500"
          style={TextStyle.BodyBaseLargeSemibold}
        />
      )}
      <div className="flex flex-col gap-2">
        {data?.map((invoice, idx) => (
          <SingleInvoice
            key={idx}
            name={`${invoice?.invoiceNumber}.pdf`}
            size={invoice?.invoicePdfUrl ? 'Unknown size' : undefined}
            url={invoice?.invoicePdfUrl}
          />
        ))}
      </div>
    </div>
  );
};

export default Invoices;
