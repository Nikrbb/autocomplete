export type AriaAttrs = { [K in `aria-${string}`]?: string | number | boolean };
export type DataAttrs = { [K in `data-${string}`]?: string | number | boolean };

export type HtmlAttributes = {
    [key: string]: string;
} & AriaAttrs &
    DataAttrs;
