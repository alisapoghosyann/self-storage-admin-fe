export interface Permission {
  name: string;
}

export interface PermissionsByCategory {
  [key: string]: Permission[];
}

export interface PermissionGroup {
  label: string;
  options: Array<{
    name: string;
    id: number;
  }>;
}

export type PermissionEntry = {
  id: number;
  name: string;
  permissions: string[];
};
