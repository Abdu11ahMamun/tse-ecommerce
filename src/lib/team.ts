// Sample team data until the Spring Boot API exists.
export type Employee = { id: number; name: string; email: string; phone: string; role: string; active: boolean };
export type Role = { id: number; name: string; permissions: string[] };

export const areas = ['Orders', 'Products', 'Customers', 'Marketing', 'Team', 'Settings'];

export const roleSeed = (): Role[] => [
  { id: 1, name: 'Owner', permissions: [...areas] },
  { id: 2, name: 'Order manager', permissions: ['Orders', 'Customers'] },
  { id: 3, name: 'Catalogue editor', permissions: ['Products', 'Marketing'] },
];

export const employeeSeed = (): Employee[] => [
  { id: 1, name: 'Shop owner', email: 'owner@example.com', phone: '01800000001', role: 'Owner', active: true },
  { id: 2, name: 'Order desk', email: 'orders@example.com', phone: '01800000002', role: 'Order manager', active: true },
];
