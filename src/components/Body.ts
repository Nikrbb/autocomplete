import { getUsers } from 'api/user/getUsers';
import { updateHtml } from '@/utils/updateHtml';
import { Autocomplete } from '@/components/Autocomplete';
import { getAlbums } from '@/api/album/getAlbums';

export function Body() {
    queueMicrotask(async () => {
        const root = document.getElementById('main');
        const [users, albums] = await Promise.all([getUsers(), getAlbums()]);

        if (root && users) {
            updateHtml(
                'users-search',
                Autocomplete(
                    'users-search',
                    users.map((u) => ({ id: u.id, title: u.name })),
                ),
            );

            updateHtml(
                'albums-search',
                Autocomplete(
                    'albums-search',
                    albums.map((u) => ({ id: u.id, title: u.title })),
                ),
            );
        }
    });

    return `
        <article id="main" class="min-h-[100vh] flex justify-center items-center gap-5">
            <div>
                <p class="text-sm text-neutral-400">Users autocomplete</p>
                ${Autocomplete('users-search')}
            </div>

            <div>
                <p class="text-sm text-neutral-400">Albums autocomplete</p>
                ${Autocomplete('albums-search')}
            </div>
            
        </article>
    `;
}
