import { getValue } from '@repro/core';

const el = document.getElementById('app');
el.textContent = `OK — core store.value = ${getValue()}`;
