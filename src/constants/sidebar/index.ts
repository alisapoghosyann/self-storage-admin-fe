import ActiveDashboardIcon from '@/assets/icons/layout-grid-active.svg';
import DashboardIcon from '@/assets/icons/layout-grid.svg';
import ActiveUsersIcon from '@/assets/icons/users-active.svg';
import UsersIcon from '@/assets/icons/users.svg';
import SettingsIcon from '@/assets/icons/settings.svg';
import SettingsActiveIcon from '@/assets/icons/settings-active.svg';
import BoxIcon from '@/assets/icons/box.svg';
import BoxActiveIcon from '@/assets/icons/box-active.svg';

export const SIDEBAR_LINKS = [
  {
    title: 'Dashboard',
    path: '/dashboard',
    Icon: DashboardIcon,
    ActiveIcon: ActiveDashboardIcon,
    backendKey: 'Dashboard',
  },
  {
    title: 'Units',
    Icon: BoxIcon,
    ActiveIcon: BoxActiveIcon,
    backendKey: 'Unit',
    sublinks: [
      { title: 'Units', path: '/dashboard/units', backendKey: 'Unit' },

      {
        title: 'Storage Unit Packages',
        path: '/dashboard/packages',
        backendKey: 'Package',
      },
      {
        title: 'Pricing Groups',
        path: '/dashboard/pricing',
        backendKey: 'Pricing',
      },
    ],
  },
  {
    title: 'Tenants',
    Icon: UsersIcon,
    ActiveIcon: ActiveUsersIcon,
    backendKey: 'Tenant',
    sublinks: [
      {
        title: 'Leads',
        backendKey: 'Tenants',
        sublinkChild: [
          {
            title: 'New Leads',
            path: '/dashboard/new-leads',
            backendKey: 'Tenant',
          },
          {
            title: 'New Leads From Tenants',
            path: '/dashboard/new-leads-from-tenants',
            backendKey: 'Tenant',
          },
        ],
      },
      {
        title: 'Tenants',
        path: '/dashboard/tenants',
        backendKey: 'Tenant',
      },
    ],
  },
  {
    title: 'Settings',
    Icon: SettingsIcon,
    ActiveIcon: SettingsActiveIcon,
    backendKey: 'Settings',
    sublinks: [
      {
        title: 'Accounting',
        backendKey: 'Tenant',
        sublinkChild: [
          {
            title: 'Transactions',
            path: '/dashboard/transactions',
            backendKey: 'Tenant',
          },
          {
            title: 'Payment Dues',
            path: '/dashboard/payment-dues',
            backendKey: 'Tenant',
          },
        ],
      },
      {
        title: 'Facilities',
        backendKey: 'Facilities',
        sublinkChild: [
          {
            title: 'Facilities',
            path: '/dashboard/facilities',
            backendKey: 'Facility',
          },
          {
            title: 'Website Management',
            path: '/dashboard/website',
            backendKey: 'Website',
          },
          {
            title: 'Merchandise',
            path: '/dashboard/merchandise',
            backendKey: 'Merchandise',
          },
          {
            title: 'Insurance',
            path: '/dashboard/insurances',
            backendKey: 'Insurance',
          },
          {
            title: 'Company Settings',
            path: '/dashboard/company-settings',
            backendKey: 'CompanySettings',
          },

          {
            title: 'Insurance Policy',
            path: '/dashboard/insurances-policy',
            backendKey: 'Insurance Policy',
          },
        ],
      },
      {
        title: 'Users',
        backendKey: 'Users',
        sublinkChild: [
          {
            title: 'Users',
            path: '/dashboard/users',
            backendKey: 'Rental',
          },
          {
            title: 'Permissions',
            path: '/dashboard/permissions',
            backendKey: 'Permissions',
          },
        ],
      },
      {
        title: 'Units',
        backendKey: 'Unit',
        sublinkChild: [
          {
            title: 'Filters',
            path: '/dashboard/filters',
            backendKey: 'Filters',
          },
          {
            title: 'Unit Sizes',
            path: '/dashboard/unit-sizes',
            backendKey: 'Unit Size',
          },
          {
            title: 'Dimensions',
            path: '/dashboard/dimensions',
            backendKey: 'Unit Dimensions',
          },
        ],
      },
      {
        title: 'Templates',
        path: '/dashboard/templates',
        backendKey: 'Template',
      },
      {
        title: 'Fees',
        path: '/dashboard/fees',
        backendKey: 'Fees',
      },
      {
        title: 'Taxes',
        path: '/dashboard/taxes',
        backendKey: 'Taxes',
      },
    ],
  },
];
