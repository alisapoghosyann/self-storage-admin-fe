import { Tab, TabGroup, TabList, TabPanel, TabPanels } from '@headlessui/react';
import Transactions from './transactions';
import Invoices from './invoices';

const categories = [
  {
    name: 'Transactions',
    content: <Transactions />,
  },
  {
    name: 'Invoices',
    content: <Invoices />,
  },
];

const TenantFinances = () => (
  <TabGroup>
    <TabList className="flex gap-4">
      {categories.map(({ name }) => (
        <Tab
          key={name}
          className="rounded-t-2xl bg-gray-100 px-6 py-3 text-base font-medium text-gray-500 outline-none data-[selected]:bg-white data-[selected]:text-lg data-[selected]:font-semibold data-[selected]:text-gray-900"
        >
          {name}
        </Tab>
      ))}
    </TabList>
    <TabPanels className="overflow-y-auto rounded-b-2xl rounded-tr-2xl bg-white">
      {categories.map(({ name, content }) => (
        <TabPanel key={name} className="rounded-xl p-3">
          {content}
        </TabPanel>
      ))}
    </TabPanels>
  </TabGroup>
);

export default TenantFinances;
