import type { TUser } from 'types/user.type';

export const getUsers = (): Promise<TUser[]> => {
    return fetch('https://jsonplaceholder.typicode.com/users', {
        method: 'GET',
    })
        .then((res) => res.json())
        .catch((err) => err);
};
