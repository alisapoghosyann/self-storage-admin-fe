'use client';

import Drawner from '@/app/reusable/drawner/drawner';
import { DrawnersProps } from '@/types/data-types/unit-sizes';
import TransactionsFiltersForm from '@/app/reusable/filters/transactions-filter';

const TransactionDrawners = ({ modalState, toggleModal }: DrawnersProps) => {
  return (
    <>
      <Drawner
        type="drawer"
        value="Filters"
        onClose={() => toggleModal('filter', false)}
        isOpen={modalState.filter}
        className="!mt-0 flex min-w-[360px] max-w-[360px] flex-col justify-between"
        headerClassName="hidden"
        classNameForTransitionChild="p-0"
      >
        <TransactionsFiltersForm
          titleClassName="bg-blue-sky-dark"
          titleTextClassName="text-white"
          onClose={() => toggleModal('filter', false)}
        />
      </Drawner>
    </>
  );
};

export default TransactionDrawners;
