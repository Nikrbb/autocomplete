import type { TGeo } from 'types/geo.type';

export type TAdress = {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: TGeo;
};
