import type { IData } from '@/utils/fillAutocomplete';
import { useAutocompleteData } from 'dal/useAutocompleteData';

export function Autocomplete(id: string, data: IData[] = []) {
    queueMicrotask(() => {
        const root = document.getElementById(id);
        if (root) {
            const input = root.querySelector('input');
            const ul = root.querySelector('ul');

            useAutocompleteData({ root, input, ul, data: data });
        }
    });

    return `
        <div id="${id}" class="relative ">
            <input value="" class="border-b border-t px-2" />
            <ul class="hidden border absolute left-0 right-0 max-h-[200px] overflow-auto">
            </ul>
        </div>
    `;
}
