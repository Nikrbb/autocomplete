import type { TAdress } from 'types/address.type';
import type { TCompany } from 'types/company.type';

export type TUser = {
    id: number;
    name: string;
    username: string;
    email: string;
    address: TAdress;
    phone: string;
    website: string;
    company: TCompany;
};
