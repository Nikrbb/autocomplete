import type { HtmlAttributes } from 'types/html.type';
import { createElement } from './createElement';

export interface IData {
    id: string | number;
    title: string;
}

interface IFillAutocomplete {
    target: HTMLElement | null;
    value?: string;
    tag?: string;
    className?: string;
    data?: IData[];
    attrs?: (el: IData) => HtmlAttributes;
    onClick?: (event: Event) => void;
}

export const fillAutocomplete = ({
    tag = 'div',
    value = '',
    className = '',
    target,
    attrs,
    data = [],
    onClick,
}: IFillAutocomplete) => {
    if (!target) return;
    target.innerHTML = '';

    const list = data.filter((i) => i.title.includes(value));
    const nodes: Node[] = [];
    list.forEach((item) => {
        const el = createElement({
            tagName: tag,
            innerText: item.title,
            attributes: attrs && attrs(item),
            className,
            onClick,
        });
        nodes.push(el);
    });
    nodes.forEach((e) => target.appendChild(e));
};
