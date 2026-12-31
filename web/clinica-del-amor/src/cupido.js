// El cupido del logo, redibujado en vector.
export const INK='#141012',RED='#e3101b';
export const HEART='M0 34C-30 12-36-2-32-14A17 17 0 0 1 0-16A17 17 0 0 1 32-14C36-2 30 12 0 34z';
const wing='M0 0C-24-62-92-84-96-52C-98-34-86-26-76-20C-94-16-90 6-68 6C-80 18-62 34-40 28C-22 26-8 16 0 0z';
export const cupid=id=>`<g class="fl" stroke="${INK}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="#fff">
<g transform="translate(150 196)"><path class="w1" d="${wing}"/></g><g transform="translate(278 196) scale(-1 1)"><path class="w1" d="${wing}"/></g>
<path d="M190 338Q184 372 168 394M244 334Q262 352 240 366Q226 374 224 392" fill="none"/><ellipse cx="164" cy="402" rx="13" ry="19" transform="rotate(-24 164 402)" fill="${INK}"/><ellipse cx="230" cy="402" rx="13" ry="18" transform="rotate(-10 230 402)" fill="${INK}"/>
<rect x="150" y="204" width="126" height="144" rx="54"/><g transform="translate(213 298) scale(1.080)"><path d="${HEART}" fill="${RED}"/></g>
<ellipse cx="213" cy="138" rx="92" ry="86"/><path d="M206 54q-4-12 6-14M218 54q2-10 12-9" stroke-width="5" fill="none"/>
<path d="M226 118v20" stroke-width="9"/><path d="M272 118l-16 10l17 8" stroke-width="7" fill="none"/><path d="M174 142Q204 186 256 160" stroke-width="8" fill="none"/><path d="M168 146q4-10 12-8" stroke-width="6" fill="none"/>
<ellipse class="halo" cx="206" cy="24" rx="78" ry="17" fill="none" stroke="${INK}" stroke-width="17"/><ellipse class="halo" cx="206" cy="24" rx="78" ry="17" fill="none" stroke="#a39c3f" stroke-width="8"/>
<g ${id?`id="${id}"`:''} transform="translate(213 238)"><path d="M46 0H168" fill="none" stroke-width="9"/><path d="M160-92Q236 0 160 92" fill="none" stroke-width="24"/><path d="M160-92Q236 0 160 92" fill="none" stroke="${RED}" stroke-width="11"/><circle cx="158" cy="-94" r="11" fill="${RED}" stroke-width="6"/><circle cx="158" cy="94" r="11" fill="${RED}" stroke-width="6"/>
<path class="str" d="M158-94L-46 0L158 94" fill="none" stroke-width="3.500"/><g class="arw"><path d="M-46 0H214" stroke-width="13"/><path d="M-46 0H214" stroke="${RED}" stroke-width="5" stroke-dasharray="12 9"/><path transform="translate(222 0) rotate(-90) scale(.72)" d="${HEART}" fill="${RED}" stroke-width="10"/></g>
<path d="M-54-14Q-112 10-46 0" fill="none" stroke-width="9"/><circle cx="-44" cy="0" r="9" fill="${INK}"/><circle cx="182" cy="0" r="10" fill="${INK}"/></g></g>`;
