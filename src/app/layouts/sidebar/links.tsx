'use client';
import { Text, TextStyle } from '@/app/elements/typography/text';
import { SIDEBAR_LINKS } from '@/constants/sidebar';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import ArrowDown from '@/assets/icons/chevron-bottom.svg';
import { twMerge } from 'tailwind-merge';
import { toast } from 'react-toastify';
import { useGetFacilities } from '@/api/indexed-db/facilities';
import { useAvailablePermissions } from '@/api/permissions/available';
import Cookies from 'js-cookie';
import Dropdown from '@/app/reusable/popover/dropdown';

type SidebarLink = {
  title: string;
  path?: string;
  backendKey?: string;
  Icon?: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  sublinks?: SidebarLink[];
  sublinkChild?: SidebarLink[];
};

const SidebarLinks = () => {
  const pathname = usePathname();
  const router = useRouter();
  const [openSections, setOpenSections] = useState<string>('');
  const { data: facilities } = useGetFacilities() || [];
  const tabs = facilities?.flatMap(({ id }) => String(id)) || [];
  const [openChildSections, setOpenChildSection] = useState('');
  const { data: availablePermissions } = useAvailablePermissions({
    facility: tabs,
  });
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);

  useEffect(() => {
    setIsAdmin(Cookies.get('isAdmin') === 'true');
  }, []);
  useEffect(() => {
    if (!isAdmin && pathname !== '/dashboard' && availablePermissions) {
      let activeLink = SIDEBAR_LINKS.find((elem) =>
        isLinkActive(elem?.path),
      ) as SidebarLink;

      if (!activeLink) {
        SIDEBAR_LINKS.forEach((elem) => {
          const sublink = elem.sublinks?.find((item) =>
            isLinkActive(item?.path),
          );
          if (sublink) {
            activeLink = sublink;
          }
        });
      }

      if (!hasPermission(activeLink?.backendKey)) {
        toast.error('Insufficient Permission');
        router.push('/dashboard');
      }
    }
  }, [pathname, router, availablePermissions, isAdmin]);

  const hasPermission = (backendKey: string | undefined): boolean => {
    if (!backendKey || !availablePermissions) return false;

    return availablePermissions.some(
      (perm) => backendKey.toLowerCase() == perm.toLowerCase(),
    );
  };

  const toggleSection = (title: string) => {
    setOpenSections((prev) => (prev === title ? '' : title));
  };

  const isLinkActive = (path: string | undefined) => pathname === path;

  const hasActiveChild = (link: SidebarLink): boolean => {
    if (!link.sublinks) return false;
    const sublinks = link.sublinks.some(
      (sub) => isLinkActive(sub.path) || hasActiveChild(sub),
    );
    const elements = link.sublinks
      .filter((sub) => Object.hasOwn(sub, 'sublinkChild'))
      .flatMap((sub) => sub?.sublinkChild as SidebarLink[]);
    const sublinkChilds = elements?.some(
      (sub) => isLinkActive(sub.path) || hasActiveChild(sub),
    );

    if (sublinks || sublinkChilds) return true;
    return false;
  };

  const checkPermissoinSublinks = (link: SidebarLink[]) => {
    return !link?.find(({ backendKey }) => hasPermission(backendKey));
  };

  const renderLinks = (links: SidebarLink[], isNested: boolean = false) => {
    return links.map(
      ({ title, path, Icon, sublinks, backendKey, sublinkChild }, idx) => {
        if (!isAdmin) {
          const includesLink = hasPermission(backendKey);
          if (path && !includesLink) return null;

          if (sublinks) {
            const hasSublinkChilds = sublinks.filter((sub) => sub.sublinkChild);
            const childs = hasSublinkChilds.some(
              (item) => !checkPermissoinSublinks(item.sublinkChild ?? []),
            );

            if (checkPermissoinSublinks(sublinks) && !childs) return null;
          } else if (sublinkChild) {
            if (checkPermissoinSublinks(sublinkChild)) return null;
          }
        }

        const hasActive = hasActiveChild({
          title,
          path,
          sublinks,
          sublinkChild,
        });

        const isOpen: boolean = openSections === title;

        const isActive = isLinkActive(path);

        const shouldShowActiveIndicator = !isNested && (isActive || hasActive);
        const isDeepNested = isNested && (!sublinks || !sublinkChild);
        const sublinkChildsWithPermission = isAdmin
          ? sublinkChild
          : sublinkChild?.filter((item) => hasPermission(item.backendKey));
        const currentActiveSublinkChild = sublinkChildsWithPermission?.find(
          (item) => isLinkActive(item.path),
        );

        return !sublinkChild ? (
          <div key={idx} className="relative flex flex-col gap-2">
            <Link
              href={path || '#'}
              className={twMerge(
                'line-clamp-1 flex h-12 cursor-pointer items-center gap-4 text-ellipsis whitespace-nowrap transition-opacity duration-500 ease-in-out hover:opacity-100',
                shouldShowActiveIndicator || isActive
                  ? 'opacity-100'
                  : 'opacity-50',
                isDeepNested && 'px-[14px]',
                isNested && isActive && 'rounded-[12px] bg-gray-100',
              )}
              onClick={(e) => {
                if (sublinks) {
                  e.preventDefault();
                  toggleSection(title);
                }
              }}
            >
              {Icon && <Icon />}
              <Text
                style={
                  shouldShowActiveIndicator
                    ? TextStyle.BodyBaseLargeSemibold
                    : TextStyle.BodyBaseLargeMedium
                }
                value={title}
                className={twMerge(
                  'truncate text-gray-500 transition-opacity duration-500 ease-in-out',
                )}
              />
              {sublinks && (
                <span
                  className={twMerge(
                    'ml-auto mr-2 transition-transform duration-300 ease-in-out',
                    isOpen ? 'rotate-180' : 'rotate-0',
                  )}
                >
                  <ArrowDown />
                </span>
              )}
            </Link>
            <div
              className={twMerge(
                'duration-400 ml-2 border-l-2 border-gray-200 pl-4 transition-all ease-linear',
                isOpen ? 'overflow-visible' : 'overflow-hidden',
              )}
            >
              {sublinks && isOpen ? renderLinks(sublinks, true) : null}
              {sublinkChild && isOpen ? renderLinks(sublinkChild, true) : null}
            </div>
          </div>
        ) : (
          <Dropdown
            key={idx}
            poper={
              <div
                onClick={() => setOpenChildSection(title)}
                className={twMerge(
                  'line-clamp-1 flex h-12 cursor-pointer items-center gap-4 text-ellipsis whitespace-nowrap transition-opacity duration-500 ease-in-out hover:opacity-100',
                  currentActiveSublinkChild ? 'opacity-100' : 'opacity-50',
                  isDeepNested && 'px-[14px]',
                  currentActiveSublinkChild?.title && 'rounded-xl bg-gray-100',
                  openChildSections === title &&
                    'rounded-xl bg-gray-50 opacity-100',
                )}
              >
                <Text
                  style={
                    shouldShowActiveIndicator
                      ? TextStyle.BodyBaseLargeSemibold
                      : TextStyle.BodyBaseLargeMedium
                  }
                  value={`${title} ${currentActiveSublinkChild?.title ? ' > ' + currentActiveSublinkChild?.title : ''}`}
                  className={twMerge(
                    'truncate text-gray-500 transition-opacity duration-500 ease-in-out',
                  )}
                />
              </div>
            }
            items={sublinkChildsWithPermission!.map((link) => ({
              title: link.title,
            }))}
            onClick={(item) => {
              const page = sublinkChild.find((link) => link.title === item);

              router.push(page?.path || '#');
            }}
            callback={setOpenChildSection}
            position="right"
            btnClassName="text-gray-500"
          />
        );
      },
    );
  };

  return (
    <div className="flex flex-col gap-1 overflow-auto p-6 pr-4">
      {renderLinks(SIDEBAR_LINKS)}
    </div>
  );
};

export default SidebarLinks;
