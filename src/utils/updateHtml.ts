export function updateHtml(targetID: string, html: string): void {
    var i,
        tmp,
        elm,
        last,
        target = document.getElementById(targetID);

    if (!target || !target.parentNode) return;

    tmp = document.createElement(html.indexOf('<td') != -1 ? 'tr' : 'div');

    tmp.innerHTML = html;

    i = tmp.childNodes.length;
    last = target;
    while (i--) {
        target.parentNode!.insertBefore((elm = tmp.childNodes[i]), last);
        last = elm;
    }

    target.parentNode!.removeChild(target);
}
