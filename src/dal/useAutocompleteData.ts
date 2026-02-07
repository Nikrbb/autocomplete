import { fillAutocomplete, type IData } from '@/utils/fillAutocomplete';
import { debounce } from '@/utils/debounce';

interface IUseInputData {
    root: HTMLElement;
    ul: HTMLUListElement | null;
    input: HTMLInputElement | null;
    data: IData[];
}

export const useAutocompleteData = async ({
    root,
    input,
    ul,
    data,
}: IUseInputData) => {
    const debounced = debounce(fillAutocomplete, 500);

    if (root && input && ul) {
        const setValue = (event: Event) => {
            const element = event.target as HTMLLIElement;
            const value = element.getAttribute('data-value');
            const d = data.find((d) => String(d.id) === value);

            if (d) {
                input.value = d.title;
                ul.classList.add('hidden');
            }
        };

        const autoCompleteProps = {
            data,
            className: 'px-2 hover:bg-gray-200 hover:cursor-pointer',
            tag: 'li',
            value: undefined,
            target: ul,
            onClick: setValue,
            attrs: (d: { id: any }) => ({ ['data-value']: d.id }),
        };

        input.addEventListener('focus', (event) => {
            const target = event.target as HTMLInputElement;
            fillAutocomplete({ ...autoCompleteProps, value: target.value });
            ul.classList.remove('hidden');
        });

        input.addEventListener('input', (event) => {
            const target = event.target as HTMLInputElement;

            debounced({ ...autoCompleteProps, value: target.value });
        });

        document.addEventListener('click', (event) => {
            const target = event.target as HTMLElement;
            const isAutocomplete = Boolean(target.closest(`#${root.id}`));

            if (!isAutocomplete) ul.classList.add('hidden');
        });
    }
};
