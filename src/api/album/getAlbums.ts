import type { TAlbum } from '@/types/album.type';

export const getAlbums = (): Promise<TAlbum[]> => {
    return fetch('https://jsonplaceholder.typicode.com/albums', {
        method: 'GET',
    })
        .then((res) => res.json())
        .catch((err) => err);
};
