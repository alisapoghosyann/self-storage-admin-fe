export interface Permission {
  id: number;
  name: string;
  isSet: boolean;
}

export interface PermissionCategory {
  id: number;
  name: string;
  category_id: number;
  category_name: string;
  permissions: Permission[];
}

export interface Facility {
  globalCompanyId: number;
  facilityName: string;
}

export interface User {
  firstName: string;
  lastName: string;
  email: string;
}

export interface FacilityPermissions {
  facilityName: string;
  permissionsList: PermissionCategory[];
}

export interface PermissionsResponse {
  data: FacilityPermissions[];
  user: User;
  facilityList: Facility[];
  total: number;
  currentPage: number;
  totalPages: number;
}
