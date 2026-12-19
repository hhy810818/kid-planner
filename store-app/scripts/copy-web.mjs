// ../app (웹앱)을 www 로 복사해요. 앱 안에서는 서비스 워커가 필요 없어서 빼요.
import {cpSync, rmSync, mkdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
rmSync(root + 'www', {recursive: true, force: true});
mkdirSync(root + 'www');
cpSync(root + '../app', root + 'www', {recursive: true, filter: src => !src.endsWith('sw.js')});
console.log('copied ../app -> www');
