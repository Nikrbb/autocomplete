import type { HtmlAttributes } from 'types/html.type';

interface ICreateElement {
    tagName: string;
    attributes?: HtmlAttributes;
    className?: string;
    innerText?: string;
    onClick?: (event: Event) => void;
}

export const createElement = ({
    tagName,
    attributes,
    className,
    innerText,
    onClick,
}: ICreateElement): HTMLElement => {
    const item = document.createElement(tagName);

    innerText && (item.innerText = innerText);
    className && (item.className = className);

    if (attributes) {
        for (const [k, v] of Object.entries(attributes)) {
            if (v == null) continue;
            item.setAttribute(k, String(v));
        }
    }

    if (onClick) {
        item.addEventListener('click', onClick);
    }

    return item;
};
