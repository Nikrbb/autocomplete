import './style.css';
import { Body } from 'components/Body';

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
    ${Body()}
`;
