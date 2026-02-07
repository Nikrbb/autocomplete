export const debounce = (fn: (props: any) => void, ms: number) => {
    let timeout: number | undefined;

    return (...args: any) => {
        clearTimeout(timeout);
        timeout = setTimeout(() => {
            fn.apply(this, args);
        }, ms);
    };
};
