import { SUPABASE_URL, SUPABASE_KEY } from './config.js';

function xmasNow(d = new Date()) { const m = d.getMonth() + 1, day = d.getDate(); return (m === 12 && day >= 1) || (m === 1 && day <= 7); }
const XMAS = (() => { try { const f = new URLSearchParams(location.search).get('xmas'); if (f === '1') return true; if (f === '0') return false; } catch {} return xmasNow(); })();
const snowOn = () => { try { return localStorage.getItem('ema-snow') !== '0'; } catch { return true; } };
let sb = null; // se carga en segundo plano para pintar antes
const sbReady = import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm').then(({ createClient }) => (sb = createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: true, autoRefreshToken: true } })));
const $app = document.getElementById('app');
// ---------- Iconos propios (SVG, sin emojis) ----------
const sv = (d, w = 2) => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
// ---------- Iconos (Material Symbols Rounded, rellenos · Apache 2.0) ----------
const MS = {"cal": "<path d=\"M180-80q-24 0-42-18t-18-42v-620q0-24 18-42t42-18h65v-28q0-13.6 9-22.8 9-9.2 23.02-9.2t23.5 9.2Q310-861.6 310-848v28h340v-28q0-13.6 9-22.8 9-9.2 23.02-9.2t23.5 9.2Q715-861.6 715-848v28h65q24 0 42 18t18 42v620q0 24-18 42t-42 18H180Zm0-60h600v-430H180v430Zm300-260q-17 0-28.5-11.5T440-440q0-17 11.5-28.5T480-480q17 0 28.5 11.5T520-440q0 17-11.5 28.5T480-400Zm-188.5-11.5Q280-423 280-440t11.5-28.5Q303-480 320-480t28.5 11.5Q360-457 360-440t-11.5 28.5Q337-400 320-400t-28.5-11.5ZM640-400q-17 0-28.5-11.5T600-440q0-17 11.5-28.5T640-480q17 0 28.5 11.5T680-440q0 17-11.5 28.5T640-400ZM480-240q-17 0-28.5-11.5T440-280q0-17 11.5-28.5T480-320q17 0 28.5 11.5T520-280q0 17-11.5 28.5T480-240Zm-188.5-11.5Q280-263 280-280t11.5-28.5Q303-320 320-320t28.5 11.5Q360-297 360-280t-11.5 28.5Q337-240 320-240t-28.5-11.5ZM640-240q-17 0-28.5-11.5T600-280q0-17 11.5-28.5T640-320q17 0 28.5 11.5T680-280q0 17-11.5 28.5T640-240Z\"/>", "plus": "<path d=\"M453-446v136q0 12.75 8.68 21.37 8.67 8.63 21.5 8.63 12.82 0 21.32-8.63 8.5-8.62 8.5-21.37v-136h137q12.75 0 21.38-8.68 8.62-8.67 8.62-21.5 0-12.82-8.62-21.32-8.63-8.5-21.38-8.5H513v-144q0-12.75-8.68-21.38-8.67-8.62-21.5-8.62-12.82 0-21.32 8.62-8.5 8.63-8.5 21.38v144H310q-12.75 0-21.37 8.68-8.63 8.67-8.63 21.5 0 12.82 8.63 21.32 8.62 8.5 21.37 8.5h143Zm27.27 366q-82.74 0-155.5-31.5Q252-143 197.5-197.5t-86-127.34Q80-397.68 80-480.5t31.5-155.66Q143-709 197.5-763t127.34-85.5Q397.68-880 480.5-880t155.66 31.5Q709-817 763-763t85.5 127Q880-563 880-480.27q0 82.74-31.5 155.5Q817-252 763-197.68q-54 54.31-127 86Q563-80 480.27-80Z\"/>", "home": "<path d=\"M160-180v-390q0-14.25 6.38-27 6.37-12.75 17.62-21l260-195q15.68-12 35.84-12Q500-825 516-813l260 195q11.25 8.25 17.63 21 6.37 12.75 6.37 27v390q0 24.75-17.62 42.37Q764.75-120 740-120H590q-12.75 0-21.37-8.63Q560-137.25 560-150v-220q0-12.75-8.62-21.38Q542.75-400 530-400H430q-12.75 0-21.37 8.62Q400-382.75 400-370v220q0 12.75-8.62 21.37Q382.75-120 370-120H220q-24.75 0-42.37-17.63Q160-155.25 160-180Z\"/>", "rank": "<path d=\"M110-120q-12.75 0-21.37-8.63Q80-137.25 80-150v-420q0-12.75 8.63-21.38Q97.25-600 110-600h150q12.75 0 21.38 8.62Q290-582.75 290-570v420q0 12.75-8.62 21.37Q272.75-120 260-120H110Zm295 0q-12.75 0-21.37-8.63Q375-137.25 375-150v-660q0-12.75 8.63-21.38Q392.25-840 405-840h150q12.75 0 21.38 8.62Q585-822.75 585-810v660q0 12.75-8.62 21.37Q567.75-120 555-120H405Zm295 0q-12.75 0-21.37-8.63Q670-137.25 670-150v-340q0-12.75 8.63-21.38Q687.25-520 700-520h150q12.75 0 21.38 8.62Q880-502.75 880-490v340q0 12.75-8.62 21.37Q862.75-120 850-120H700Z\"/>", "spark": "<path d=\"m654-454-91 147q-8 13-22.5 10T522-314l-33-133-306 305q-9 9-21 9t-21-9q-9-9-9-21t9-21l305-305-133-33q-14-4-17-18.5t10-22.5l147-92-12-172q-1-15 12.5-22t24.5 3l132 111 160-64q14-5 24 5t5 24l-65 160 111 132q10 11 3.5 24.5T827-441l-173-13ZM131-721q-5-5-5-11t5-11l46-46q5-5 11-5t11 5l45 45q5 5 5 11t-5 11l-46 46q-5 5-11 5t-11-5l-45-45Zm591 590-46-46q-5-5-4.5-11t5.5-11l45-45q5-5 11-5t11 5l46 46q5 5 4.5 11t-5.5 11l-45 45q-5 5-11 5t-11-5Z\"/>", "run": "<path d=\"M535-70v-209l-108-99-36 159q-3 12-13 18.5t-22 4.5l-208-43q-11-2-18-12t-5-22q2-12 12.5-18t21.5-4l171 34 73-369-100 47v104q0 13-8.5 21.5T273-449q-13 0-21.5-8.5T243-479v-125q0-9 5-16.5t13-11.5l146-61q32-14 45.5-17.5T480-714q20 0 35.5 8.5T542-680l42 67q23 37 60 65.5t86 36.5q13 2 21.5 10.5T760-479q0 12-8.5 21t-20.5 7q-57-6-102.5-36.5T543-573l-39 158 81 75q5 5 7.5 10.5T595-318v248q0 13-8.5 21.5T565-40q-13 0-21.5-8.5T535-70Zm-46.5-705.5Q467-797 467-827t21.5-51.5Q510-900 540-900t51.5 21.5Q613-857 613-827t-21.5 51.5Q570-754 540-754t-51.5-21.5Z\"/>", "sprint": "<path d=\"M482-425 237-181q-8.8 9-20.9 9-12.1 0-21.1-9.05-9-9.06-9-21.5 0-12.45 9-21.45l387-386H440v50q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63-8.5-8.62-8.5-21.37v-80q0-12.75 8.63-21.38Q397.25-670 410-670h198q12.09 0 23.04 5Q642-660 650-652l123 121q23 23 52.5 37t61.5 20q12.95 2.25 22.48 11.62Q919-453 917-440q-2 14-12.5 21t-24.5 5q-41-6-77.5-22.5T736-484l-46-46-114 114 58 58q11 11 9 25t-15 22L444-204q-11 6-23.12 2.89-12.12-3.11-18-14Q397-226 400-238t14-18l150-87-82-82Zm-332-15q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h140q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H150ZM70-570q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32Q57.25-630 70-630h140q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H70Zm720-80q-28.52 0-49.26-20.59T720-720.09q0-28.91 20.74-49.41Q761.48-790 790-790t49.26 20.59Q860-748.82 860-719.91t-20.74 49.41Q818.52-650 790-650Zm-640-50q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h140q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H150Z\"/>", "road": "<path d=\"M245-165.5Q200-211 200-275v-349q-35-13-57.5-41.5T120-730q0-46 32.5-78t77.5-32q46 0 78 32t32 78q0 36-22.5 64.5T260-624v349q0 39 27.5 67t67.5 28q41 0 68-28t27-67v-410q0-65 45-110t110-45q65 0 110 45t45 110v349q35 13 57.5 41.5T840-230q0 45-32 77.5T730-120q-45 0-77.5-32.5T620-230q0-36 22.5-65t57.5-41v-349q0-40-27.5-67.5T605-780q-40 0-67.5 27.5T510-685v410q0 64-45 109.5T355-120q-65 0-110-45.5Z\"/>", "wave": "<path d=\"M743-631q-26 26-58 38.5T619-580q-34 0-66-12.5T495-631l-75-75q-17-17-37.5-25t-42.5-8q-22 0-42.5 8T260-706l-47 47q-9 9-21 8.5t-21-9.5q-9-9-9-21.5t9-21.5l46-46q26-26 58-38.5t65-12.5q33 0 64.5 12.5T462-749l75 75q17 17 37.5 25.5T618-640q23 0 44-8.5t38-25.5l47-47q9-9 21.5-9t21.5 9q9 9 9 21.5t-9 21.5l-47 47Zm0 210q-26 26-58 38.5T619-370q-34 0-66-12.5T495-421l-75-75q-17-17-37.5-25t-42.5-8q-22 0-42.5 8T260-496l-47 47q-9 9-21 9t-21-9q-9-9-9.5-21.5T170-492l47-47q26-26 58-38.5t65-12.5q33 0 64.5 12.5T462-539l75 75q17 17 38 25.5t44 8.5q23 0 43.5-8.5T700-464l47-47q9-9 21.5-9t21.5 9q9 9 9 21.5t-9 21.5l-47 47Zm-1 210q-26 26-57.5 38.5T619-160q-34 0-66-12.5T495-211l-76-75q-17-17-37.5-25t-42.5-8q-22 0-42.5 8T259-286l-47 47q-9 9-21 9t-21-9q-9-9-8.5-21t8.5-21l47-48q26-26 57.5-38.5T339-380q33 0 65 12.5t58 38.5l75 75q17 17 38 25.5t44 8.5q23 0 43.5-8.5T700-254l47-47q9-9 21-8.5t21 9.5q9 9 9 21t-9 21l-47 47Z\"/>", "hybrid": "<path d=\"m489-108-19-370-149-52H70q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32Q57.25-590 70-590h213l253-181q10-7 20.96-5.53 10.96 1.46 19 10.26Q584-756 583-743q-1 13-12 21l-123 88 97 34 320-188q8-5 17.92-2.87 9.92 2.13 18 11.35 8.08 8.52 6.55 19.86Q905.94-748.32 896-741L574-507l-22 399q-.8 11.79-10.4 19.89Q532-80 518.15-80q-11.66 0-20.04-8.11-8.38-8.1-9.11-19.89ZM240.08-647q-30.08 0-51.58-21.42t-21.5-51.5q0-30.08 21.42-51.58t51.5-21.5q30.08 0 51.58 21.42t21.5 51.5q0 30.08-21.42 51.58t-51.5 21.5Z\"/>", "timer": "<path d=\"M390-860q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h180q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H390Zm111.5 438.37q8.5-8.62 8.5-21.37v-170q0-12.75-8.68-21.38-8.67-8.62-21.5-8.62-12.82 0-21.32 8.62-8.5 8.63-8.5 21.38v170q0 12.75 8.68 21.37 8.67 8.63 21.5 8.63 12.82 0 21.32-8.63Zm-161 312.13Q275-138 226-187t-77.5-114.5Q120-367 120-441t28.5-139.5Q177-646 226-695t114.5-77.5Q406-801 480-801q67 0 125.5 22T710-717l30-30q9-9 21.5-9t21.5 9q9 9 9 21.5t-9 21.5l-30 30q36 40 61.5 97T840-441q0 74-28.5 139.5T734-187q-49 49-114.5 77.5T480-81q-74 0-139.5-28.5Z\"/>", "flame": "<path d=\"M160-400q0-116 71.5-225T428-811q17-11 34.5-.5T480-780v72q0 34 23.5 57t57.5 23q18 0 33.5-7.5T622-658q8-9 18-12.5t19 2.5q66 45 103.5 116T800-400q0 95-49 171.5T622-113q23-26 35.5-58t12.5-67q0-38-14-71.5T615-370L480-502 346-370q-28 27-42 60.5T290-238q0 35 12.5 67t35.5 58q-80-39-129-115.5T160-400Zm320-18 92 90q18 18 28 41t10 49q0 53-38 90.5T480-110q-54 0-92-37.5T350-238q0-26 9.5-49t28.5-41l92-90Z\"/>", "dumbbell": "<path d=\"M268-650 147-529q-9 9-21 9t-21-9q-8-8-8.5-20.5T104-571l36-37-35-35q-9-9-9-21t9-21l64-64-21-21q-9-9-9-21t9-21q8-8 20.5-8.5T190-813l22 21 63-63q9-9 21-9t21 9l35 35 37-36q9-8 21-8t21 9q9 9 9 21t-9 21L310-692l382 382 121-121q9-9 21-9t21 9q8 8 8.5 20.5T856-389l-36 37 35 35q9 9 9 21t-9 21l-65 65 21 21q9 9 9 21t-9 21q-9 9-21 9t-21-9l-21-21-63 63q-9 9-21 9t-21-9l-35-35-37 36q-9 8-21 8t-21-9q-9-9-9-21t9-21l121-121-382-382Z\"/>", "mic": "<path d=\"M408-453.92q-29-30.91-29-75.08v-251q0-41.67 29.44-70.83Q437.88-880 479.94-880t71.56 29.17Q581-821.67 581-780v251q0 44.17-29 75.08Q523-423 480-423t-72-30.92ZM450-150v-106q-96-11-166.5-77.5T202-498q-2-12.85 6.59-21.93 8.6-9.07 21.5-9.07 12.91 0 21.41 9t10.5 22q12 81 74.71 132.5Q399.42-314 479.65-314q81.35 0 143.85-51.5T698-498q2-13 10.68-22 8.67-9 21.5-9 12.82 0 21.32 9.07 8.5 9.08 6.5 21.93-11 97-81 164t-167 78v106q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63-8.5-8.62-8.5-21.37Z\"/>", "stop": "<path d=\"M240-300v-360q0-24.75 17.63-42.38Q275.25-720 300-720h360q24.75 0 42.38 17.62Q720-684.75 720-660v360q0 24.75-17.62 42.37Q684.75-240 660-240H300q-24.75 0-42.37-17.63Q240-275.25 240-300Z\"/>", "camera": "<path d=\"M480-267q72 0 121-49t49-121q0-73-49-121.5T480-607q-73 0-121.5 48.5T310-437q0 72 48.5 121T480-267Zm0-60q-48 0-79-31.5T370-437q0-48 31-79t79-31q47 0 78.5 31t31.5 79q0 47-31.5 78.5T480-327ZM140-120q-24 0-42-18t-18-42v-513q0-23 18-41.5t42-18.5h147l55-66q8-11 20-16t26-5h184q14 0 26 5t20 16l55 66h147q23 0 41.5 18.5T880-693v513q0 24-18.5 42T820-120H140Z\"/>", "copy": "<path d=\"M300-200q-24 0-42-18t-18-42v-560q0-24 18-42t42-18h440q24 0 42 18t18 42v560q0 24-18 42t-42 18H300ZM180-80q-24 0-42-18t-18-42v-590q0-13 8.5-21.5T150-760q13 0 21.5 8.5T180-730v590h470q13 0 21.5 8.5T680-110q0 13-8.5 21.5T650-80H180Z\"/>", "trophy": "<path d=\"M284-526v-166H180v44q0 45 29.5 78.5T284-526Zm392 0q45-10 74.5-43.5T780-648v-44H676v166ZM450-180v-148q-54-11-96-46.5T296-463q-74-8-125-60t-51-125v-44q0-24.75 17.63-42.38Q155.25-752 180-752h104v-28q0-24.75 17.63-42.38Q319.25-840 344-840h272q24.75 0 42.38 17.62Q676-804.75 676-780v28h104q24.75 0 42.38 17.62Q840-716.75 840-692v44q0 73-51 125t-125 60q-16 53-58 88.5T510-328v148h122q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H328q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h122Z\"/>", "upload": "<path d=\"M220-160q-24 0-42-18t-18-42v-113q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62 8.5 8.63 8.5 21.38v113h520v-113q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62 8.5 8.63 8.5 21.38v113q0 24-18 42t-42 18H220Zm230-524-99 99q-8.8 9-20.9 8.5-12.1-.5-21.49-9.5-8.61-9-8.61-21.5t9-21.5l150-150q5-5 10.13-7 5.14-2 11-2 5.87 0 10.87 2 5 2 10 7l151 151q9 9 9 21t-8.61 21q-9.39 9-21.89 9t-21.5-9l-99-98v341q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63-8.5-8.62-8.5-21.37v-341Z\"/>", "check": "<path d=\"m378-332 363-363q9-9 21.5-9t21.5 9q9 9 9 21.5t-9 21.5L399-267q-9 9-21 9t-21-9L175-449q-9-9-8.5-21.5T176-492q9-9 21.5-9t21.5 9l159 160Z\"/>", "x": "<path d=\"M480-438 270-228q-9 9-21 9t-21-9q-9-9-9-21t9-21l210-210-210-210q-9-9-9-21t9-21q9-9 21-9t21 9l210 210 210-210q9-9 21-9t21 9q9 9 9 21t-9 21L522-480l210 210q9 9 9 21t-9 21q-9 9-21 9t-21-9L480-438Z\"/>", "up": "<path d=\"M450-686 223-459q-9 9-21 9t-21-9q-9-9-9-21t9-21l278-278q5-5 10-7t11-2q6 0 11 2t10 7l278 278q9 9 9 21t-9 21q-9 9-21 9t-21-9L510-686v496q0 13-8.5 21.5T480-160q-13 0-21.5-8.5T450-190v-496Z\"/>", "retry": "<path d=\"M480-160q-133 0-226.5-93.5T160-480q0-133 93.5-226.5T480-800q85 0 149 34.5T740-671v-99q0-13 8.5-21.5T770-800q13 0 21.5 8.5T800-770v194q0 13-8.5 21.5T770-546H576q-13 0-21.5-8.5T546-576q0-13 8.5-21.5T576-606h138q-38-60-97-97t-137-37q-109 0-184.5 75.5T220-480q0 109 75.5 184.5T480-220q75 0 140-39.5T717-366q5-11 16.5-16.5t22.5-.5q12 5 16 16.5t-1 23.5q-39 84-117.5 133.5T480-160Z\"/>", "ruler": "<path d=\"M140-240q-24 0-42-18t-18-42v-360q0-23 18-41.5t42-18.5h130v210q0 13 8.5 21.5T300-480q13 0 21.5-8.5T330-510v-210h120v210q0 13 8.5 21.5T480-480q13 0 21.5-8.5T510-510v-210h120v210q0 13 8.5 21.5T660-480q13 0 21.5-8.5T690-510v-210h130q24 0 42 18.5t18 41.5v360q0 24-18 42t-42 18H140Z\"/>", "bolt": "<path d=\"M360-360H217q-18 0-26.5-16t2.5-31l338-488q8-11 20-15t24 1q12 5 19 16t5 24l-39 309h176q19 0 27 17t-4 32L388-66q-8 10-20.5 13T344-55q-11-5-17.5-16T322-95l38-265Z\"/>", "ski": "<path d=\"m174-64 70-311q2-7 7.5-11t12.5-4q10 0 15.5 7t3.5 17L213-55q-2 7-7.5 11T193-40q-10 0-15.5-7T174-64Zm111-12 110-553-102 46v103q0 13-8.5 21.5T263-450q-13 0-21.5-8.5T233-480v-123q0-9 5-16.5t13-11.5l173-73q26-11 59.5-6t50.5 31l42 66q23 37 61.5 65t86.5 36q12 2 20.5 11t8.5 21q0 13-8.5 21.5T724-452q-57-6-103.5-36T536-572l-41 156 82 74q5 5 7.5 10.5T587-320v250q0 13-8.5 21.5T557-40q-13 0-21.5-8.5T527-70v-210l-108-98-74 315q-2 11-10.5 17T315-40q-14 0-23.5-11T285-76Zm255-671q-30 0-51.5-21.5T467-820q0-30 21.5-51.5T540-893q30 0 51.5 21.5T613-820q0 30-21.5 51.5T540-747ZM713-60v-310q0-8 6-14t14-6q8 0 14 6t6 14v310q0 8-6 14t-14 6q-8 0-14-6t-6-14Z\"/>", "row": "<path d=\"m713-21-82-82q-5-5-7-10t-2-11v-50L301-495q-6 2-12.5 3t-11.5 1v-53q49-2 111-29t93-61l58-63q12-13 27.5-21t32.5-8q32 0 55 23t23 55v248q0 30-13.5 61T630-297L516-411v-174q-30 26-67 46t-70 32l288 288h50q6 0 11 2t10 7l82 82q9 9 9 21t-9 21l-65 65q-9 9-21 9t-21-9ZM350-288 227-166q-9 9-22 9t-22-9q-9-9-9.5-22.5T183-211l183-182 105 105H350Zm202.5-507.5Q531-817 531-847t21.5-51.5Q574-920 604-920t51.5 21.5Q677-877 677-847t-21.5 51.5Q634-774 604-774t-51.5-21.5ZM258.5-499q-7.5-8-7.5-19t7.5-18.5Q266-544 277-544t19 7.5q8 7.5 8 18.5t-8 19q-8 8-19 8t-18.5-8Z\"/>", "jump": "<path d=\"m489-108-19-370-149-52H70q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32Q57.25-590 70-590h213l253-181q10-7 20.96-5.53 10.96 1.46 19 10.26Q584-756 583-743q-1 13-12 21l-123 88 97 34 320-188q8-5 17.92-2.87 9.92 2.13 18 11.35 8.08 8.52 6.55 19.86Q905.94-748.32 896-741L574-507l-22 399q-.8 11.79-10.4 19.89Q532-80 518.15-80q-11.66 0-20.04-8.11-8.38-8.1-9.11-19.89ZM240.08-647q-30.08 0-51.58-21.42t-21.5-51.5q0-30.08 21.42-51.58t51.5-21.5q30.08 0 51.58 21.42t21.5 51.5q0 30.08-21.42 51.58t-51.5 21.5Z\"/>", "ball": "<path d=\"M876-539 510-750v-129q142 11 242.5 104.5T876-539ZM297-412v-424q31-15 67-27t86-16v377l-153 90ZM119-306q-19-41-29-83.5T80-480q0-94 40.5-177.5T237-798v422l-118 70Zm145 163q-34-20-65-51.5T148-255l332-195 157 92-373 215Zm216 63q-40 0-79.5-8T328-109l367-214 116 68q-56 81-142 128T480-80Zm361-227L510-502v-177l370 216q-3 42-12 80t-27 76Z\"/>", "walk": "<path d=\"M419-378 345-63q-2 11-10.33 17t-19.19 6Q301-40 291.5-51T285-76l109-550-101 43v103q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.82-8.91-9-8.92-9-22.09v-122q0-9.33 4.88-16.72 4.87-7.39 13.12-11.28l174.29-73.22Q438-710 453.5-711.5T484-710q17 3 29.5 10.87Q526-691.25 534-679l42 66q16 24 35.5 43t42.5 33q17 10 34.5 16t36.5 9q12.11 2.25 20.05 10.87 7.95 8.63 7.95 21.38 0 12.75-8.78 21.25T723-452q-59-7-105.5-35.5T533-568l-38 152 82 74q5 4.55 7.5 10.24T587-320v250q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63Q527-57.25 527-70v-210l-108-98Zm69.5-397.42q-21.5-21.42-21.5-51.5t21.42-51.58q21.42-21.5 51.5-21.5t51.58 21.42q21.5 21.42 21.5 51.5t-21.42 51.58q-21.42 21.5-51.5 21.5t-51.58-21.42Z\"/>", "sled": "<path d=\"M765-40q-18 0-32-3t-30-8L59-260q-8-2-11.5-9.5T46-285q2-8 9.5-11.5T71-298l151 49 27-85-150-49q-8-2-11.5-9.5T86-408q2-8 9.5-11.5T111-421l59 19v-151q0-9 5-16.5t13-11.5l195-84q7-3 13.5-4t14.5-1q32 0 48.5 26t6.5 55l-47 145 103-16q23-4 44 7.5t31 32.5l85 184 57 19q8 2 11.5 9.5T752-192q-2 8-9.5 11.5T727-179l-118-38-28 84 135 44q13 5 25 7t24 2q44 0 79.5-35.5T880-195q0-34-15.5-62T818-303q-7-4-10-11.5t0-15.5q3-8 10-12t14 0q42 20 65 58.5t23 88.5q0 62-46.5 108.5T765-40ZM543-145l28-85-285-92-27 85 284 92Zm61-116-60-130-203 44 263 86Zm-305-99q-11-14-15-33t2-37l47-148-103 44v151l69 23Zm181-354q-30 0-51.5-21.5T407-787q0-30 21.5-51.5T480-860q30 0 51.5 21.5T553-787q0 30-21.5 51.5T480-714Z\"/>", "kettle": "<path d=\"M480-680q25.5 0 42.75-17.25T540-740q0-25.5-17.25-42.75T480-800q-25.5 0-42.75 17.25T420-740q0 25.5 17.25 42.75T480-680Zm104 0h96q23.11 0 40.05 14.5Q737-651 740-628l62 440q4 27-13.62 47.5Q770.75-120 743-120H217q-27.75 0-45.37-20.5Q154-161 158-188l62-440q3-23 19.95-37.5Q256.89-680 280-680h96q-8-14-12-28.57-4-14.56-4-31.43 0-50 35-85t85-35q50 0 85 35t35 85q0 17-4 31.5T584-680Z\"/>", "medal": "<path d=\"m480-483-76 57q-5 3-9.5 0t-2.5-8l29-93-78-61q-5-3-2.5-8t7.5-5h94l31-96q2-5 7-5t7 5l30 96h95q5 0 7.5 5t-2.5 8l-78 61 28 93q2 5-2 8t-9 0l-76-57Zm0 364L284-53q-14 5-27-4.5T244-82v-262q-45-47-64.5-103T160-560q0-136 92-228t228-92q136 0 228 92t92 228q0 57-19.5 113T716-344v262q0 15-13 24.5T676-53l-196-66Zm184.5-256.5Q740-451 740-560t-75.5-184.5Q589-820 480-820t-184.5 75.5Q220-669 220-560t75.5 184.5Q371-300 480-300t184.5-75.5Z\"/>", "heart": "<path d=\"M140-160q-24 0-42-18t-18-42v-200q0-13 8.5-21.5T110-450h191l72 144q4 8 11.5 12t15.5 4q8 0 15.5-4t11.5-12l133-266 53 106q4 8 11.5 12t15.5 4h210q13 0 21.5 8.5T880-420v200q0 24-18 42t-42 18H140ZM80-740q0-24 18-42t42-18h680q24 0 42 18t18 42v200q0 13-8.5 21.5T850-510H659l-72-143q-4-8-11.5-11.5T560-668q-8 0-15.5 3.5T533-653L400-388l-53-106q-4-8-11.5-12t-15.5-4H110q-13 0-21.5-8.5T80-540v-200Z\"/>"};
// EMA Symbols: iconos de línea propios (rejilla 24, trazo 1,8, puntas redondas), en la línea de SF Symbols
const EMA = {"home": "<path d=\"M4 10.4 12 4l8 6.4V19a1.5 1.5 0 0 1-1.5 1.5H15v-4.8a3 3 0 0 0-6 0v4.8H5.5A1.5 1.5 0 0 1 4 19z\"/>", "cal": "<rect x=\"3.5\" y=\"5\" width=\"17\" height=\"15.5\" rx=\"3.6\"/><path d=\"M8 3v4M16 3v4M3.5 10h17\"/><circle cx=\"8.5\" cy=\"14.5\" r=\"1.25\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"12\" cy=\"14.5\" r=\"1.25\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"15.5\" cy=\"14.5\" r=\"1.25\" fill=\"currentColor\" stroke=\"none\"/>", "run": "<circle cx=\"15.2\" cy=\"4.6\" r=\"1.9\"/><path d=\"M13.4 8.2 10 9.3 7.8 12M13.4 8.2l-1.9 5 3.2 2.6-1.2 5M11.5 13.2l-2.3 3.3H5.6M13.4 8.2l2.6 3.2 3.2.9\"/>", "sprint": "<circle cx=\"16.2\" cy=\"4.6\" r=\"1.9\"/><path d=\"M14.4 8.4l-2.2 4.6 3.1 2.7-.7 5.2M12.2 13l-3.6 3.2-3.3-.4M14.4 8.4l-4.3.5-2 2.6M14.4 8.4l2.4 3.7 3.4.8M2.5 9h3M3.5 12.5h2.5\"/>", "road": "<path d=\"M9.2 3.5 5.5 20.5M14.8 3.5l3.7 17M12 5.5V8M12 11v2.5M12 16.5V19\"/>", "wave": "<path d=\"M2.5 12.5h3.8l2.3-5.5 4.4 10.5 2.3-5H21.5\"/>", "hybrid": "<path d=\"M7.2 8.8a3.2 3.2 0 1 0 0 6.4c2.7 0 6.9-6.4 9.6-6.4a3.2 3.2 0 1 1 0 6.4c-2.7 0-6.9-6.4-9.6-6.4z\"/>", "timer": "<circle cx=\"12\" cy=\"13.5\" r=\"7.5\"/><path d=\"M12 13.5V9.6M10 2.8h4M18.4 6.1l1.3-1.3\"/><circle cx=\"12\" cy=\"13.5\" r=\"1.25\" fill=\"currentColor\" stroke=\"none\"/>", "flame": "<path d=\"M12 3c.8 3.2 4.8 5.2 4.8 9.8a4.8 4.8 0 0 1-9.6 0c0-2.1 1-3.6 2.1-4.6.2 1.6 1.1 2.6 2.2 2.9C10.6 8.6 11 6 12 3z\"/>", "dumbbell": "<path d=\"M7 7.5v9M17 7.5v9M4 10v4M20 10v4M7 12h10\"/>", "mic": "<rect x=\"9\" y=\"3\" width=\"6\" height=\"11.5\" rx=\"3\"/><path d=\"M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3\"/>", "stop": "<rect x=\"6.5\" y=\"6.5\" width=\"11\" height=\"11\" rx=\"2.8\"/>", "camera": "<path d=\"M3.8 8.6A2.6 2.6 0 0 1 6.4 6h1.9l1.5-2.1h4.4L15.7 6h1.9a2.6 2.6 0 0 1 2.6 2.6v9a2.6 2.6 0 0 1-2.6 2.6H6.4a2.6 2.6 0 0 1-2.6-2.6z\"/><circle cx=\"12\" cy=\"13\" r=\"3.6\"/>", "copy": "<rect x=\"8.5\" y=\"8.5\" width=\"11.5\" height=\"11.5\" rx=\"2.6\"/><path d=\"M15.5 8.5v-2A2.5 2.5 0 0 0 13 4H6.5A2.5 2.5 0 0 0 4 6.5V13a2.5 2.5 0 0 0 2.5 2.5h2\"/>", "trophy": "<path d=\"M7.5 4h9v5.2a4.5 4.5 0 0 1-9 0z\"/><path d=\"M7.5 6.2H5a2.8 2.8 0 0 0 2.9 4.2M16.5 6.2H19a2.8 2.8 0 0 1-2.9 4.2M12 13.7v3.3M8.5 20.5h7M9.7 17h4.6l.7 3.5H9z\"/>", "rank": "<rect x=\"3.5\" y=\"12\" width=\"4.2\" height=\"8.5\" rx=\"1.6\"/><rect x=\"9.9\" y=\"4\" width=\"4.2\" height=\"16.5\" rx=\"1.6\"/><rect x=\"16.3\" y=\"8.5\" width=\"4.2\" height=\"12\" rx=\"1.6\"/>", "plus": "<path d=\"M12 5v14M5 12h14\"/>", "spark": "<path d=\"M11 3.5c.6 4.1 2.6 6.1 6.7 6.7-4.1.6-6.1 2.6-6.7 6.7-.6-4.1-2.6-6.1-6.7-6.7 4.1-.6 6.1-2.6 6.7-6.7z\"/><path d=\"M18.3 14.8c.2 1.4.9 2.1 2.3 2.3-1.4.2-2.1.9-2.3 2.3-.2-1.4-.9-2.1-2.3-2.3 1.4-.2 2.1-.9 2.3-2.3z\"/>", "upload": "<path d=\"M12 15V4M7.5 8.5 12 4l4.5 4.5M4.5 14.5v3a3 3 0 0 0 3 3h9a3 3 0 0 0 3-3v-3\"/>", "check": "<path d=\"M5 12.6 9.6 17 19 7.4\"/>", "x": "<path d=\"M6.5 6.5l11 11M17.5 6.5l-11 11\"/>", "up": "<path d=\"M12 19V5M6 11l6-6 6 6\"/>", "retry": "<path d=\"M19.8 12.5A7.9 7.9 0 1 1 17.5 6.3\"/><path d=\"M19.7 3.8v3.9h-3.9\"/>", "ruler": "<rect x=\"2.5\" y=\"8\" width=\"19\" height=\"8\" rx=\"2.2\"/><path d=\"M6.5 8v3M10.5 8v4M14.5 8v3M18.5 8v4\"/>", "bolt": "<path d=\"M13.2 2.8 5 13.6h6.3l-.9 7.6 8.2-10.9h-6.3z\"/>", "ski": "<path d=\"M8 3.5v12M16 3.5v12M8 15.5l-2.5 5M16 15.5l2.5 5M5 6.5h6M13 6.5h6\"/>", "row": "<circle cx=\"6.5\" cy=\"13.5\" r=\"3\"/><path d=\"M3 18.5h18M9.5 13.5h10M15.5 13.5l-1.8-4H9.8\"/>", "jump": "<rect x=\"5\" y=\"14\" width=\"14\" height=\"6.5\" rx=\"1.8\"/><path d=\"M5.5 10.5C8 5.2 16 5.2 18.5 10.5M15.8 10.9l2.7-.4.4-2.6\"/>", "ball": "<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M8.6 4.2c-2.2 4.9-2.2 10.7 0 15.6M15.4 4.2c2.2 4.9 2.2 10.7 0 15.6\"/>", "walk": "<circle cx=\"13.2\" cy=\"4.5\" r=\"1.8\"/><path d=\"M11 21l1.9-6.2 2.6 2.4V21M12.9 14.8l.8-6.4-3.1 1.9-1.4 3.1M13.7 8.4l1.9 3.4 2.5.6\"/>", "sled": "<path d=\"M3.5 17.5h13.2a3.3 3.3 0 0 0 3.3-3.3M6.2 17.5v-6.8h7.6v6.8M8.6 10.7V7.2h2.8v3.5\"/>", "kettle": "<path d=\"M9 7.2a3 3 0 0 1 6 0\"/><path d=\"M8.2 9h7.6l1.4 2.6a6 6 0 1 1-10.4 0z\"/>", "medal": "<circle cx=\"12\" cy=\"15\" r=\"5.5\"/><path d=\"M8.6 3.5 12 9.5l3.4-6\"/><path d=\"M12 12.6l.8 1.6 1.7.2-1.3 1.2.3 1.7-1.5-.8-1.5.8.3-1.7-1.3-1.2 1.7-.2z\"/>", "heart": "<path d=\"M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z\"/>", "gear": "<path d=\"M18.47 10.69 L20.92 10.83 L20.92 13.17 L18.47 13.31 L17.50 15.65 L19.14 17.49 L17.49 19.14 L15.65 17.50 L13.31 18.47 L13.17 20.92 L10.83 20.92 L10.69 18.47 L8.35 17.50 L6.51 19.14 L4.86 17.49 L6.50 15.65 L5.53 13.31 L3.08 13.17 L3.08 10.83 L5.53 10.69 L6.50 8.35 L4.86 6.51 L6.51 4.86 L8.35 6.50 L10.69 5.53 L10.83 3.08 L13.17 3.08 L13.31 5.53 L15.65 6.50 L17.49 4.86 L19.14 6.51 L17.50 8.35Z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>", "snow": "<path d=\"M12.00 3.40L12.00 20.60\"/><path d=\"M19.45 7.70L4.55 16.30\"/><path d=\"M19.45 16.30L4.55 7.70\"/><path d=\"M12.00 17.60L10.59 19.90\"/><path d=\"M12.00 17.60L13.41 19.90\"/><path d=\"M7.15 14.80L4.45 14.73\"/><path d=\"M7.15 14.80L5.86 17.17\"/><path d=\"M7.15 9.20L5.86 6.83\"/><path d=\"M7.15 9.20L4.45 9.27\"/><path d=\"M12.00 6.40L13.41 4.10\"/><path d=\"M12.00 6.40L10.59 4.10\"/><path d=\"M16.85 9.20L19.55 9.27\"/><path d=\"M16.85 9.20L18.14 6.83\"/><path d=\"M16.85 14.80L18.14 17.17\"/><path d=\"M16.85 14.80L19.55 14.73\"/>", "bookmark": "<path d=\"M7 3.8h10a1.2 1.2 0 0 1 1.2 1.2v15.5L12 16.6l-6.2 3.9V5A1.2 1.2 0 0 1 7 3.8z\"/>", "ticket": "<path d=\"M4 7.5A1.5 1.5 0 0 1 5.5 6h13A1.5 1.5 0 0 1 20 7.5v2.3a2.2 2.2 0 0 0 0 4.4v2.3a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 16.5v-2.3a2.2 2.2 0 0 0 0-4.4z\"/><path d=\"M14.5 6v12\" stroke-dasharray=\"1.6 2\"/>", "flag": "<path d=\"M5.5 21V4M5.5 4.5h11.8l-2.2 4 2.2 4H5.5\"/>", "star": "<path d=\"m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.9z\"/>", "share": "<path d=\"M12 3.5v11M7.5 8 12 3.5 16.5 8M5 12.5v5a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3v-5\"/>"};
const ms = (k) => EMA[k] ? `<svg class="ic ms ema" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${EMA[k]}</svg>` : `<svg class="ic ms" viewBox="0 -960 960 960" fill="currentColor">${MS[k] || ''}</svg>`;
const LI = {
  pin: '<path d="M12 21s-6.5-6.1-6.5-11.2A6.5 6.5 0 0 1 12 3.3a6.5 6.5 0 0 1 6.5 6.5C18.5 14.9 12 21 12 21z"/><circle cx="12" cy="9.8" r="2.4"/>',
  pulse: '<path d="M8.5 4.5c1.6 0 2.4 1.6 2.4 3.6S10 12 8.6 12 6.2 10.2 6.2 8.1 6.9 4.5 8.5 4.5z"/><path d="M7 14.5h3.4l-.3 2.1a1.6 1.6 0 0 1-3.2-.2z"/><path d="M15.5 8.5c1.6 0 2.3 1.6 2.3 3.6s-.9 3.9-2.3 3.9-2.4-1.8-2.4-3.9.8-3.6 2.4-3.6z"/><path d="M14 18.5h3.4l-.2 1.4a1.7 1.7 0 0 1-3.3-.2z"/>',
  fire: '<path d="M12 3c.8 3.2 4.8 5.2 4.8 9.8a4.8 4.8 0 0 1-9.6 0c0-2.1 1-3.6 2.1-4.6.2 1.6 1.1 2.6 2.2 2.9C10.6 8.6 11 6 12 3z"/>',
  target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".8" fill="currentColor"/>',
  run: '<circle cx="14.5" cy="4.5" r="1.6"/><path d="M8.5 20.5l2.6-4.6 3 2.3.8 3.3M6.5 11.5l3-2.6 4.2 1.1 1.9 3 2.9.9M11.1 15.9 10 12"/>',
  bolt: '<path d="M13.2 2.8 5 13.6h6.3l-.9 7.6 8.2-10.9h-6.3z"/>',
  hybrid: '<path d="M7.2 8.8a3.2 3.2 0 1 0 0 6.4c2.7 0 6.9-6.4 9.6-6.4a3.2 3.2 0 1 1 0 6.4c-2.7 0-6.9-6.4-9.6-6.4z"/>',
  kettle: '<path d="M9 7.2a3 3 0 0 1 6 0"/><path d="M8.2 9h7.6l1.4 2.6a6 6 0 1 1-10.4 0z"/>',
  loop: '<path d="M16.5 3.5 19.5 6.5 16.5 9.5"/><path d="M4.5 11.5v-1.8a3.2 3.2 0 0 1 3.2-3.2h11.8"/><path d="M7.5 20.5 4.5 17.5 7.5 14.5"/><path d="M19.5 12.5v1.8a3.2 3.2 0 0 1-3.2 3.2H4.5"/>',
  star: '<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.9z"/>',
  spk: '<path d="M4.5 9.5h3.6L13 5.5v13l-4.9-4H4.5z"/><path d="M16.2 9.2a4 4 0 0 1 0 5.6M18.9 6.5a7.8 7.8 0 0 1 0 11"/>',
  mute: '<path d="M4.5 9.5h3.6L13 5.5v13l-4.9-4H4.5z"/><path d="m16.5 9.5 5 5M21.5 9.5l-5 5"/>',
};
const li = (n, cls = 'li') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${LI[n] || ''}</svg>`;
const G = {
  share: ms('share'),
  gear: ms('gear'),
  run: ms('run'), sprint: ms('sprint'), road: ms('road'), wave: ms('wave'), hybrid: ms('hybrid'), timer: ms('timer'), flame: ms('flame'),
  dumbbell: ms('dumbbell'), mic: ms('mic'), stop: ms('stop'), camera: ms('camera'), copy: ms('copy'), spark: ms('spark'), trophy: ms('trophy'),
  upload: ms('upload'), check: ms('check'), x: ms('x'), up: ms('up'), retry: ms('retry'), ruler: ms('ruler'), bolt: ms('bolt'),
  ski: ms('ski'), row: ms('row'), jump: ms('jump'), ball: ms('ball'), walk: ms('walk'), sled: ms('sled'), kettle: ms('kettle'), medal: ms('medal'), heart: ms('heart'),
  dot: '<span class="ic-dot"></span>',
};
const I3 = { run: '25', shoe: '25', road: '27', row: '02', ski: '03', sled: '04', sledpull: '05', jump: '06', farmer: '07', walk: '08', ball: '09', kettle: '10', barbell: '11', dumbbell: '32', timer: '30', flame: '31', hybrid: '38', wheel: '35', mic: '33', spark: '34', trophy: '36', medal: '20', cal: '21', target: '22', sprint: '26', bolt: '26', wave: '28', bike: '24', pulse: '28' };
const EX = { shoe: 'zapatilla', run: 'zapatilla', row: 'remo', ski: 'skierg', bike: 'bici', sled: 'trineo-empuje', sledpull: 'trineo-arrastre', jump: 'burpee', box: 'cajon', ball: 'wall-ball', farmer: 'farmer', kettle: 'kettlebell', walk: 'saco', barbell: 'peso-muerto', squat: 'sentadilla', deadlift: 'peso-muerto', press: 'press-militar', dumbbell: 'mancuernas', pullup: 'dominadas', pushup: 'flexiones', rope: 'comba', timer: 'cronometro' };
const i3 = (k) => `<img class="i3d" src="${EX[k] ? `icons/ex/${EX[k]}` : `icons/ema/i${I3[k] || '14'}`}.webp" alt="" decoding="async" draggable="false">`;
const hm = (m, big) => { m = Math.round(m || 0); const h = Math.floor(m / 60), r = m % 60, sm = (t) => (big ? `<small>${t}</small>` : `<small class="u">${t}</small>`);
  return h ? `${h}${sm('h')} ${r}${sm('min')}` : `${r}${sm('min')}`; };
const rpeBadge = (n) => (n ? `<span class="rpe-m" style="--c:${n <= 3 ? '#6bdb9a' : n <= 6 ? '#ffc95c' : n <= 8 ? '#ff9f4a' : '#ff6b6b'}" title="Esfuerzo ${n}/10" aria-label="Esfuerzo ${n} de 10"><span class="rpe-bars">${[2, 4, 6, 8, 10].map((t) => `<i class="${n >= t - 1 ? 'on' : ''}"></i>`).join('')}</span><b>${n}</b></span>` : '');
const medalB = (n) => `<span class="md md${n <= 3 ? n : 0}">${n}</span>`;


// ---------- Estado ----------
const S = {
  session: null, me: null, tab: 'hoy',
  tests: [], profiles: [], plan: [], records: [], sessions: [], qOff: 0, run: (() => { try { return localStorage.getItem('ema-run') === '1'; } catch { return false; } })(),
  calMode: 'semana', selDay: iso(new Date()), monthRef: firstOfMonth(new Date()),
  rankTest: null, authMode: 'login', recCat: 'Todo', statTab: '', volMode: 'mes', volOff: 0,
};

// ---------- Utilidades ----------
function iso(d) { const x = new Date(d); x.setMinutes(x.getMinutes() - x.getTimezoneOffset()); return x.toISOString().slice(0, 10); }
function parseDay(s) { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); }
function addDays(s, n) { const d = parseDay(s); d.setDate(d.getDate() + n); return iso(d); }
function firstOfMonth(d) { return iso(new Date(d.getFullYear(), d.getMonth(), 1)); }
function mondayOf(s) { const d = parseDay(s); const wd = (d.getDay() + 6) % 7; d.setDate(d.getDate() - wd); return iso(d); }
const DOW = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
const MONTHS = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
function niceDate(s) {
  const d = parseDay(s); const t = iso(new Date());
  if (s === t) return 'Hoy'; if (s === addDays(t, 1)) return 'Mañana'; if (s === addDays(t, -1)) return 'Ayer';
  const x = d.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' }); return x.charAt(0).toUpperCase() + x.slice(1);
}
function shortDate(s) { return parseDay(s).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: '2-digit' }); }
function esc(s) { return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

function fmtVal(v, kind) {
  v = Number(v);
  if (kind === 'time') {
    v = Math.round(v);
    const h = Math.floor(v / 3600), m = Math.floor((v % 3600) / 60), s = Math.round(v % 60);
    return h ? `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}` : `${m}:${String(s).padStart(2, '0')}`;
  }
  if (kind === 'reps') return `${v} reps`;
  if (kind === 'kg') return `${v} kg`;
  if (kind === 'distance') return v >= 1000 ? `${(v / 1000).toLocaleString('es-ES')} km` : `${v} m`;
  return String(v);
}
function parseVal(str, kind) {
  str = String(str).trim().replace(',', '.');
  if (!str) return NaN;
  if (kind === 'time') {
    const parts = str.split(/[:'´’]/).map(Number);
    if (parts.some(isNaN)) return NaN;
    if (parts.length === 1) return parts[0] * 60;            // "22" → 22 min
    return parts.reduce((acc, p) => acc * 60 + p, 0);       // "22:30" / "1:01:04"
  }
  return Number(str);
}
const better = (t, a, b) => (t.lower_is_better ? a < b : a > b);

function toastAction(msg, label, fn) {
  const el = document.createElement('div'); el.className = 'toast toast-a'; el.innerHTML = `<span>${esc(msg)}</span><button>${esc(label)}</button>`;
  el.querySelector('button').onclick = () => { fn(); el.remove(); };
  document.body.appendChild(el); setTimeout(() => el.remove(), 5000);
}
function toast(msg) {
  const el = document.createElement('div'); el.className = 'toast'; el.textContent = msg;
  document.body.appendChild(el); setTimeout(() => el.remove(), 2200);
}

// ---------- Datos ----------
// Fotos de perfil: se guardan en el móvil y solo se descargan las que han cambiado (comparando una huella)
let AV = {}; try { AV = JSON.parse(localStorage.getItem('ema-av') || '{}'); } catch {}
function applyAv() { (S.profiles || []).forEach((p) => { if (AV[p.id]?.src) p.avatar = AV[p.id].src; else delete p.avatar; }); if (S.me) S.me.avatar = AV[S.me.id]?.src || S.me.avatar; }
async function loadAvatars() {
  try {
    const { data: hs, error } = await sb.from('profile_av').select('id,h'); if (error || !hs) throw error;
    const empty = 'd41d8cd98f00b204e9800998ecf8427e', need = hs.filter((x) => x.h !== empty && AV[x.id]?.h !== x.h).map((x) => x.id);
    hs.forEach((x) => { if (x.h === empty) delete AV[x.id]; });
    if (need.length) { const { data } = await sb.from('profiles').select('id,avatar').in('id', need); (data || []).forEach((x) => { AV[x.id] = { h: hs.find((y) => y.id === x.id).h, src: x.avatar }; }); }
    try { localStorage.setItem('ema-av', JSON.stringify(AV)); } catch {}
  } catch { const { data } = await sb.from('profiles').select('id,avatar'); (data || []).forEach((x) => { if (x.avatar) AV[x.id] = { h: '', src: x.avatar }; }); }
}
async function loadAll() {
  const uid = S.session.user.id;
  const today = iso(new Date());
  // Todo en paralelo: una sola ida y vuelta a la base de datos
  // Lo secundario arranca a la vez que lo principal (antes iba en una segunda tanda)
  const side = [loadSteps(), loadFriends(), Promise.resolve(sb.from('retos').select('id,user_id,day,title').lt('day', today)).then((r) => { S.retosPast = r?.data || []; }).catch(() => {}), loadAvatars()];
  const [p, t, r, ses, , , rt, td] = await Promise.all([
    sb.from('profiles').select('id,email,name,is_admin,created_at,nick,birth,gender,box,share_sessions,share_records,lang').order('name'),
    sb.from('tests').select('*').order('name'),
    sb.from('records').select('*').order('day', { ascending: true }),
    sb.from('sessions').select('*').eq('user_id', uid).order('day', { ascending: false }).order('id', { ascending: false }).limit(3000),
    loadPlan(),
    loadProgs(),
    Promise.resolve(sb.from('retos').select('*').gte('day', today).order('day').order('id')).catch(() => ({ data: [] })),
    Promise.resolve(sb.from('todos').select('*').eq('user_id', uid).or(`day.eq.${today},done.eq.false`).order('id')).catch(() => ({ data: [] })),
  ]);
  S.profiles = p.data || []; applyAv(); S.tests = t.data || []; S.records = r.data || []; mergeAliasTests();
  S.me = S.profiles.find((x) => x.id === uid) || { id: uid, name: S.session.user.email, is_admin: false };
  S.sessions = ses.data || []; S.retos = rt?.data || []; S.todos = td?.data || [];
  Promise.all(side).then(() => { applyAv(); if (!document.querySelector('.sheet-bg')) render(); });
  await applySeeds();
  try { localStorage.setItem('ema-snap-' + uid, JSON.stringify({ profiles: S.profiles.map(({ avatar, ...x }) => x), tests: S.tests, records: S.records, sessions: S.sessions, plan: S.plan, retos: S.retos, todos: S.todos, steps: S.steps })); } catch {}
}
// Marcas que Claude deja preparadas para cargarse solas en la cuenta correspondiente (una sola vez)
const SEEDS = [
  { email: 'preparadoreducacionfisica@gmail.com', test: 'Maratón', kind: 'time', value: 13329, day: '2025-12-07', note: 'Maratón Valencia 2025 · media en 1:46:25' },
];
async function applySeeds() {
  const mine = SEEDS.filter((x) => (S.me.email || S.session.user.email || '').toLowerCase() === x.email);
  for (const x of mine) {
    let t = S.tests.find((z) => z.name === x.test);
    if (!t) { const r = await sb.from('tests').insert({ name: x.test, kind: x.kind, lower_is_better: true, created_by: S.me.id }).select().single(); if (r.error) continue; t = r.data; S.tests.push(t); }
    if (S.records.some((r) => r.user_id === S.me.id && r.test_id === t.id && Number(r.value) === x.value)) continue;
    const r = await sb.from('records').insert({ user_id: S.me.id, test_id: t.id, value: x.value, day: x.day, note: x.note }).select().single();
    if (!r.error) { S.records.push(r.data); S.records.sort((a, b) => a.day.localeCompare(b.day)); }
  }
}
async function loadPlan() {
  const from = addDays(iso(new Date()), -62), to = addDays(iso(new Date()), 120);
  const { data } = await sb.from('plan_items').select('*').eq('user_id', S.me?.id || S.session.user.id).gte('day', from).lte('day', to).order('day').order('id');
  S.plan = data || [];
}
const testById = (id) => S.tests.find((t) => t.id === id);
const shortName = (uid) => { const p = S.profiles.find((x) => x.id === uid); if (p?.nick) return p.nick; const w = (p?.name || 'Alguien').split(' '); return /^(el|la|los|las|the|de)$/i.test(w[0]) && w[1] ? w[0] + ' ' + w[1] : w[0]; };
const nameOf = (uid) => { const p = S.profiles.find((x) => x.id === uid); return (p?.nick || p?.name) || 'Alguien'; };
const avatarOf = (uid) => { const p = S.profiles.find((x) => x.id === uid); if (p?.avatar) return `<img class="avimg" src="${p.avatar}" alt="">`;
  return esc((nameOf(uid) || '?').trim().split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase()); };

// Pruebas duplicadas con nombre de lugar («5K Alboraya») cuentan como la distancia base («5K»)
function mergeAliasTests() {
  const base = (t) => { const m = t.kind === 'time' && String(t.name).trim().match(/^(\d+(?:[.,]\d+)?)\s*k(?:m)?\s+\S/i); if (!m) return null; const k = m[1].replace(',', '.'); return S.tests.find((b) => b.id !== t.id && b.kind === 'time' && new RegExp(`^${k.replace('.', '[.,]')}\\s*k(m)?$`, 'i').test(String(b.name).trim())); };
  const alias = new Map(); S.tests.forEach((t) => { const b = base(t); if (b) alias.set(t.id, b.id); });
  if (!alias.size) return;
  S.tests = S.tests.filter((t) => !alias.has(t.id));
  const seen = new Set(), out = [];
  S.records.map((r) => (alias.has(r.test_id) ? { ...r, test_id: alias.get(r.test_id) } : r)).forEach((r) => { const k = `${r.user_id}|${r.test_id}|${r.day}`; const prev = out.findIndex((o) => `${o.user_id}|${o.test_id}|${o.day}` === k); if (prev < 0) return out.push(r); if (r.note || r.splits) out[prev] = r; });
  S.records = out;
}
// Mejor marca por (usuario, prueba)
function bests(uid) {
  const out = new Map();
  for (const r of S.records) {
    if (uid && r.user_id !== uid) continue;
    const t = testById(r.test_id); if (!t) continue;
    const k = `${r.user_id}|${r.test_id}`; const cur = out.get(k);
    if (!cur || better(t, Number(r.value), Number(cur.value)) || (Number(r.value) === Number(cur.value) && r.day > cur.day)) out.set(k, r);
  }
  return out;
}

// ---------- Iconos ----------
const I = { hoy: ms('home'), cal: ms('cal'), ses: ms('run'), rec: ms('rank'), rank: ms('trophy'), admin: ms('plus') };

// ---------- Render principal ----------
function render() {
  if (!S.session) return renderAuth();
  const tabs = [['hoy', 'Hoy', I.hoy], ['cal', 'Agenda', I.cal], ['ses', 'Entrenos', I.ses], ['rank', 'Rendimiento', I.rec], ['retos', 'Retos', I.rank]];
  let body = '';
  if (S.tab === 'hoy') body = viewHoy();
  if (S.tab === 'cal') body = viewCal();
  if (S.tab === 'rec') { S.tab = 'rank'; S.perf = 'ind'; }
  if (S.tab === 'ses') body = viewSes();
  if (S.tab === 'rank') { const segP = `<div class="seg perf-seg"><button data-act="perf" data-k="grupo" class="${!['ind', 'retos', 'cmp'].includes(S.perf) ? 'on' : ''}">Grupo</button><button data-act="perf" data-k="ind" class="${S.perf === 'ind' ? 'on' : ''}">Individual</button><button data-act="perf" data-k="cmp" class="${S.perf === 'cmp' ? 'on' : ''}">Comparar</button></div>`;
    body = S.perf === 'cmp' ? `<h1>Rendimiento</h1>${segP}${viewCompare()}` : S.perf === 'retos' ? `<h1>Rendimiento</h1>${segP}${viewRetos()}` : S.perf === 'ind' ? viewStats().replace('<h1>Estadísticas</h1>', `<h1>Rendimiento</h1>${segP}`).replace('‹ Estadísticas', '‹ Individual') : viewRank().replace('<h1>Ranking</h1>', `<h1>Rendimiento</h1>${segP}`); }
  if (S.tab === 'retos') body = `<h1>Retos</h1><p class="sub">Hacia dónde vas. Cada día cuenta.</p>${viewRetos()}`;
  if (S.tab === 'rank' && S.perf === 'retos') S.perf = 'grupo';
  if (S.tab === 'admin') body = viewAdmin();
  if (S.tab !== 'hoy' && S.tab !== 'admin') { const t0 = new Date(), eb = `${(LANG === 'en' ? ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] : ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'])[t0.getDay()]} ${t0.getDate()} ${(LANG === 'en' ? ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'] : ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'])[t0.getMonth()]}`; body = body.replace('<h1>', `<div class="eyebrow">${eb}</div><h1 class="pt1">`); }
  const modeBar = `<div class="modebar"><button data-act="set-mode" data-r="0" class="${S.run ? '' : 'on'}">Todo</button><button data-act="set-mode" data-r="1" class="${S.run ? 'on' : ''}">${G.run}Run</button></div><button class="gear" data-act="settings" aria-label="Ajustes">${G.gear}</button>`;
  document.body.classList.toggle('run-mode', S.run);
  $app.innerHTML = modeBar + body + `<nav class="tabs"><div class="in">${tabs.map(([k, l, ic]) =>
    `<button data-tab="${k}" class="${S.tab === k ? 'on' : ''} ${k === 'retos' ? 'tab-retos' : ''}">${ic}${l}${k === 'retos' && nextRetoDays() !== null ? `<span class="tab-badge">${nextRetoDays()}d</span>` : ''}</button>`).join('')}</div></nav>`
    + (S.tab === 'rank' && S.perf === 'ind' && S.statTab === 'mt' ? `<button class="btn fab" data-act="new-record">+ Marca</button>` : '');
  if (S.tab === 'hoy' && S._anim !== S.tab + S.run) { document.querySelector('.hx')?.classList.add('anim'); countUp(); }
  S._anim = S.tab + S.run;
  navFx();
}
function speedFx() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelector('.spd-fx')?.remove(); const fx = document.createElement('div'); fx.className = 'spd-fx';
  fx.innerHTML = Array.from({ length: 22 }, (_, i) => `<i style="top:${(i * 4.6 + Math.random() * 3).toFixed(1)}%;width:${(18 + Math.random() * 42).toFixed(0)}%;animation-delay:${(Math.random() * 0.22).toFixed(2)}s;opacity:${(0.35 + Math.random() * 0.6).toFixed(2)}"></i>`).join('');
  document.body.appendChild(fx); document.body.classList.add('spd-in'); setTimeout(() => document.body.classList.remove('spd-in'), 650); setTimeout(() => fx.remove(), 900);
}
const TAB_T = { hoy: 'Hoy', cal: 'Agenda', ses: 'Entrenos', rank: 'Rendimiento', retos: 'Retos', admin: 'Admin' };
function navFx() {
  const inn = document.querySelector('nav.tabs .in'), on = inn?.querySelector('button.on');
  if (inn && on) { const ind = document.createElement('i'); ind.className = 'tab-ind'; inn.prepend(ind);
    const go = () => { ind.style.transform = `translateX(${on.offsetLeft}px)`; ind.style.width = on.offsetWidth + 'px'; };
    if (navFx.x != null) { ind.style.transition = 'none'; ind.style.transform = `translateX(${navFx.x}px)`; ind.style.width = navFx.w + 'px'; requestAnimationFrame(() => requestAnimationFrame(() => { ind.style.transition = ''; go(); })); } else go();
    navFx.x = on.offsetLeft; navFx.w = on.offsetWidth; }
  if (!navFx.on) { navFx.on = 1; addEventListener('scroll', () => document.body.classList.toggle('scr', window.scrollY > 64), { passive: true }); }
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    navFx.io = navFx.io || new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); navFx.io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' });
    const vh = innerHeight; $app.querySelectorAll('.s3d, .card, .car, .rtc, .hx-ses, .np, .pod-gap, .stp-row, .td-box, h2').forEach((el) => { if (el.getBoundingClientRect().top > vh) { el.classList.add('rv'); navFx.io.observe(el); } });
  }
  const cb = document.createElement('div'); cb.id = 'cbar'; cb.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' }); $app.appendChild(cb);
  cb.textContent = S.tab === 'hoy' ? (S.me?.name || '').split(' ')[0] || 'Hoy' : TAB_T[S.tab] || ''; document.body.classList.toggle('scr', window.scrollY > 64);
}

function itemCard(it) {
  return `<div class="card row ${it.done ? 'done' : ''}">
    ${it.kind === 'descanso' ? '<div style="width:30px"></div>' : `<button class="check ${it.done ? 'on' : ''}" data-act="toggle" data-id="${it.id}">${it.done ? G.check : ''}</button>`}
    <div class="grow">
      <div class="row" style="gap:8px"><span class="title" style="font-weight:700">${esc(it.title)}</span>${it.kind !== 'entreno' ? `<span class="pill ${it.kind}">${esc(it.kind)}</span>` : ''}</div>
      ${it.details ? `<div class="details">${esc(it.details)}</div>` : ''}
    </div><button class="link small" data-act="del-item" data-id="${it.id}" style="color:var(--muted);align-self:flex-start">${G.x}</button></div>`;
}

const QUOTES = [["No construyas confianza. Construye evidencias. La confianza llega como resultado de las evidencias.", "Alex Hormozi"], ["El volumen neutraliza la suerte.", "Alex Hormozi"], ["La mayoría de las personas necesitan más repeticiones de las que imaginan.", "Alex Hormozi"], ["El precio del éxito es estar dispuesto a parecer un principiante durante mucho tiempo.", "Alex Hormozi"], ["Cada promesa que te haces y cumples aumenta tu confianza.", "Alex Hormozi"], ["Si necesitas sentirte preparado para empezar, probablemente empezarás demasiado tarde.", "Alex Hormozi"], ["La constancia es el impuesto que pagas para sobrevivir al talento.", "Alex Hormozi"], ["Puedes pasarte toda la vida ocupado sin avanzar en aquello que realmente importa.", "Alex Hormozi"], ["El talento que admiras suele esconder miles de repeticiones que nunca viste.", "Alex Hormozi"], ["Una habilidad que todavía no tienes es un problema que puedes resolver.", "Alex Hormozi"], ["Si quieres resultados extraordinarios, tendrás que soportar una cantidad extraordinaria de aburrimiento.", "Alex Hormozi"], ["Antes de buscar una estrategia nueva, comprueba cuánto has explotado la anterior.", "Alex Hormozi"], ["La velocidad a la que aprendes depende de cuántas veces actúas, observas y corriges.", "Alex Hormozi"], ["Cuantas más oportunidades persigues simultáneamente, menos aprovechas cada una.", "Alex Hormozi"], ["Tu competencia puede copiar tu estrategia. Le costará mucho más copiar tu ritmo de ejecución.", "Alex Hormozi"], ["Una oferta gana valor cuando aumenta la probabilidad percibida de conseguir el resultado.", "Alex Hormozi"], ["Reduce el tiempo que necesita tu cliente para experimentar su primera victoria.", "Alex Hormozi"], ["Vender resulta más sencillo cuando entiendes el problema mejor que quien lo sufre.", "Alex Hormozi"], ["La mejor publicidad que puedes hacer es conseguir resultados que merezca la pena contar.", "Alex Hormozi"], ["Cuanto más específico sea el problema que resuelves, más fácil será explicar tu valor.", "Alex Hormozi"], ["Regala conocimiento útil y cobra por facilitar su aplicación.", "Alex Hormozi"], ["Tu precio también comunica lo que crees que vale tu producto.", "Alex Hormozi"], ["Es difícil que alguien compre tu solución si todavía no entiende cuánto le cuesta su problema.", "Alex Hormozi"], ["Multiplica lo que funciona, mejóralo y después experimenta con algo nuevo.", "Alex Hormozi"], ["La confianza del futuro se construye con el trabajo que haces cuando todavía dudas de ti.", "Alex Hormozi"], ["Impaciencia con las acciones, paciencia con los resultados.", "Naval Ravikant"], ["Escapa de la competencia a través de la autenticidad.", "Naval Ravikant"], ["El deseo es un contrato que haces contigo mismo para ser infeliz hasta que consigues aquello que deseas.", "Naval Ravikant"], ["Lee lo que te gusta hasta que te guste leer.", "Naval Ravikant"], ["Leer es más rápido que escuchar. Hacer es más rápido que observar.", "Naval Ravikant"], ["La verdadera riqueza consiste en poder decidir qué haces con tu tiempo.", "Naval Ravikant"], ["El éxito pierde atractivo cuando tienes que sacrificar permanentemente tu tranquilidad para mantenerlo.", "Naval Ravikant"], ["Construye activos capaces de generar valor mientras duermes.", "Naval Ravikant"], ["Busca relaciones que sean mejores dentro de diez años que dentro de diez días.", "Naval Ravikant"], ["El interés compuesto también existe en el conocimiento, las relaciones y la reputación.", "Naval Ravikant"], ["Aquello que haces por diversión puede convertirse en una ventaja profesional extraordinaria.", "Naval Ravikant"], ["Aprende a generar valor sin depender exclusivamente de las horas que trabajas.", "Naval Ravikant"], ["El conocimiento más valioso suele encontrarse siguiendo una curiosidad genuina.", "Naval Ravikant"], ["Ser diferente puede resultar mucho más rentable que intentar ser ligeramente mejor.", "Naval Ravikant"], ["Elige cuidadosamente a las personas con las que quieres compartir tus próximos veinte años.", "Naval Ravikant"], ["La capacidad de pensar con claridad aumenta de valor cuando tienes herramientas para multiplicar tus decisiones.", "Naval Ravikant"], ["Puedes comprar muchas cosas con dinero, pero tendrás que aprender a estar en paz contigo mismo.", "Naval Ravikant"], ["Cuanto menos te preocupa impresionar a los demás, más libertad tienes para construir tu propia vida.", "Naval Ravikant"], ["Una agenda completamente llena deja poco espacio para tener ideas originales.", "Naval Ravikant"], ["Trabaja con intensidad cuando tengas claridad y descansa lo suficiente para recuperarla.", "Naval Ravikant"], ["Cada deseo innecesario añade una nueva condición a tu felicidad.", "Naval Ravikant"], ["Aprende a disfrutar de las cosas que ya tienes antes de necesitar conseguir otras.", "Naval Ravikant"], ["El estatus exige que alguien quede por debajo. La creación de riqueza permite que todos ganen.", "Naval Ravikant"], ["Una de las mejores inversiones que puedes hacer es aprender a aprender.", "Naval Ravikant"], ["¿De qué sirve conseguir la vida que querías si eres incapaz de disfrutarla?", "Naval Ravikant"], ["La disciplina equivale a libertad.", "Jocko Willink"], ["¿Por dónde empiezas? Aquí y ahora.", "Jocko Willink"], ["La decisión de levantarte cuando suena el despertador es la primera batalla del día.", "Jocko Willink"], ["La motivación cambia cada mañana. Tus compromisos pueden mantenerse.", "Jocko Willink"], ["Cuando tengas demasiados problemas, establece prioridades y ejecuta.", "Jocko Willink"], ["Deja de buscar culpables y empieza a identificar qué puedes corregir.", "Jocko Willink"], ["Cuanto más tiempo dedicas a justificarte, menos tiempo tienes para resolver el problema.", "Jocko Willink"], ["La responsabilidad empieza cuando aceptas que tu respuesta depende de ti.", "Jocko Willink"], ["Si el plan es demasiado complicado para explicarlo, será difícil ejecutarlo bajo presión.", "Jocko Willink"], ["Tu ego puede impedirte aprender precisamente aquello que más necesitas.", "Jocko Willink"], ["Cuando las emociones te desborden, da un paso atrás y recupera la perspectiva.", "Jocko Willink"], ["Un buen líder permite que los demás aprendan a tomar decisiones.", "Jocko Willink"], ["La humildad te permite descubrir errores antes de que se conviertan en derrotas.", "Jocko Willink"], ["La disciplina que aplicas cuando todo va bien te prepara para cuando todo vaya mal.", "Jocko Willink"], ["Si has cometido un error, reconoce tu parte, corrígela y continúa.", "Jocko Willink"], ["Un mal desayuno no tiene por qué convertirse en un mal día entero.", "Jocko Willink"], ["Las excusas pueden proteger tu orgullo mientras destruyen tu progreso.", "Jocko Willink"], ["Simplifica tus decisiones antes de que llegue el momento de tomarlas.", "Jocko Willink"], ["La confianza de un equipo se construye cumpliendo pequeños compromisos.", "Jocko Willink"], ["Si una estrategia falla, cambia la estrategia sin abandonar la misión.", "Jocko Willink"], ["Cuando algo sale mal, busca inmediatamente qué oportunidad de mejora acaba de aparecer.", "Jocko Willink"], ["La capacidad de mantener la calma también se entrena.", "Jocko Willink"], ["Los estándares de un equipo dependen de lo que sus responsables están dispuestos a tolerar.", "Jocko Willink"], ["Si quieres libertad financiera, necesitas disciplina financiera.", "Jocko Willink"], ["Haz hoy lo que habías decidido hacer antes de que aparecieran las ganas de abandonar.", "Jocko Willink"], ["No te elevas al nivel de tus objetivos. Caes al nivel de tus sistemas.", "James Clear"], ["Cada acción que realizas es un voto a favor de la persona en la que deseas convertirte.", "James Clear"], ["Los ganadores y los perdedores tienen los mismos objetivos.", "James Clear"], ["Nunca falles dos veces seguidas.", "James Clear"], ["El entorno es la mano invisible que moldea el comportamiento humano.", "James Clear"], ["Tienes que estandarizar antes de optimizar.", "James Clear"], ["Tus resultados actuales cuentan la historia de tus hábitos anteriores.", "James Clear"], ["Una pequeña mejora diaria puede transformar por completo tu trayectoria.", "James Clear"], ["Los hábitos que parecen insignificantes hoy pueden determinar dónde estarás dentro de cinco años.", "James Clear"], ["Es mucho más fácil cambiar de comportamiento cuando cambia la imagen que tienes de ti mismo.", "James Clear"], ["Reduce una tarea hasta que empezar resulte extraordinariamente sencillo.", "James Clear"], ["Prepara tu entorno para que la decisión correcta sea también la más cómoda.", "James Clear"], ["La primera victoria consiste en aparecer. Después podrás mejorar.", "James Clear"], ["Un hábito necesita sobrevivir a tus peores días para transformar tus mejores años.", "James Clear"], ["Cada repetición facilita la siguiente.", "James Clear"], ["La recompensa inmediata ayuda a mantener comportamientos cuyos beneficios tardan en llegar.", "James Clear"], ["Muchas personas abandonan durante el periodo en el que están progresando sin poder verlo todavía.", "James Clear"], ["Diseña tus hábitos teniendo en cuenta los días en los que tendrás menos energía.", "James Clear"], ["Cuanto más visible sea tu progreso, más fácil será mantenerlo.", "James Clear"], ["Planificar puede darte sensación de avance incluso cuando todavía no has producido ningún resultado.", "James Clear"], ["La preparación se convierte en procrastinación cuando sustituye indefinidamente a la práctica.", "James Clear"], ["Elige un entorno en el que el comportamiento que deseas sea lo habitual.", "James Clear"], ["Conseguir un objetivo cambia un resultado. Mejorar un sistema cambia los siguientes.", "James Clear"], ["Los pequeños errores también tienen interés compuesto.", "James Clear"], ["Tu identidad se construye cada día con las acciones que repites cuando nadie está mirando.", "James Clear"]];
function quoteOfDay() { const d = parseDay(iso(new Date())); const n = Math.floor(d.getTime() / 864e5); const k = (n + S.qOff) * 37; return QUOTES[((k % QUOTES.length) + QUOTES.length) % QUOTES.length]; }
function streak() {
  const doneDays = new Set(S.plan.filter((i) => i.done).map((i) => i.day));
  let d = iso(new Date()), n = 0; if (!doneDays.has(d)) d = addDays(d, -1);
  while (doneDays.has(d)) { n++; d = addDays(d, -1); }
  return n;
}
const RUN_TYPES = ['rodaje', 'series', 'larga', 'fartlek'];
const isRunTest = (t) => t && t.kind === 'time' && /(^|\b)(\d+([.,]\d+)?\s?k(m)?|maratón|maraton|media|milla|\d+\s?m)\b/i.test(t.name) && !/hyrox|deka|wall|skierg|remo|flexion/i.test(t.name);
const visSessions = () => (S.run ? S.sessions.filter((x) => RUN_TYPES.includes(x.type) || (x.type !== 'fuerza' && sesKm(x) > 0)) : S.sessions);
// Segundos corriendo de una sesión (para el modo Run: solo cuenta la parte de carrera)
function runSecs(x) { const d = x.data || {};
  if (['rodaje', 'larga', 'fartlek'].includes(x.type)) return d.secs || (d.min ? d.min * 60 : 0);
  if (x.type === 'series') return (d.times || []).reduce((a, t) => a + t, 0);
  if (x.type === 'hibrido' && Array.isArray(d.parts)) return d.parts.reduce((a, pp) => a + (['rodaje', 'larga', 'fartlek', 'series'].includes(pp.type) ? runSecs(pp) : 0), 0);
  return 0; }
const testKm = (t) => {
  if (!t || t.kind !== 'time' || /hyrox|deka|wall|skierg|remo|flexion|burpee/i.test(t.name)) return 0;
  if (/marat[oó]n/i.test(t.name) && !/media/i.test(t.name)) return 42.195;
  if (/media/i.test(t.name)) return 21.0975;
  const m = t.name.match(/(\d+(?:[.,]\d+)?)\s*(k|km)\b/i); if (m) return Number(m[1].replace(',', '.'));
  const mm = t.name.match(/(\d+)\s*m\b/i); if (mm) return Number(mm[1]) / 1000;
  return 0;
};
const paceOf = (t, v) => { const k = testKm(t); return k && k !== 1 ? `${fmtVal(v / k, 'time')}/km` : ''; };
const visTest = (t) => !S.run || isRunTest(t);
function viewHoy() {
  const today = iso(new Date());
  const items = S.plan.filter((i) => i.day === today);
  const upcoming = S.plan.filter((i) => i.day > today && (i.kind === 'carrera' || i.kind === 'test')).slice(0, 4);
  const first = (S.me?.name || S.me?.nick || '').split(' ')[0];
  const mon = mondayOf(today), sun = addDays(mon, 6);
  const wk = S.plan.filter((i) => i.day >= mon && i.day <= sun && i.kind !== 'descanso');
  const wkDone = wk.filter((i) => i.done).length;
  const pbs = bests(S.me.id).size;
  const [q, who] = quoteOfDay();
  return homeTop(today, mon, first, items, upcoming, q, who);
}

function homeTop(today, mon, first, items, upcoming, q, who) {
  const all = visSessions();
  const days = [0, 1, 2, 3, 4, 5, 6].map((n) => addDays(mon, n));
  const wk = all.filter((x) => x.day >= mon && x.day <= addDays(mon, 6));
  const prevMon = addDays(mon, -7), dow = Math.max(0, Math.round((parseDay(today) - parseDay(mon)) / 864e5));
  const prevSame = all.filter((x) => x.day >= prevMon && x.day <= addDays(prevMon, dow));
  const km = wk.reduce((a, x) => a + sesKm(x), 0), kmPrev = prevSame.reduce((a, x) => a + sesKm(x), 0);
  const kmPrevFull = all.filter((x) => x.day >= prevMon && x.day < mon).reduce((a, x) => a + sesKm(x), 0);
  const mins = S.run ? wk.reduce((a, x) => a + runSecs(x), 0) / 60 : wk.reduce((a, x) => a + sesMin(x), 0);
  const pk = wk.filter((x) => runSecs(x) > 0 && sesKm(x) > 0), paceW = S.run && pk.length ? pk.reduce((a, x) => a + runSecs(x), 0) / pk.reduce((a, x) => a + (x.type === 'hibrido' ? (x.data.parts || []).reduce((q, pp) => q + (['rodaje', 'larga', 'fartlek'].includes(pp.type) ? Number(pp.data?.km) || 0 : pp.type === 'series' ? (pp.data.dist * pp.data.reps) / 1000 : 0), 0) : sesKm(x)), 0) : 0;
  const rp = wk.filter((x) => x.rpe), rpe = rp.length ? rp.reduce((a, x) => a + x.rpe, 0) / rp.length : 0;
  const diff = km - kmPrev;
  const goal = kmPrevFull > 0 ? kmPrevFull : Math.max(km, 1), pct = Math.min(1, km / goal);
  const perKm = days.map((d) => all.filter((x) => x.day === d).reduce((a, x) => a + sesKm(x), 0));
  const perMin = days.map((d) => all.filter((x) => x.day === d).reduce((a, x) => a + sesMin(x), 0));
  const mx = Math.max(1, ...perKm), mxm = Math.max(1, ...perMin);
  const sel = S.homeDay && days.includes(S.homeDay) ? S.homeDay : today;
  const selS = all.filter((x) => x.day === sel);
  const fmt1 = (v) => v.toLocaleString('es-ES', { maximumFractionDigits: 1 });
  const R = 54, C = 2 * Math.PI * R;
  const last = all[0];
  const sCard = sesMini;
  return `<div class="hx-head${S.me?.id === ERG_ME ? " hx-min" : ""}"><div class="brand light bl">${brandMarkSvg()}<span>enmovimientoaprendo</span></div>
      <h1 class="hx-hi"><span class="hx-avw"><span class="hx-av" data-act="settings">${avatarOf(S.me.id)}</span>${XMAS ? '<i class="xm-hat" aria-hidden="true"></i>' : ''}</span><span class="hx-gw">${greetWord()}${first ? ', ' + esc(first) : ''}</span></h1><p class="hx-warm">${warmLine()}</p><p class="hero-date">${(() => { const x = parseDay(today).toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' }); return x.charAt(0).toUpperCase() + x.slice(1); })()}</p>${hoyChips()}</div>
    <div class="hx" data-tilt="s">
      <div class="hx-top">
        <div class="hx-ring"><svg viewBox="0 0 128 128"><defs><linearGradient id="hxg" x1="0" y1="0" x2="1" y2="1">${S.run ? '<stop offset="0" stop-color="#d4f1ff"/><stop offset=".55" stop-color="#5cc8ff"/><stop offset="1" stop-color="#2f6bff"/>' : '<stop offset="0" stop-color="#ffe3a3"/><stop offset=".55" stop-color="#f5c76b"/><stop offset="1" stop-color="#d9893a"/>'}</linearGradient></defs>
          <circle cx="64" cy="64" r="${R + 9}" class="tik"/><circle cx="64" cy="64" r="${R}" class="trk"/><circle cx="64" cy="64" r="${R}" class="arc" stroke="url(#hxg)" style="stroke-dasharray:${C};--off:${C * (1 - pct)};--c0:${C}"/>${pct > 0.02 ? `<circle cx="${(64 + R * Math.cos(2 * Math.PI * pct)).toFixed(1)}" cy="${(64 + R * Math.sin(2 * Math.PI * pct)).toFixed(1)}" r="7.5" class="dot"/>` : ''}</svg>
          <div class="hx-km"><b data-count="${km}">${fmt1(km)}</b><span>km semana</span></div></div>
        <div class="hx-side">
          ${kmPrevFull > 0 || kmPrev > 0 ? `<div class="hx-delta ${diff >= 0 ? 'up' : 'down'}">${diff >= 0 ? '▲' : '▼'} ${fmt1(Math.abs(diff))} km<small>vs. semana pasada a estas alturas</small></div>` : `<div class="hx-delta up">${km > 0 ? '¡Semana en marcha!' : 'Semana por estrenar'}<small>la semana pasada no registraste km</small></div>`}
          ${S.me?.id === ERG_ME ? ergSide(wk) : `<div class="hx-mini"><div><b data-count="${wk.length}">${wk.length}</b><span>sesiones</span></div><div><b>${hm(mins)}</b><span>tiempo</span></div>${S.run ? (paceW > 0 && isFinite(paceW) ? `<div class="hx-rpe"><b>${fmtVal(paceW, 'time')}</b><span>min/km</span></div>` : '') : rpe ? `<div class="hx-rpe"><b>${fmt1(rpe)}</b><span>RPE</span></div>` : ''}</div>`}
        </div>
      </div>
      ${S.me?.id === ERG_ME ? '' : ergChips(wk)}
      <div class="hx-bars">${days.map((d, i) => { const has = all.some((x) => x.day === d); const h = perKm[i] ? 14 + (perKm[i] / mx) * 86 : perMin[i] ? 10 + (perMin[i] / mxm) * 40 : has ? 16 : 3;
        return `<button class="hb ${d === sel ? 'sel' : ''} ${d === today ? 'today' : ''} ${d > today ? 'fut' : ''}" data-act="home-day" data-d="${d}"><em>${perKm[i] ? fmt1(perKm[i]) : ''}</em><i style="--h:${h}%" class="${perKm[i] ? 'km' : has ? 'gym' : 'z'}"></i><span>${DOW[i]}</span></button>`; }).join('')}</div>
      <div class="hx-day"><div class="hx-dl">${sel === today ? 'Hoy' : esc(niceDate(sel))}</div>
        ${selS.length ? selS.map(sCard).join('') : sel === today ? `<button class="hx-empty hx-go" data-act="ai-paste">Aún no has entrenado hoy · <b>Registrar</b></button>` : `<div class="hx-empty">${sel > today ? 'Día por venir.' : 'Sin sesiones este día.'}</div>`}</div>
    </div>
    <div class="hx-acts mini">
      <button data-act="ai-paste"><span class="tile3d">${i3('mic')}</span><b>Registrar</b></button>
      <button data-act="gen"><span class="tile3d">${i3('spark')}</span><b>Crear</b></button>
      <button data-act="roulette"><span class="tile3d">${i3('wheel')}</span><b>Ruleta</b></button>
    </div>
    ${newPlanBlock(today)}${todoBlock(today)}${stepsCard()}
    <h2>Te toca hoy</h2>
    ${pgDayHtml(today, 1)}
    ${items.length ? items.map(itemCard).join('') : S.pitems.some((i) => i.day === today) ? '' : (S.sessions.some((x) => x.day === today && x.user_id === S.me.id) ? `<div class="card empty done-today">Hoy ya has entrenado 💪 Nada más en el plan.</div>` : `<div class="card empty">Hoy no tienes nada planificado. Crea un entreno o gira la ruleta.</div>`)}
    ${upcoming.length ? `<h2>Próximas citas</h2>${upcoming.map((i) => `<div class="card row"><span class="pill ${i.kind}">${esc(i.kind)}</span><div class="grow"><b>${esc(i.title)}</b><div class="muted small">${esc(niceDate(i.day))}</div></div></div>`).join('')}` : ''}
    <div class="quote"><div class="qmark">“</div><p>${esc(q)}</p><div class="row"><span class="grow">— ${esc(who)}</span><button class="qnext" data-act="next-quote">Otra ↻</button></div></div>`;
}

// ¿Este entreno de carrera es récord en alguna distancia?
function sesPB(x) {
  const d = x.data || {}; if (!['rodaje', 'larga', 'fartlek'].includes(x.type) || !(d.km > 0 && d.secs > 0)) return null;
  const ALL = [...(S.sessions || []), ...(S.fses || [])];
  for (const t of S.tests || []) { const k = testKm(t); if (!k || d.km < k * 0.995 || d.km > k * 1.035) continue;
    const inR = (z) => ['rodaje', 'larga', 'fartlek'].includes(z.type) && z.user_id === x.user_id && z.data?.secs > 0 && z.data.km >= k * 0.995 && z.data.km <= k * 1.035;
    if (ALL.some((z) => z.id !== x.id && inR(z) && z.data.secs / z.data.km * k < d.secs / d.km * k && z.day <= x.day)) continue;
    if (S.records.some((r) => r.user_id === x.user_id && r.test_id === t.id && r.day < x.day && Number(r.value) < d.secs)) continue;
    return t.short || t.name; }
  return null;
}
function sesMini(x) { const t = stOf(x), f = (v) => v.toLocaleString('es-ES', { maximumFractionDigits: 1 }), d = x.data || {};
  const pb = sesPB(x), pro = (pb || d.race) && d.km > 0 && d.secs > 0;
  const right = pro ? `<b class="hx-time">${fmtVal(d.secs, 'time')}<small>${pace(d.secs, d.km)}</small></b>` : sesKm(x) ? `<b>${f(sesKm(x))}<small> km</small></b>` : sesMin(x) ? `<b>${Math.round(sesMin(x))}<small> min</small></b>` : '';
  return `<div class="hx-ses${pb ? ' pb' : ''}" data-act="open-session" data-sw="ses" data-id="${x.id}" style="--c:${t.color}"><span class="hx-si">${t.icon}</span><div class="grow" style="min-width:0"><div class="hx-st">${esc(typeLabel(x, t))}${pb ? `<span class="pb-tag">${i3('trophy')}Récord ${esc(pb)}</span>` : ''}</div><div class="hx-sn">${esc(runTitle(x) || sessionTitle(x))}</div>${d.place || d.elev ? `<div class="hx-pl">${d.place ? `${li('pin')}${esc(d.place)}` : ''}${d.elev ? `<b class="hx-el">↑ ${d.elev} m D+</b>` : ''}</div>` : ''}</div>${right}</div>`; }

function newPlanBlock(today) {
  let seen = 0; try { seen = Number(localStorage.getItem('ema-seen-plan-' + S.me.id) || 0); } catch {}
  const nw = S.plan.filter((i) => i.id > seen && i.day >= today);
  if (!nw.length) return '';
  const fd = (d) => { const x = parseDay(d); return x.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric' }); };
  return `<div class="np"><div class="np-h"><span class="np-dot"></span><b>${nw.length === 1 ? 'Tienes un entreno nuevo' : `Tienes ${nw.length} entrenos nuevos`}</b></div>
    ${nw.slice(0, 4).map((i) => `<div class="np-r"><span class="np-d cap1">${fd(i.day)}</span><span class="np-t">${esc(i.title)}</span></div>`).join('')}
    <div class="np-b"><button class="btn" data-act="np-see">Ver en Agenda</button><button class="btn ghost" data-act="np-ok">Entendido</button></div></div>`;
}
function todoBlock(today) {
  const L = (S.todos || []).filter((t) => t.day === today || (t.day < today && !t.done));
  const next = (S.todos || []).filter((t) => t.day > today && !t.done).sort((a, b) => a.day.localeCompare(b.day));
  const nod = (S.todos || []).filter((t) => !t.day && !t.done);
  const tom = addDays(today, 1), dl = (d) => (d === tom ? 'Mañana' : parseDay(d).toLocaleDateString('es-ES', { weekday: 'short', day: 'numeric' }));
  const done = L.filter((t) => t.done).length;
  return `<div class="td"><div class="td-h"><b>Mis tareas de hoy</b>${L.length ? `<span>${done}/${L.length}</span>` : ''}</div>
    ${L.length ? `<div class="td-bar"><i style="width:${(done / L.length) * 100}%"></i></div>` : ''}
    ${L.map((t) => `<div class="td-r ${t.done ? 'ok' : ''}" data-sw="todo" data-id="${t.id}"><button class="td-c" data-act="todo-t" data-id="${t.id}" aria-label="Hecha">${t.done ? G.check : ''}</button><span class="td-t">${esc(t.text)}${t.day < today ? '<em>de antes</em>' : ''}</span><button class="td-d" data-act="todo-d" data-id="${t.id}" aria-label="Borrar">${G.x}</button></div>`).join('')}
    ${next.length ? `<div class="td-nx"><div class="td-nh">Próximas</div>${next.slice(0, 6).map((t) => `<div class="td-r td-f" data-sw="todo" data-id="${t.id}"><span class="td-dl cap1">${dl(t.day)}</span><span class="td-t">${esc(t.text)}</span><button class="td-d" data-act="todo-d" data-id="${t.id}" aria-label="Borrar">${G.x}</button></div>`).join('')}</div>` : ''}
    ${nod.length ? `<div class="td-nx"><div class="td-nh">Pendientes</div>${nod.map((t) => `<div class="td-r" data-sw="todo" data-id="${t.id}"><button class="td-c" data-act="todo-t" data-id="${t.id}" aria-label="Hecha"></button><span class="td-t">${esc(t.text)}</span><button class="td-d" data-act="todo-d" data-id="${t.id}" aria-label="Borrar">${G.x}</button></div>`).join('')}</div>` : ''}
    <form class="td-add" data-form="todo"><input id="td-in" placeholder="Añadir tarea…" maxlength="120" autocomplete="off"><button type="submit" aria-label="Añadir">${ms('plus')}</button></form></div>`;
}

function countUp() {
  document.querySelectorAll('[data-count]').forEach((el) => {
    const to = Number(el.dataset.count); if (!(to > 0)) return;
    const dec = to % 1 ? 1 : 0, t0 = performance.now(), dur = 900;
    const step = (t) => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = (to * e).toLocaleString('es-ES', { minimumFractionDigits: dec, maximumFractionDigits: dec }); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
}

function dotsFor(day) {
  const ses = S.sessions.filter((x) => x.day === day).slice(0, 3).map((x) => `<span class="dot ses" style="background:${(stOf(x)).color}"></span>`).join('');
  const tdot = (S.todos || []).some((t) => t.day === day && !t.done) ? '<span class="dot tdo"></span>' : '';
  return tdot + pgDots(day) + ses + S.plan.filter((i) => i.day === day).slice(0, 4 - Math.min(3, S.sessions.filter((x) => x.day === day).length)).map((i) => `<span class="dot ${i.kind} ${i.done ? 'ok' : ''}"></span>`).join('');
}

function legendFor() {
  const types = [...new Set(S.sessions.filter((x) => x.user_id === S.me.id).slice(0, 80).map((x) => x.type))].filter((t) => STYPES[t]).slice(0, 5);
  return `<div class="legend">${types.map((t) => `<span><i class="dot" style="background:${STYPES[t].color}"></i>${esc(STYPES[t].label)}</span>`).join('')}<span><i class="dot pl"></i>Plan</span><span><i class="dot carrera"></i>Carrera</span><span><i class="dot tdo"></i>Tarea</span></div>`;
}
// ---------- Agenda: días de reto ----------
const retoOn = (d) => (S.retos || []).filter((r) => r.day === d);
const retoMine = (d) => retoOn(d).some((r) => r.user_id === S.me?.id);
function retoBanner(list, big) {
  if (!list.length) return '';
  const r = list.find((z) => z.user_id === S.me?.id) || list[0], cat = retoCat(r), [c1, c2, ic] = RETO_C[cat] || RETO_C.Otros;
  const at = `${r.day}T${(r.hora || '09:00').slice(0, 5)}:00`, past = new Date(at) < Date.now() && r.day < iso(new Date());
  const who = [...new Set(list.map((z) => z.user_id))];
  const dd = parseDay(r.day), dlabel = dd.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });
  return `<button class="rban ${big ? 'big' : ''}" style="--r1:${retoMine(r.day) ? '#f5c76b' : c1};--r2:${retoMine(r.day) ? '#d9893a' : c2}" ${big ? 'data-tab="retos"' : `data-act="day" data-d="${r.day}"`}>
    <span class="rban-glow"></span>
    <span class="rban-ic">${ic}</span>
    <span class="rban-t"><em>${past ? 'Reto' : 'Día de reto'} · ${esc(cat)}</em><b>${esc(r.title)}</b><small class="cap1">${esc(dlabel)}${r.hora ? ` · ${esc(r.hora.slice(0, 5))}` : ''}</small></span>
    <span class="rban-r">${(() => { const g0 = { day: r.day, list }, mineR = retoResults(g0).find((o) => o.uid === S.me?.id); return mineR ? `<b>${fmtVal(mineR.secs, 'time')}</b>` : past ? '' : `<b data-cds="${at}">${cdShort(at)}</b>`; })()}<span class="rban-av">${who.slice(0, 4).map((id) => `<i>${avatarOf(id)}</i>`).join('')}</span></span>
  </button>`;
}
function viewCal() {
  const today = iso(new Date());
  let grid = '';
  if (S.calMode === 'semana') {
    const mon = mondayOf(S.selDay);
    grid = `<div class="mhead"><button data-act="wk" data-n="-7">‹</button><b>${shortDate(mon)} – ${shortDate(addDays(mon, 6))}</b><button data-act="wk" data-n="7">›</button></div>
      <div class="week">${[0,1,2,3,4,5,6].map((n) => { const d = addDays(mon, n);
        return `<div class="wday ${d === S.selDay ? 'sel' : ''} ${d === today ? 'today' : ''} ${retoOn(d).length ? 'reto' : ''} ${retoMine(d) ? 'mine' : ''}" data-act="day" data-d="${d}">${retoOn(d).length ? `<span class="rtag">${li('target')}</span>` : ''}<div class="d">${DOW[n]}</div><div class="n">${parseDay(d).getDate()}</div>${(() => { const k = S.sessions.filter((z) => z.day === d).reduce((a, z) => a + sesKm(z), 0); return k ? `<div class="wkm">${k.toLocaleString('es-ES', { maximumFractionDigits: 1 })}</div>` : ''; })()}<div class="dots">${dotsFor(d)}</div></div>`; }).join('')}</div>`;
  } else {
    const m0 = parseDay(S.monthRef), start = mondayOf(S.monthRef);
    let cells = DOW.map((d) => `<div class="h">${d}</div>`).join('');
    for (let n = 0; n < 42; n++) {
      const d = addDays(start, n); const dd = parseDay(d);
      if (n >= 35 && dd.getMonth() !== m0.getMonth()) break;
      const heat = (() => { const L = S.sessions.filter((z) => z.day === d); if (!L.length) return 0; const m = L.reduce((a, z) => a + (sesMin(z) || sesKm(z) * 5.5), 0); return Math.min(1, 0.25 + m / 120); })();
      cells += `<div class="mday ${dd.getMonth() !== m0.getMonth() ? 'out' : ''} ${d === today ? 'today' : ''} ${d === S.selDay ? 'sel' : ''} ${heat ? 'hot' : ''} ${retoOn(d).length ? 'reto' : ''} ${retoMine(d) ? 'mine' : ''}" style="${heat ? `--h:${heat.toFixed(2)}` : ''}" data-act="day" data-d="${d}">${dd.getDate()}${(() => { const k = S.sessions.filter((z) => z.day === d).reduce((a, z) => a + sesKm(z), 0); return k ? `<div class="mkm">${k.toLocaleString('es-ES', { maximumFractionDigits: 1 })}</div>` : ''; })()}<div class="dots">${dotsFor(d)}</div></div>`;
    }
    grid = `<div class="mhead"><button data-act="mo" data-n="-1">‹</button><b class="cap1">${MONTHS[m0.getMonth()]} ${m0.getFullYear()}</b><button data-act="mo" data-n="1">›</button></div><div class="month">${cells}</div>`;
  }
  const items = S.plan.filter((i) => i.day === S.selDay);
  return `<h1>Agenda</h1>
    <div class="seg"><button data-act="mode" data-m="semana" class="${S.calMode === 'semana' ? 'on' : ''}">Semana</button><button data-act="mode" data-m="mes" class="${S.calMode === 'mes' ? 'on' : ''}">Mes</button></div>
    ${grid}
    ${(() => { const a = S.calMode === 'semana' ? mondayOf(S.selDay) : iso(new Date(parseDay(S.monthRef).getFullYear(), parseDay(S.monthRef).getMonth(), 1)), b = S.calMode === 'semana' ? addDays(a, 6) : iso(new Date(parseDay(S.monthRef).getFullYear(), parseDay(S.monthRef).getMonth() + 1, 0));
      const days = [...new Set((S.retos || []).filter((r) => r.day >= a && r.day <= b && r.day >= today && r.day !== S.selDay).map((r) => r.day))].sort();
      return days.map((d) => retoBanner(retoOn(d))).join(''); })()}
    ${legendFor(S.calMode === 'mes' ? null : start)}${S.progs.length ? `<div class="legend pg-leg">${[['pend', 'To do'], ['done', 'Done'], ['mdone', 'Moved · done'], ['bad', 'Missed / moved']].map(([k, t]) => `<span><i class="dot pgd pg-${k}"></i>${t}</span>`).join('')}</div>` : ''}
    <h2 class="cap1">${esc(niceDate(S.selDay))}</h2>
    ${retoOn(S.selDay).length ? retoBanner(retoOn(S.selDay), true) : ''}
    ${S.sessions.some((x) => x.day === S.selDay) ? `<div class="hx-dl" style="margin:4px 2px 8px">Hecho</div>${S.sessions.filter((x) => x.day === S.selDay).map(sesMini).join('')}${items.length || S.pitems.some((i) => i.day === S.selDay) ? '<div class="hx-dl" style="margin:16px 2px 8px">Plan</div>' : ''}` : ''}
    ${pgDayHtml(S.selDay)}
    ${items.length ? items.map(itemCard).join('') : S.pitems.some((i) => i.day === S.selDay) || S.sessions.some((x) => x.day === S.selDay) || retoOn(S.selDay).length ? '' : `<div class="card empty">Nada planificado este día.</div>`}
    ${(() => { const td = (S.todos || []).filter((t) => t.day === S.selDay); return td.length ? `<div class="hx-dl" style="margin:16px 2px 8px">Tareas</div><div class="td" style="margin:0 0 8px">${td.map((t) => `<div class="td-r ${t.done ? 'ok' : ''}" data-sw="todo" data-id="${t.id}"><button class="td-c" data-act="todo-t" data-id="${t.id}" aria-label="Hecha">${t.done ? G.check : ''}</button><span class="td-t">${esc(t.text)}</span><button class="td-d" data-act="todo-d" data-id="${t.id}" aria-label="Borrar">${G.x}</button></div>`).join('')}</div>` : ''; })()}
    <button class="btn block ghost" data-act="new-item">+ Añadir entreno este día</button>`;
}

const ICON = { time: i3('timer'), reps: i3('flame'), kg: i3('dumbbell'), distance: i3('road') };
const testIcon = (t) => { if (!t) return ''; const c = recCatT(t); return c === 'Running' ? i3('run') : c === 'Hyrox' || c === 'DEKA' || c === 'Hybrid Day' ? i3('medal') : c === 'CrossFit' ? i3('barbell') : ICON[t.kind] || i3('trophy'); };
// Panel individual: últimas 12 semanas, constancia y últimas marcas
function indivDash() {
  const me = S.me.id, mine = visSessions().filter((x) => x.user_id === me), today = iso(new Date()), mon0 = mondayOf(today);
  const W = [...Array(12)].map((_, i) => { const m = addDays(mon0, -7 * (11 - i)), e = addDays(m, 6), L = mine.filter((x) => x.day >= m && x.day <= e); return { m, km: L.reduce((a, x) => a + sesKm(x), 0), min: L.reduce((a, x) => a + sesMin(x), 0), n: L.length }; });
  const run = S.run, val = (w) => (run ? w.km : w.min / 60), mx = Math.max(1, ...W.map(val)), PA = W.slice(0, 11).filter((w) => w.n), avg = PA.length >= 2 ? PA.reduce((a, w) => a + val(w), 0) / PA.length : 0;
  const days = new Set(mine.map((x) => x.day)), grid = [...Array(182)].map((_, i) => addDays(addDays(mon0, -175), i));
  const act = grid.filter((d) => d <= today && days.has(d)).length, wk = W.filter((w) => w.n).length;
  const prs = S.records.filter((r) => r.user_id === me && visTest(testById(r.test_id))).sort((a, b) => b.day.localeCompare(a.day)).filter((r, i, A) => A.findIndex((z) => z.test_id === r.test_id) === i).slice(0, 3);
  const f1 = (v) => v.toLocaleString('es-ES', { maximumFractionDigits: 1 });
  return `<div class="idash">
    <div class="id-h"><div><span>${run ? 'Km por semana' : 'Horas por semana'}</span><b>${run ? f1(W[11].km) + '<small>km</small>' : hm(W[11].min)}</b><em>${avg ? (val(W[11]) >= avg ? '▲ ' : '▼ ') + 'media semanas activas: ' + (run ? f1(avg) + ' km' : hm(avg * 60)) : ''}</em></div><div class="id-c"><b>${wk}/12</b><span>semanas activas</span></div></div>
    <div class="id-bars">${W.map((w, i) => `<i class="${i === 11 ? 'now' : ''}" style="height:${val(w) ? 8 + (val(w) / mx) * 92 : 3}%" title="${esc(shortDate(w.m))}"></i>`).join('')}${avg ? `<span class="id-avg" style="bottom:${(avg / mx) * 92 + 8}%"></span>` : ''}</div>
    <div class="id-l"><span>${esc(shortDate(W[0].m))}</span><span>Esta semana</span></div>
    <div class="id-sub">Constancia · ${act} días entrenados en 6 meses</div>
    <div class="id-heat">${grid.map((d) => { const L = mine.filter((x) => x.day === d), m = L.reduce((a, x) => a + (sesMin(x) || sesKm(x) * 5.5), 0); return `<i class="${d > today ? 'fut' : ''}" style="${m ? `--h:${Math.min(1, 0.3 + m / 100).toFixed(2)}` : ''}"></i>`; }).join('')}</div>
    ${prs.length ? `<div class="id-sub">Últimas marcas</div><div class="id-pr">${prs.map((r) => { const t = testById(r.test_id); return `<button data-act="open-test" data-id="${t.id}"><span>${esc(t.name)}</span><b>${esc(fmtVal(r.value, t.kind))}</b><em>${esc(shortDate(r.day))}</em></button>`; }).join('')}</div>` : ''}
  </div>`;
}
function viewStats() {
  if (!S.statTab) {
    const nPB = S.records.filter((r) => r.user_id === S.me.id && visTest(testById(r.test_id))).length;
    const kmM = volOf(periodOf('mes', 0)).km;
    const nProg = [...new Set(S.records.filter((r) => r.user_id === S.me.id).map((r) => r.test_id))].filter((id) => S.records.filter((r) => r.user_id === S.me.id && r.test_id === id).length >= 2).length;
    const f1 = (v) => v.toLocaleString('es-ES', { maximumFractionDigits: 1 });
    const items = [['mt', 'trophy', '#2c2c2e', 'Mejores tiempos', String(nPB)], ['vol', 'road', '#2c2c2e', 'Volumen', `${f1(kmM)} km`], ['pred', 'spark', '#2c2c2e', 'Predicción de marcas', predHead()]];
    return `<h1>Estadísticas</h1>${indivDash()}<div class="ios">${items.map(([k, ic, col, t, v]) => `<button class="ios-r" data-act="stat-tab" data-k="${k}"><span class="ios-i" style="background:${col}">${i3(ic)}</span><span class="ios-t">${t}</span><span class="ios-v">${esc(v)}</span><span class="ios-c">›</span></button>`).join('')}</div>`;
  }
  const T = { mt: 'Mejores tiempos', vol: 'Volumen', prog: 'Progreso', pred: 'Predicción' }[S.statTab];
  const body = S.statTab === 'pred' ? viewPred() : S.statTab === 'vol' ? viewVolume() : S.statTab === 'prog' ? viewProgress() : viewRec().replace('<h1>Mis récords</h1>', '');
  return `<button class="sm-back" data-act="stat-tab" data-k="">‹ Estadísticas</button><h1 style="margin-top:2px">${T}</h1>${body}`;
}
const MONTHS_S = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
function periodOf(mode, off) {
  const now = new Date(), t = iso(now);
  if (mode === 'semana') { const a = addDays(mondayOf(t), 7 * off); const b = addDays(a, 6); return { a, b, label: `${shortDate(a)} – ${shortDate(b)}`, short: `${parseDay(a).getDate()} ${MONTHS_S[parseDay(a).getMonth()]}` }; }
  if (mode === 'mes') { const d = new Date(now.getFullYear(), now.getMonth() + off, 1); const e = new Date(d.getFullYear(), d.getMonth() + 1, 0);
    return { a: iso(d), b: iso(e), label: `${MONTHS[d.getMonth()]} ${d.getFullYear()}`, short: MONTHS_S[d.getMonth()] }; }
  const y = now.getFullYear() + off; return { a: `${y}-01-01`, b: `${y}-12-31`, label: String(y), short: String(y) };
}
function volOf(p) {
  const L = visSessions().filter((x) => x.day >= p.a && x.day <= p.b);
  const km = L.reduce((a, x) => a + sesKm(x), 0), mins = L.reduce((a, x) => a + sesMin(x), 0);
  const runs = L.filter((x) => ['rodaje', 'larga', 'fartlek'].includes(x.type) && x.data?.km && x.data?.secs);
  const rk = runs.reduce((a, x) => a + Number(x.data.km), 0), rs = runs.reduce((a, x) => a + Number(x.data.secs), 0);
  const by = {}; L.forEach((x) => { const g = RUN_TYPES.includes(x.type) ? 'Running' : x.type === 'fuerza' ? 'Fuerza' : 'Híbrido'; by[g] = (by[g] || 0) + (sesMin(x) || 30); });
  return { L, km, mins, n: L.length, pace: rk ? rs / rk : 0, by };
}
function viewVolume() {
  const mode = S.volMode, off = S.volOff, N = mode === 'año' ? 4 : mode === 'mes' ? 12 : 10;
  const per = periodOf(mode, off), cur = volOf(per), prev = volOf(periodOf(mode, off - 1));
  const end = off < -(N - 1) ? off : 0; const bars = Array.from({ length: N }, (_, i) => end - (N - 1) + i).map((o) => ({ o, p: periodOf(mode, o) }))
    .map((b) => ({ ...b, km: volOf(b.p).km }));
  const mx = Math.max(1, ...bars.map((b) => b.km)), f1 = (v) => v.toLocaleString('es-ES', { maximumFractionDigits: 1 });
  const d = cur.km - prev.km, pct = prev.km ? Math.round((d / prev.km) * 100) : null;
  const tot = Object.values(cur.by).reduce((a, b) => a + b, 0) || 1, COL = { Running: STYPES.rodaje?.color || '#7eaeff', Híbrido: STYPES.hibrido?.color || '#6bdb9a', Fuerza: STYPES.fuerza?.color || '#c7cbd6' };
  const unit = mode === 'semana' ? 'la semana anterior' : mode === 'mes' ? 'el mes anterior' : 'el año anterior';
  return `<div class="seg vol-mode">${['semana', 'mes', 'año'].map((m) => `<button data-act="vol-mode" data-m="${m}" class="${mode === m ? 'on' : ''}">${m[0].toUpperCase() + m.slice(1)}</button>`).join('')}</div>
    <div class="vol">
      <div class="vol-nav"><button data-act="vol-off" data-n="-1" aria-label="Anterior">‹</button><b class="cap1">${esc(per.label)}</b><button data-act="vol-off" data-n="1" ${off >= 0 ? 'disabled' : ''} aria-label="Siguiente">›</button></div>
      <div class="vol-big">${f1(cur.km)}<small> km</small></div>
      <div class="vol-d ${d >= 0 ? 'up' : 'down'}">${!prev.km && cur.km ? `Sin datos en ${unit.replace(/^(la|el) /, '$1 ')} para comparar` : prev.km || cur.km ? `${d >= 0 ? '▲' : '▼'} ${f1(Math.abs(d))} km${pct !== null ? ` (${d >= 0 ? '+' : ''}${pct} %)` : ''} vs. ${unit}` : 'Sin actividad'}</div>
      <div class="vol-bars">${bars.map((b) => `<button class="vb ${b.o === off ? 'sel' : ''}" data-act="vol-pick" data-o="${b.o}"><em>${b.km ? Math.round(b.km) : ''}</em><i style="height:${b.km ? 8 + (b.km / mx) * 92 : 3}%"></i><span>${esc(b.p.short)}</span></button>`).join('')}</div>
    </div>
    <div class="vol-k">
      <div><span>Tiempo</span><b>${hm(cur.mins)}</b><small>${prev.mins ? (cur.mins >= prev.mins ? '▲ ' : '▼ ') + hm(Math.abs(cur.mins - prev.mins)) : ''}</small></div>
      <div><span>Actividades</span><b>${cur.n}</b><small>${prev.n ? (cur.n - prev.n >= 0 ? '+' : '') + (cur.n - prev.n) + ' vs. antes' : ''}</small></div>
      <div><span>Ritmo medio</span><b>${cur.pace ? fmtVal(cur.pace, 'time') + '<small class="u">/km</small>' : '—'}</b><small>${cur.pace && prev.pace ? (cur.pace <= prev.pace ? '▲ ' : '▼ ') + fmtVal(Math.abs(cur.pace - prev.pace), 'time') : ''}</small></div>
      <div><span>Km anterior</span><b>${f1(prev.km)}</b><small>${esc(periodOf(mode, off - 1).label)}</small></div>
    </div>
    ${cur.n ? `<div class="vol-mix"><div class="vol-mixbar">${Object.entries(cur.by).map(([g, v]) => `<i style="width:${(v / tot) * 100}%;background:${COL[g]}"></i>`).join('')}</div>
      <div class="vol-leg">${Object.entries(cur.by).map(([g, v]) => `<span><i style="background:${COL[g]}"></i>${g} ${Math.round((v / tot) * 100)} %</span>`).join('')}</div></div>` : ''}`;
}
function sparkline(pts, lowerBetter, fmt) {
  const W = 320, H = 110, P = 14; const xs = pts.map((p) => parseDay(p.d).getTime()), ys = pts.map((p) => p.v);
  const x0 = Math.min(...xs), x1 = Math.max(...xs) || x0 + 1, y0 = Math.min(...ys), y1 = Math.max(...ys);
  const X = (x) => P + ((x - x0) / ((x1 - x0) || 1)) * (W - 2 * P), Y = (y) => (y1 === y0 ? H / 2 : P + ((lowerBetter ? y - y0 : y1 - y) / (y1 - y0)) * (H - 2 * P));
  const path = pts.map((p, i) => `${i ? 'L' : 'M'}${X(parseDay(p.d).getTime()).toFixed(1)},${Y(p.v).toFixed(1)}`).join(' ');
  const best = lowerBetter ? Math.min(...ys) : Math.max(...ys);
  return `<svg viewBox="0 0 ${W} ${H}" class="spark"><path d="${path}" fill="none" stroke="var(--gold)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    ${pts.map((p) => `<circle cx="${X(parseDay(p.d).getTime()).toFixed(1)}" cy="${Y(p.v).toFixed(1)}" r="${p.v === best ? 5 : 3.5}" fill="${p.v === best ? '#f5c76b' : '#1b1e2c'}" stroke="#f5c76b" stroke-width="2"/>`).join('')}</svg>`;
}
function viewProgress() {
  const mine = S.records.filter((r) => r.user_id === S.me.id && visTest(testById(r.test_id)));
  const ids = [...new Set(mine.map((r) => r.test_id))].filter((id) => mine.filter((r) => r.test_id === id).length >= 2);
  const months = Array.from({ length: 12 }, (_, i) => periodOf('mes', i - 11)).map((p) => ({ p, v: volOf(p) }));
  const pacePts = months.filter((m) => m.v.pace).map((m) => ({ d: m.p.a, v: m.v.pace }));
  const card = (t) => { const L = mine.filter((r) => r.test_id === t.id).sort((a, b) => a.day.localeCompare(b.day)).map((r) => ({ d: r.day, v: Number(r.value) }));
    const first = L[0].v, best = t.lower_is_better ? Math.min(...L.map((x) => x.v)) : Math.max(...L.map((x) => x.v)), gain = Math.abs(first - best);
    return `<div class="pg"><div class="pg-h"><span class="rl-i">${testIcon(t)}</span><b>${esc(t.name)}</b><span class="pg-g">${gain ? '▲ ' + fmtVal(gain, t.kind === 'time' ? 'time' : t.kind) : 'Estable'}</span></div>
      ${sparkline(L, t.lower_is_better, (v) => fmtVal(v, t.kind))}<div class="pg-f"><span>${shortDate(L[0].d)} · ${fmtVal(first, t.kind)}</span><span>Mejor: <b>${fmtVal(best, t.kind)}</b></span></div></div>`; };
  return `${pacePts.length >= 2 ? `<div class="pg"><div class="pg-h"><span class="rl-i">${i3('shoe')}</span><b>Ritmo medio por mes</b><span class="pg-g">${fmtVal(pacePts[pacePts.length - 1].v, 'time')}/km</span></div>${sparkline(pacePts, true)}<div class="pg-f"><span>Últimos 12 meses</span><span>Mejor mes: <b>${fmtVal(Math.min(...pacePts.map((x) => x.v)), 'time')}/km</b></span></div></div>` : ''}
    ${ids.length ? ids.map((id) => card(testById(id))).join('') : `<div class="card empty" style="margin-top:12px">Cuando tengas dos o más marcas de una misma prueba, aquí verás cómo has mejorado.</div>`}`;
}
function viewRec() {
  const mine = [...bests(S.me.id).values()].filter((r) => visTest(testById(r.test_id)));
  const cards = mine.map((r) => {
    const t = testById(r.test_id);
    const hist = S.records.filter((x) => x.user_id === S.me.id && x.test_id === r.test_id);
    const first = hist[0];
    let trend = '';
    if (hist.length > 1 && first.id !== r.id) trend = `${G.up} ${fmtVal(Math.abs(Number(r.value) - Number(first.value)), t.kind === 'time' ? 'time' : t.kind)} de mejora`;
    const rank = [...bests().values()].filter((x) => x.test_id === t.id).sort((a, b) => (t.lower_is_better ? a.value - b.value : b.value - a.value)).findIndex((x) => x.user_id === S.me.id) + 1;
    return { t, r, trend, n: hist.length, rank };
  }).sort((a, b) => b.r.day.localeCompare(a.r.day));
  const latest = cards[0];
  const CO = (t) => REC_CATS.indexOf(recCatT(t));
  const rest = cards.slice(1).sort((a, b) => CO(a.t) - CO(b.t) || (testKm(a.t) || 0) - (testKm(b.t) || 0) || a.t.name.localeCompare(b.t.name, 'es'));
  const medal = (n) => medalB(n);
  const found = foundPBs();
  const myRecs = S.records.filter((r) => r.user_id === S.me.id && visTest(testById(r.test_id)));
  const cats = REC_CATS.filter((c) => myRecs.some((r) => recCat(r) === c));
  if (S.recCat !== 'Todo' && !cats.includes(S.recCat)) S.recCat = 'Todo';
  const CIC = { Todo: 'trophy', Running: 'run', Hyrox: 'medal', DEKA: 'kettle', 'Hybrid Day': 'hybrid', CrossFit: 'barbell', Otros: 'flame' };
  const cnt = (c) => (c === 'Todo' ? myRecs.length : myRecs.filter((r) => recCat(r) === c).length);
  const tabs = cats.length ? `<div class="dd"><button class="dd-b" data-act="rec-open">${S.recCat}<span class="dd-c">▾</span></button>
    ${S.recOpen ? `<div class="dd-bg" data-act="rec-open"></div><div class="dd-m">${['Todo', ...cats].map((c) => `<button class="dd-o ${S.recCat === c ? 'on' : ''}" data-act="rec-cat" data-c="${c}">${c}<small>${cnt(c)}</small></button>`).join('')}</div>` : ''}</div>` : '';
  if (S.recCat !== 'Todo') {
    const inCat = myRecs.filter((r) => recCat(r) === S.recCat);
    const groups = [...new Set(inCat.map((r) => r.test_id))].map((id) => ({ t: testById(id), list: inCat.filter((r) => r.test_id === id).sort((a, b) => (testById(id).lower_is_better ? a.value - b.value : b.value - a.value)) }))
      .sort((a, b) => (testKm(a.t) || 0) - (testKm(b.t) || 0) || a.t.name.localeCompare(b.t.name, 'es'));
    return `<h1>Mis récords</h1>${tabs}
      ${groups.map(({ t, list }) => `<div class="rc-g"><div class="rc-gh" data-act="open-test" data-id="${t.id}"><span class="tile3d t-${t.kind}">${testIcon(t)}</span><b>${esc(t.name)}</b><span class="muted small">${list.length} ${list.length > 1 ? 'marcas' : 'marca'}</span></div>
        ${list.map((r, i) => `<div class="rc-r ${i === 0 ? 'best' : ''}" data-act="rec-sp" data-id="${r.id}"><span class="rc-pos">${i === 0 ? medalB(1) : i + 1}</span>
          <div class="grow" style="min-width:0"><div class="rc-v">${fmtVal(r.value, t.kind)}${paceOf(t, r.value) ? ` <span class="rpace">${paceOf(t, r.value)}</span>` : ''}</div><div class="rc-n">${esc(r.note || '')}${r.note ? ' · ' : ''}${shortDate(r.day)}</div>${r.splits ? `<span class="sp-tag">${ms('timer')} Parciales</span>` : ''}</div>
          ${i > 0 ? `<span class="rc-gap">+${fmtVal(Math.abs(r.value - list[0].value), t.kind === 'time' ? 'time' : t.kind)}</span>` : '<span class="rc-gap pb">PB</span>'}</div>`).join('')}</div>`).join('')}`;
  }
  return `<h1>Mis récords</h1>${tabs}
    ${found.length ? `<div class="found"><div class="found-h">${G.spark} Encontrado en tus entrenos</div>${found.map((f) => `<div class="found-r">
      <div class="grow"><b>${esc(f.t.name)} · ${fmtVal(f.secs, 'time')}</b><span>${shortDate(f.day)} · ${f.km.toLocaleString('es-ES')} km${f.prev ? ' · tu marca: ' + fmtVal(f.prev, 'time') : ''}</span></div>
      <button class="btn" data-act="save-found" data-t="${f.t.id}" data-v="${f.secs}" data-d="${f.day}">Guardar</button><button class="link small" data-act="skip-found" data-k="${f.key}" style="color:var(--muted)">${G.x}</button></div>`).join('')}</div>` : ''}
    <div class="rl">${[latest, ...rest].filter(Boolean).map(({ t, r, trend, n, rank }, i) => `<div class="rl-r ${i === 0 ? 'last' : ''}" data-act="open-test" data-id="${t.id}">
      <span class="rl-i">${testIcon(t)}</span>
      <div class="grow" style="min-width:0"><div class="rl-n"><span>${esc(t.name)}</span>${i === 0 ? '<em>Último</em>' : ''}</div><div class="rl-d">${shortDate(r.day)}${n > 1 ? ` · ${n} registros` : ''}${trend ? ` · <span class="up">${trend}</span>` : ''}</div></div>
      <div class="rl-v"><b>${fmtVal(r.value, t.kind)}</b>${paceOf(t, r.value) ? `<span>${paceOf(t, r.value)}</span>` : ''}</div>
      <span class="rl-m">${medalB(rank)}</span></div>`).join('')}</div>
    ${!cards.length ? `<div class="emp-il"><img src="icons/ema/sin-marcas.webp" alt=""><b>Tu podio está vacío</b><span>Pulsa <b>+ Marca</b> para registrar la primera.</span></div>` : ''}
    <button class="link small" data-act="rec-import" style="display:block;margin:16px auto 0;color:var(--gold)">${G.upload} Importar marcas (CSV)</button>`;
}

const REC_CATS = ['Running', 'Hyrox', 'DEKA', 'Hybrid Day', 'CrossFit', 'Otros'];
function recCatT(t, note = '') {
  if (!t) return 'Otros';
  const txt = `${t.name} ${note}`;
  if (/hybrid ?day|champions ?day/i.test(txt)) return 'Hybrid Day';
  if (/deka/i.test(txt)) return 'DEKA';
  if (/hyrox|skierg|remo|wall ?ball|roxzone|compromised|vcf|pft/i.test(t.name)) return 'Hyrox';
  if (isRunTest(t) || /cooper|navette|friel|milla|1 km/i.test(t.name)) return 'Running';
  if (WODS.some((w) => w.cat === 'CrossFit' && w.name === t.name)) return 'CrossFit';
  return 'Otros';
}
const recCat = (r) => recCatT(testById(r.test_id), r.note || '');
function foundPBs() {
  let skip = []; try { skip = JSON.parse(localStorage.getItem('ema-skip-pb') || '[]'); } catch {}
  const out = [];
  S.tests.filter((t) => testKm(t) >= 3 && visTest(t)).forEach((t) => {
    const d = testKm(t), cur = bests(S.me.id).get(`${S.me.id}|${t.id}`);
    const cand = S.sessions.filter((x) => x.user_id === S.me.id && ['rodaje', 'larga', 'fartlek'].includes(x.type) && x.data?.secs > 0 && x.data.km >= d * 0.995 && x.data.km <= d * 1.035)
      .sort((a, b) => a.data.secs - b.data.secs)[0];
    if (!cand) return;
    const key = `${t.id}|${cand.day}|${cand.data.secs}`;
    if (skip.includes(key) || (cur && Number(cur.value) <= cand.data.secs)) return;
    if (S.records.some((r) => r.user_id === S.me.id && r.test_id === t.id && r.day === cand.day)) return;
    out.push({ t, secs: cand.data.secs, day: cand.day, km: cand.data.km, prev: cur ? Number(cur.value) : 0, key });
  });
  return out.slice(0, 4);
}

function viewRank() {
  const used = S.tests.filter((t) => visTest(t) && S.records.some((r) => r.test_id === t.id)).sort((a, b) => (testKm(a) || 99) - (testKm(b) || 99) || a.name.localeCompare(b.name, 'es'));
  if (!used.length) return `<h1>Ranking</h1><div class="card empty">Todavía nadie ha registrado marcas.</div>`;
  const rankCats = REC_CATS.filter((c) => used.some((x) => recCatT(x) === c));
  if (!S.rankCat || !rankCats.includes(S.rankCat)) S.rankCat = rankCats[0];
  const cat = S.rankCat;
  if (!S.rankTest || !used.find((t) => t.id === S.rankTest && recCatT(t) === cat)) S.rankTest = used.find((t) => recCatT(t) === cat).id;
  const t = testById(S.rankTest);
  const rows = [...bests().values()].filter((r) => r.test_id === t.id)
    .sort((a, b) => (t.lower_is_better ? a.value - b.value : b.value - a.value));
  const lead = rows[0];
  const ini = (uid) => esc((nameOf(uid) || '?').trim().split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase());
  const podium = [rows[1], rows[0], rows[2]].map((r, i) => r ? `<div class="pod p${[2, 1, 3][i]} ${r.user_id === S.me.id ? 'mine' : ''} ${r.splits ? 'has-sp' : ''}" data-act="rec-sp" data-id="${r.id}">
      <div class="av">${avatarOf(r.user_id)}</div><div class="pn">${r.user_id === S.me.id ? 'Tú' : esc(shortName(r.user_id))}</div>
      <div class="pv">${fmtVal(r.value, t.kind)}</div>${paceOf(t, r.value) ? `<div class="ppace">${paceOf(t, r.value)}</div>` : ''}<div class="pdate">${shortDate(r.day)}</div><div class="block">${medalB([2, 1, 3][i])}${r.splits ? `<span class="sp-tag">${ms('timer')} Parciales</span>` : ''}</div></div>` : '<div class="pod empty"></div>').join('');
  const gap = (r) => { const d = Math.abs(Number(r.value) - Number(lead.value)); return d ? `+${fmtVal(d, t.kind === 'time' ? 'time' : t.kind)}` : ''; };
  return `<h1>Ranking</h1><p class="sub">La mejor marca de cada uno. Que empiece el pique.</p>
    ${rankCats.length > 1 ? `<div class="dd"><button class="dd-b" data-act="rank-open">${esc(cat)}<span class="dd-c">▾</span></button>${S.rankOpen ? `<div class="dd-bg" data-act="rank-open"></div><div class="dd-m">${rankCats.map((c) => `<button class="dd-o ${c === cat ? 'on' : ''}" data-act="rank-cat" data-c="${c}">${c}<small>${used.filter((x) => recCatT(x) === c).length}</small></button>`).join('')}</div>` : ''}</div>` : ''}
    <div class="chips">${used.filter((x) => recCatT(x) === cat).map((x) => `<button class="chip ${x.id === t.id ? 'on' : ''}" data-act="rank-pick" data-id="${x.id}">${esc(x.name)}</button>`).join('')}</div>
    <div class="podium" data-tilt="s">${podium}</div>${rows.length > 1 && rows.length <= 3 ? `<div class="pod-gap">${rows.slice(1).map((r) => `<div><span>${esc(shortName(r.user_id))}</span><b>${gap(r)}</b><small>del primero</small></div>`).join('')}</div>` : ''}
    ${rows.length > 3 ? `<div class="card">${rows.slice(3).map((r, i) => `
      <div class="rank-row" data-act="rec-sp" data-id="${r.id}"><div class="pos">${i + 4}</div><div class="rav">${avatarOf(r.user_id)}</div>
        <div class="grow ${r.user_id === S.me.id ? 'me' : ''}">${esc(nameOf(r.user_id))}${r.user_id === S.me.id ? ' (tú)' : ''}<div class="muted small">${shortDate(r.day)}${r.splits ? ' <span class="sp-tag">⏱ Parciales</span>' : ''}</div></div>
        <div style="text-align:right"><b>${fmtVal(r.value, t.kind)}</b><div class="muted small">${[paceOf(t, r.value), gap(r)].filter(Boolean).join(' · ')}</div></div></div>`).join('')}</div>` : ''}`;
}

function viewAdmin() {
  return `<h1>Cargar planes</h1><p class="sub">Pega aquí el plan que te prepara Claude y elige para quién es.</p>
    <label>Persona</label>
    <select id="adm-user">${S.profiles.map((p) => `<option value="${p.id}">${esc(p.name)} · ${esc(p.email || '')}</option>`).join('')}</select>
    <label>Plan (texto de Claude)</label>
    <textarea id="adm-json" rows="10" placeholder='[{"fecha":"2026-12-21","tipo":"entreno","titulo":"Rodaje suave","detalle":"8 km Z2"}]'></textarea>
    <label class="row" style="gap:8px;color:var(--ink);font-weight:500"><input type="checkbox" id="adm-replace" checked style="width:auto"> Sustituir lo que ya hubiera esos días</label>
    <button class="btn block" data-act="import" style="margin-top:12px">Cargar plan</button>
    <div id="adm-msg"></div>
    <h2>Personas en la app</h2>
    <div class="card">${S.profiles.map((p) => `<div class="rank-row"><div class="grow">${esc(p.name)}<div class="muted small">${esc(p.email || '')}</div></div>${p.is_admin ? '<span class="pill">admin</span>' : ''}</div>`).join('')}</div>
    <p class="muted small">Para que alguien aparezca aquí, tiene que entrar una vez en la app y crear su cuenta.</p>`;
}

// ---------- Hojas (modales) ----------
function sheet(html) {
  const bg = document.createElement('div'); bg.className = 'sheet-bg';
  bg.innerHTML = `<div class="sheet"><div class="sh-grab"></div><button class="sh-x" aria-label="Cerrar">${G.x}</button>${html}</div>`;
  const sh = bg.firstElementChild;
  bg.addEventListener('click', (e) => { if (e.target === bg) bg.remove(); });
  sh.querySelector('.sh-x').onclick = () => bg.remove();
  // Deslizar hacia abajo para cerrar
  let y0 = null, dy = 0, fromTop = false;
  sh.addEventListener('touchstart', (e) => { if (e.touches.length !== 1) return; const r = sh.getBoundingClientRect(); fromTop = e.touches[0].clientY - r.top < 70; if (sh.scrollTop > 0 && !fromTop) { y0 = null; return; } y0 = e.touches[0].clientY; dy = 0; sh.style.transition = 'none'; }, { passive: true });
  sh.addEventListener('touchmove', (e) => { if (y0 == null) return; dy = e.touches[0].clientY - y0; if (dy > 0 && (fromTop || sh.scrollTop <= 0)) { sh.style.transform = `translateY(${dy}px)`; if (e.cancelable) e.preventDefault(); } else if (dy < 0) { sh.style.transform = ''; } }, { passive: false });
  sh.addEventListener('touchend', () => { if (y0 == null) return; sh.style.transition = 'transform .22s ease'; if (dy > 110) { sh.style.transform = 'translateY(100%)'; setTimeout(() => bg.remove(), 200); } else sh.style.transform = ''; y0 = null; });
  // Gesto o botón de atrás del móvil cierra la ventana
  if (!history.state?.sheet) history.pushState({ sheet: 1 }, '');
  document.body.appendChild(bg); return bg;
}
document.addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; const all = document.querySelectorAll('.sheet-bg'); all[all.length - 1]?.remove(); });
let skipPop = 0;
// Una sola entrada de historial mientras haya ventanas abiertas: atrás cierra la de arriba y nunca saca de la app
let popping = false;
window.addEventListener('popstate', () => {
  if (skipPop > 0) { skipPop = 0; if (document.querySelector('.sheet-bg')) history.pushState({ sheet: 1 }, ''); return; }
  const all = document.querySelectorAll('.sheet-bg'), top = all[all.length - 1];
  if (top) { popping = true; top.remove(); popping = false; if (all.length > 1) history.pushState({ sheet: 1 }, ''); }
});
new MutationObserver((ms) => { if (popping) return; const gone = ms.some((m) => [...m.removedNodes].some((n) => n.classList?.contains('sheet-bg'))); if (gone && !document.querySelector('.sheet-bg') && history.state?.sheet && !skipPop) { skipPop = 1; history.back(); } }).observe(document.body, { childList: true });

function openRecordForm(presetTestId) {
  const opts = S.tests.map((t) => `<option value="${t.id}" ${t.id === presetTestId ? 'selected' : ''}>${esc(t.name)}</option>`).join('');
  const bg = sheet(`<h3>Nueva marca</h3><p class="muted small">Si es tu mejor marca, se destacará sola.</p>
    <label>Prueba</label><select id="f-test">${opts}<option value="new">+ Otra prueba…</option></select>
    <div id="f-new" style="display:none"><label>Nombre de la prueba</label><input id="f-name" placeholder="Ej.: Workout Murph">
      <label>Se mide en</label><select id="f-kind"><option value="time">Tiempo (menos es mejor)</option><option value="reps">Repeticiones (más es mejor)</option><option value="kg">Kilos (más es mejor)</option><option value="distance">Metros (más es mejor)</option></select></div>
    <label id="f-vlabel">Resultado</label><input id="f-val" inputmode="decimal" autocomplete="off">
    <label>Fecha</label><input id="f-day" type="date" value="${iso(new Date())}">
    <label>Nota (opcional)</label><input id="f-note" placeholder="Ej.: Hyrox Valencia, con calor">
    <div id="f-err" class="err"></div>
    <button class="btn block" id="f-save" style="margin-top:16px">Guardar</button>`);
  const $t = bg.querySelector('#f-test'), $new = bg.querySelector('#f-new'), $v = bg.querySelector('#f-val'), $k = bg.querySelector('#f-kind');
  const kindNow = () => ($t.value === 'new' ? $k.value : testById(Number($t.value))?.kind);
  const hint = () => { const k = kindNow();
    $v.placeholder = k === 'time' ? 'mm:ss o h:mm:ss (ej. 22:30)' : k === 'reps' ? 'Repeticiones (ej. 42)' : k === 'kg' ? 'Kilos (ej. 120)' : 'Metros (ej. 5000)';
    $new.style.display = $t.value === 'new' ? 'block' : 'none'; };
  $t.addEventListener('change', hint); $k.addEventListener('change', hint); hint();
  bg.querySelector('#f-save').addEventListener('click', async () => {
    const err = bg.querySelector('#f-err'); err.textContent = '';
    let test = testById(Number($t.value));
    if ($t.value === 'new') {
      const name = bg.querySelector('#f-name').value.trim(); if (!name) return (err.textContent = 'Ponle nombre a la prueba.');
      const kind = $k.value;
      const { data, error } = await sb.from('tests').insert({ name, kind, lower_is_better: kind === 'time', created_by: S.me.id }).select().single();
      if (error) return (err.textContent = error.code === '23505' ? 'Esa prueba ya existe en la lista.' : 'No se pudo crear la prueba.');
      S.tests.push(data); test = data;
    }
    const value = parseVal($v.value, test.kind);
    if (!isFinite(value) || value <= 0) return (err.textContent = 'Revisa el resultado.');
    const prevBest = bests(S.me.id).get(`${S.me.id}|${test.id}`);
    const { data, error } = await sb.from('records').insert({ user_id: S.me.id, test_id: test.id, value, day: bg.querySelector('#f-day').value, note: bg.querySelector('#f-note').value.trim() || null }).select().single();
    if (error) return (err.textContent = 'No se pudo guardar. Inténtalo de nuevo.');
    S.records.push(data); S.records.sort((a, b) => a.day.localeCompare(b.day));
    bg.remove();
    if (!prevBest || better(test, value, Number(prevBest.value))) celebratePB({ test, value, prev: prevBest ? Number(prevBest.value) : null }); else toast('Marca guardada');
    S.tab = 'rank'; S.perf = 'ind'; S.statTab = 'mt'; render();
  });
}

function chartSVG(hist, t) {
  if (hist.length < 2) return '';
  const W = 320, H = 150, P = 18;
  const vals = hist.map((r) => Number(r.value));
  let min = Math.min(...vals), max = Math.max(...vals); if (min === max) { min -= 1; max += 1; }
  const x = (i) => P + (i * (W - 2 * P)) / (hist.length - 1);
  // En tiempo, mejor = abajo en valor → lo pintamos arriba para que "subir" sea mejorar
  const y = (v) => { const n = (v - min) / (max - min); return t.lower_is_better ? P + n * (H - 2 * P) : H - P - n * (H - 2 * P); };
  const pts = vals.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">
    <polyline points="${pts}" fill="none" stroke="#1a5cff" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/>
    ${vals.map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="4" fill="#fff" stroke="#1a5cff" stroke-width="2.5" vector-effect="non-scaling-stroke"/>`).join('')}
  </svg><p class="muted small" style="margin:4px 0 0">Hacia arriba = mejor</p>`;
}

function openTest(testId) {
  const t = testById(testId);
  const hist = S.records.filter((r) => r.user_id === S.me.id && r.test_id === testId);
  const best = bests(S.me.id).get(`${S.me.id}|${testId}`);
  const bg = sheet(`<h3>${esc(t.name)}</h3><p class="muted small">Mejor marca: <b style="color:var(--ink)">${fmtVal(best.value, t.kind)}</b> · ${hist.length} registro${hist.length > 1 ? 's' : ''}</p>

    <h2>Historial</h2>
    <div class="card">${[...hist].reverse().map((r) => `<div class="rank-row" ${r.splits ? `data-sprow="${r.id}" style="cursor:pointer"` : ''}><div class="grow"><b>${fmtVal(r.value, t.kind)}</b>${paceOf(t, r.value) ? ` <span class="muted small">${paceOf(t, r.value)}</span>` : ''}${r.id === best.id ? ' <span class="pill">PB</span>' : ''}<div class="muted small">${shortDate(r.day)}${r.note ? ' · ' + esc(r.note) : ''}</div></div>${r.splits ? `<button class="sp-open" data-sp="${r.id}">Parciales ›</button>` : ''}<button class="link" data-del="${r.id}" style="color:var(--muted)">Borrar</button></div>`).join('')}</div>
    <button class="btn block ghost" id="add-here">+ Añadir marca de ${esc(t.name)}</button>`);
  bg.querySelector('#add-here').addEventListener('click', () => { bg.remove(); openRecordForm(testId); });
  bg.querySelectorAll('[data-sprow]').forEach((row) => row.addEventListener('click', (e) => { if (e.target.closest('[data-del]')) return; openSplits(S.records.find((r) => r.id === Number(row.dataset.sprow))); }));
  bg.querySelectorAll('[data-del]').forEach((b) => b.addEventListener('click', async () => {
    const id = Number(b.dataset.del), rec = S.records.find((r) => r.id === id); if (!rec) return;
    S.records = S.records.filter((r) => r.id !== id); b.closest('.rank-row')?.remove(); render();
    let undo = false; if (navigator.vibrate) navigator.vibrate(10);
    toastAction('Marca borrada', 'Deshacer', () => { undo = true; S.records.push(rec); S.records.sort((a, c) => a.day.localeCompare(c.day)); render(); });
    setTimeout(async () => { if (undo) return; const { error } = await sb.from('records').delete().eq('id', id); if (error) { S.records.push(rec); render(); toast('No se pudo borrar'); } }, 5200);
  }));
}

function openItemForm(day) {
  const bg = sheet(`<h3>Nuevo entreno</h3><p class="muted small" class="cap1">${esc(niceDate(day))}</p>
    <label>Qué toca</label><input id="i-title" placeholder="Ej.: Rodaje suave 8 km">
    <label>Tipo</label><select id="i-kind"><option value="entreno">Entreno</option><option value="carrera">Carrera</option><option value="test">Test de récord</option><option value="descanso">Descanso</option></select>
    <label>Detalles (opcional)</label><textarea id="i-det" rows="3" placeholder="Series, ritmos, estaciones…"></textarea>
    <label>Fecha</label><input id="i-day" type="date" value="${day}">
    <div id="i-err" class="err"></div>
    <button class="btn block" id="i-save" style="margin-top:16px">Guardar</button>`);
  bg.querySelector('#i-save').addEventListener('click', async () => {
    const title = bg.querySelector('#i-title').value.trim(); const err = bg.querySelector('#i-err');
    if (!title) return (err.textContent = 'Escribe qué toca.');
    const row = { user_id: S.me.id, day: bg.querySelector('#i-day').value, kind: bg.querySelector('#i-kind').value, title, details: bg.querySelector('#i-det').value.trim() || null };
    const { data, error } = await sb.from('plan_items').insert(row).select().single();
    if (error) return (err.textContent = 'No se pudo guardar.');
    S.plan.push(data); S.plan.sort((a, b) => a.day.localeCompare(b.day) || a.id - b.id); S.selDay = data.day;
    bg.remove(); toast('Entreno añadido'); render();
  });
}

// ---------- Sesiones de entrenamiento (running, series, EMOM, AMRAP…) ----------
const CARDIO = { bici: 'Bicicleta', remo: 'Remo', ski: 'SkiErg', eliptica: 'Elíptica', caminata: 'Caminata' };
const STYPES = {
  rodaje: { label: 'Rodaje', icon: i3('run'), color: '#7eaeff' },
  series: { label: 'Series', icon: i3('sprint'), color: '#ff7a70' },
  larga: { label: 'Tirada larga', icon: i3('road'), color: '#a08cff' },
  fartlek: { label: 'Fartlek', icon: i3('wave'), color: '#4fd1d9' },
  hibrido: { label: 'Híbrido', icon: i3('hybrid'), color: '#6bdb9a' },
  emom: { label: 'EMOM', icon: i3('timer'), color: '#c9e264' },
  amrap: { label: 'AMRAP', icon: i3('flame'), color: '#ff9f4a' },
  fuerza: { label: 'Fuerza / Otro', icon: i3('dumbbell'), color: '#c7cbd6' },
  carrera: { label: 'Carrera', icon: i3('medal'), color: '#f5c76b' },
};
const stOf = (x) => (x?.data?.race ? STYPES.carrera : STYPES[x?.type] || STYPES.fuerza);

const pace = (secs, km) => (km > 0 && secs > 0 ? `${fmtVal(secs / km, 'time')}/km` : '—');
const parseTimes = (str) => String(str || '').split(/[\s,;]+/).map((x) => parseVal(x, 'time')).filter((x) => isFinite(x) && x > 0);

function sessionMetrics(x) {
  const d = x.data || {};
  if (x.type === 'rodaje' || x.type === 'larga') return [['Distancia', d.km ? `${d.km} km` : '—'], ['Tiempo', fmtVal(d.secs, 'time')], ['Ritmo', pace(d.secs, d.km)]];
  if (x.type === 'series') {
    const t = d.times || [], avg = t.length ? t.reduce((a, b) => a + b, 0) / t.length : 0;
    const best = t.length ? Math.min(...t) : 0, km = (d.dist * d.reps) / 1000;
    return [['Series', `${d.reps} × ${d.dist} m`], ['Media', avg ? fmtVal(avg, 'time') : '—'], ['Mejor', best ? fmtVal(best, 'time') : '—'],
      ['Ritmo medio', avg ? pace(avg, d.dist / 1000) : '—'], ['Volumen', `${km.toLocaleString('es-ES')} km`], ['Recuperación', d.rest || '—']];
  }
  if (x.type === 'fartlek') return [['Distancia', d.km ? `${d.km} km` : '—'], ['Tiempo', d.secs ? fmtVal(d.secs, 'time') : '—'], ['Ritmo', d.km && d.secs ? pace(d.secs, d.km) : '—'], ['Cambios', d.changes || '—'], ['Estructura', d.detail || '—']];
  if (x.type === 'hibrido') return [['Rondas', d.rounds || 1], ['Bloques', (d.blocks || []).length], ['Tiempo', d.secs ? fmtVal(d.secs, 'time') : '—'], ['Carrera', d.km ? `${d.km} km` : '—']];
  if (x.type === 'emom') { const ev = emomEvery(d); const tot = Math.floor(d.min / ev);
    return [['Cada', `${ev} min`], ['Duración', `${d.min} min`], ['Rondas', `${d.rounds ?? tot}/${tot}`], ['Trabajo', d.work || '—']]; }
  if (x.type === 'amrap') return [['Duración', `${d.min} min`], ['Resultado', `${d.rounds || 0} rondas${d.reps ? ' + ' + d.reps + ' reps' : ''}`], ['Trabajo', d.work || '—']];
  const fb = splitBlocks(d.title);
  return [fb.rounds > 1 ? ['Rondas', fb.rounds] : null, fb.blocks.length > 1 ? ['Bloques', fb.blocks.length] : null, d.min ? ['Duración', `${d.min} min`] : null].filter(Boolean);
}
function splitBlocks(text) {
  let t = String(text || '').trim(), rounds = 1;
  const m = t.match(/^(\d+)\s*(rondas?|vueltas?|rounds?|x)\s*[:\-–]?\s*(?:de\s*)?/i);
  if (m) { rounds = Number(m[1]); t = t.slice(m[0].length); }
  const blocks = t.split(/\s*(?:,|;|\n|\+)\s*|\s+y\s+(?=\d)/).map((b) => b.trim()).filter(Boolean);
  return { rounds, blocks };
}
function typeLabel(x, t) { return x.type === 'fuerza' && x.data?.sport ? (CARDIO[x.data.sport] || 'Cardio') : x.type === 'fuerza' && supersets(x.data?.title) ? 'Fuerza' : t.label; }
function supersets(title) {
  const t = String(title || ''), out = [], re = /(\d+)\s*[x×]\s*\(([^)]+)\)/gi; let m;
  while ((m = re.exec(t))) out.push({ sets: Number(m[1]), items: m[2].split(/\s*\+\s*/).map((q) => q.trim()).filter(Boolean).map(parseBlock) });
  return out.length ? out : null;
}
function ssShort(ss) { return ss.map((g) => `${g.sets}×(${g.items.map((b) => `${b.qty ?? ''} ${b.name.split(' ')[0].toLowerCase()}`.trim()).join(' + ')})`).join(' + '); }
function sessionTitle(x) {
  const d = x.data || {};
  if (d.race && d.name) return d.name;
  if (x.type === 'rodaje' || x.type === 'larga') return d.km ? `${nf2(d.km)} km · ${pace(d.secs, d.km)}` : d.secs ? `${fmtVal(d.secs, 'time')} · sin distancia` : 'Rodaje';
  if (x.type === 'series') return `${d.reps} × ${d.dist} m`;
  if (x.type === 'emom') { const ev = emomEvery(d); return `${ev > 1 ? 'E' + ev + 'MOM' : 'EMOM'} ${d.min}' · ${d.rounds ?? Math.floor(d.min / ev)} rondas`; }
  if (x.type === 'fartlek') return d.km ? `${d.km} km${d.secs ? ' · ' + pace(d.secs, d.km) : ''}` : (d.secs ? fmtVal(d.secs, 'time') : 'Fartlek');
  if (x.type === 'hibrido') return d.name || `${d.rounds || 1} ronda${(d.rounds || 1) > 1 ? 's' : ''} · ${(d.blocks || []).length} bloques${d.secs ? ' · ' + fmtVal(d.secs, 'time') : ''}`;
  if (x.type === 'amrap') { const L = amrapLadder(x); return L?.end ? `AMRAP ${d.min}' · ${L.end}` : `AMRAP ${d.min}' · ${d.rounds || 0} rondas`; }
  if (x.type === 'fuerza' && d.prog?.name) return d.prog.name;
  if (x.type === 'fuerza' && d.sport) return [d.ckm ? nf1(d.ckm) + ' km' : '', d.secs ? fmtVal(d.secs, 'time') : '', d.hr ? d.hr + ' ppm' : ''].filter(Boolean).join(' · ') || CARDIO[d.sport] || 'Cardio';
  const SS = x.type === 'fuerza' && supersets(d.title); if (SS) return `${SS.length === 1 ? 'Superserie' : SS.length + ' superseries'} · ${SS.reduce((a, g) => a + g.sets, 0)} series`;
  const fb = splitBlocks(d.title);
  if (fb.blocks.length > 2) return `${fb.rounds > 1 ? fb.rounds + ' rondas · ' : ''}${fb.blocks.length} bloques`;
  const tt = d.title || 'Sesión'; return tt.length > 42 ? tt.slice(0, 40) + '…' : tt;
}

const runKm = (blocks) => blocks.filter(isRun).reduce((a, b) => { const m = b.match(/(\d+(?:[.,]\d+)?)\s*(km|m)\b/i); if (!m) return a; const v = Number(m[1].replace(',', '.')); return a + (m[2].toLowerCase() === 'km' ? v : v / 1000); }, 0);
function runTitle(x) {
  const d = x.data || {};
  if (d.race && d.name) return d.name;
  if (['rodaje', 'larga', 'fartlek'].includes(x.type) && d.km) return (x.note && x.note.length < 34 ? x.note : `${d.km.toLocaleString('es-ES')} km`);
  return '';
}
function runStats(x) {
  const d = x.data || {}; let a = [];
  if (['rodaje', 'larga', 'fartlek'].includes(x.type) && d.km && d.secs) a = [[fmtVal(d.secs, 'time'), 'tiempo'], [fmtVal(d.secs / d.km, 'time'), '/km']];
  else if (x.type === 'series' && d.times?.length) { const avg = d.times.reduce((p, c) => p + c, 0) / d.times.length;
    a = [[fmtVal(d.times.reduce((p, c) => p + c, 0), 'time'), 'en series'], [fmtVal(avg / (d.dist / 1000), 'time'), '/km']]; if (d.dist !== 1000) a.push([fmtVal(avg, 'time'), 'media serie']); }
  return a.length ? `<div class="rstats">${a.map(([v, l], i) => `<span class="${i === 1 ? 'pace' : ''}"><b>${v}</b>${l}</span>`).join('')}</div>` : '';
}
const sesKm = (x) => {
  const d = x.data || {};
  if (x.type === 'series') return (d.dist * d.reps) / 1000;
  if (d.km) return Number(d.km);
  if (Array.isArray(d.parts) && d.parts.length && !(d.blocks || []).length) return Math.round(d.parts.reduce((a, p) => a + sesKm({ type: p.type || 'hibrido', data: p.data || {} }), 0) * (d.rounds || 1) * 100) / 100;
  const src = x.type === 'hibrido' ? { rounds: d.rounds || 1, blocks: d.blocks || [] } : x.type === 'emom' || x.type === 'amrap' ? { rounds: x.type === 'emom' ? (d.rounds ?? Math.floor(d.min / emomEvery(d))) : (d.rounds || 1), blocks: splitBlocks(d.work || '').blocks } : x.type === 'fuerza' ? splitBlocks(d.title) : null;
  if (!src) return 0;
  const km = src.blocks.map(parseBlock).filter((b) => b.qty && b.name === 'Carrera' || (b.qty && /carrera|run|correr/i.test(b.name))).reduce((a, b) => a + (b.unit === 'km' ? b.qty : b.unit === 'm' ? b.qty / 1000 : 0), 0);
  return Math.round(km * src.rounds * 100) / 100;
};
const sesMin = (x) => (x.data.secs ? x.data.secs / 60 : Number(x.data.min || 0));
const isRun = (b) => /\b(km|m)\b.*\b(run|carrera|correr|corriendo)\b|\b(run|carrera|correr)\b|^\s*\d+([.,]\d+)?\s*(km|m)\s*$/i.test(b);
function viewSes() {
  const today = iso(new Date()), mon = mondayOf(today);
  const SES = visSessions();
  const wk = SES.filter((x) => x.day >= mon);
  const km = wk.reduce((a, x) => a + sesKm(x), 0), mins = wk.reduce((a, x) => a + (S.run ? runSecs(x) / 60 : sesMin(x)), 0);
  const days = [0, 1, 2, 3, 4, 5, 6].map((n) => addDays(mon, n));
  const perDay = days.map((d) => SES.filter((x) => x.day === d).reduce((a, x) => a + sesMin(x) + 1, 0));
  const max = Math.max(30, ...perDay);
  const groups = []; SES.forEach((x) => { const g = groups[groups.length - 1]; if (g && g.day === x.day) g.items.push(x); else groups.push({ day: x.day, items: [x] }); });
  const card = (x) => { const t = stOf(x), d = x.data || {};
    const blocksOf = x.type === 'fuerza' ? (supersets(d.title) ? [] : splitBlocks(d.title).blocks) : d.blocks;
    const chips = (x.type === 'hibrido' || (x.type === 'fuerza' && blocksOf.length > 2)) ? (blocksOf || []).slice(0, 5).map((b) => `<span class="bk ${isRun(b) ? 'run' : ''}">${esc(b)}</span>`).join('') + ((blocksOf || []).length > 5 ? `<span class="bk">+${blocksOf.length - 5}</span>` : '') : '';
    const title = x.type === 'fuerza' && !supersets(d.title) && (d.title || '').length > 40 ? d.title.slice(0, 38) + '…' : sessionTitle(x);
    return `<div class="s3d" data-act="open-session" data-sw="ses" data-id="${x.id}" style="--c:${t.color}">
      <div class="s3d-ic">${t.icon}</div>
      <div class="grow" style="min-width:0"><div class="s3d-type">${esc(typeLabel(x, t))}${runLaps(x) ? '<span class="lp-dot">· por km</span>' : ''}</div><div class="s3d-title">${esc(runTitle(x) || title)}</div>${runStats(x)}${chips ? `<div class="bks">${chips}</div>` : ''}</div>
      <div class="s3d-side">${sesKm(x) ? `<b>${sesKm(x).toLocaleString('es-ES', { maximumFractionDigits: 1 })}</b><span>km</span>` : sesMin(x) ? `<b>${Math.round(sesMin(x))}</b><span>min</span>` : ''}${x.rpe ? `<em>${rpeBadge(x.rpe)}</em>` : ''}</div></div>`; };
  return `<h1>Entrenos</h1>
    <div class="wk3d">
      <div class="wk-top"><div><div class="sv">${km.toLocaleString('es-ES', { maximumFractionDigits: 1 })}<small> km</small></div><div class="sl">Esta semana</div></div>
        <div><div class="sv">${wk.length}</div><div class="sl">Sesiones</div></div><div><div class="sv sv-t">${(() => { const m = Math.round(mins || 0), h = Math.floor(m / 60); return h ? `${h}h ${m % 60}min` : `${m}min`; })()}</div><div class="sl">Tiempo</div></div></div>
      <div class="wk-bars">${days.map((d, i) => `<div class="wb ${d === today ? 'today' : ''}"><i class="${perDay[i] ? '' : 'z'}" style="height:${perDay[i] ? Math.max(12, (perDay[i] / max) * 100) : 4}%"></i><span>${DOW[i]}</span></div>`).join('')}</div>
    </div>
    <div class="row"><button class="btn big grow" data-act="new-session">+ Registrar sesión</button><button class="btn ai" data-act="ai-paste">${G.mic} IA</button></div>
    <div class="duo"><button class="duo-b" data-act="gen"><span class="tile3d">${i3('spark')}</span><b>Crear entreno</b><small>15–45 min con IA</small></button>
      <button class="duo-b" data-act="roulette"><span class="tile3d">${i3('wheel')}</span><b>Ruleta</b><small>Benchmarks míticos</small></button></div>
    <button class="link small" data-act="strava" style="display:block;margin:8px auto 0;color:var(--gold)">${G.upload} Importar actividades (Strava o CSV)</button>
    ${groups.length ? groups.map((g) => `<h2 class="cap1">${esc(niceDate(g.day))}</h2>${g.items.map(card).join('')}`).join('') : `<div class="emp-il"><img src="icons/ema/sin-entrenos.webp" alt=""><b>La línea de salida te espera</b><span>Registra tu primera sesión con voz, foto o texto.</span></div>`}
    <p class="muted small" style="text-align:center;margin-top:24px;opacity:.6">versión 198</p>`;
}

function openSessionForm() {
  let type = 'rodaje';
  const bg = sheet(`<h3>Registrar sesión</h3>
    <div class="chips" id="s-types">${Object.entries(STYPES).filter(([k]) => !S.run || RUN_TYPES.includes(k)).map(([k, t]) => `<button class="chip ${k === type ? 'on' : ''}" data-t="${k}">${t.icon} ${t.label}</button>`).join('')}</div>
    <div id="s-fields"></div>
    <div class="live" id="s-live"></div>
    <label>¿Cómo te has sentido? <b id="s-rpev">6</b>/10 <span id="s-rpee">${rpeBadge(6)}</span></label>
    <input id="s-rpe" type="range" min="1" max="10" value="6" style="padding:0">
    <label>Fecha</label><input id="s-day" type="date" value="${iso(new Date())}">
    <label>Nota (opcional)</label><input id="s-note" placeholder="Ej.: con viento, piernas cargadas…">
    <div id="s-err" class="err"></div>
    <button class="btn block big" id="s-save" style="margin-top:16px">Guardar sesión</button>`);
  const $f = bg.querySelector('#s-fields'), $live = bg.querySelector('#s-live');
  const F = {
    rodaje: `<div class="grid2"><div><label>Distancia (km)</label><input id="f-km" inputmode="decimal" placeholder="10"></div><div><label>Tiempo</label><input id="f-t" inputmode="decimal" placeholder="45:30"></div></div>`,
    larga: '',
    series: `<div class="grid2"><div><label>Nº de series</label><input id="f-reps" inputmode="numeric" placeholder="8"></div><div><label>Distancia (m)</label><input id="f-dist" inputmode="numeric" placeholder="400"></div></div>
      <label>Tiempos de cada serie</label><input id="f-times" inputmode="decimal" placeholder="1:22 1:21 1:20 1:19… (o solo la media)">
      <label>Recuperación</label><input id="f-rest" placeholder="90 s · 1' trote">`,
    emom: `<div class="grid2"><div><label>Cada (min)</label><input id="f-every" inputmode="numeric" placeholder="1" value="1"></div><div><label>Minutos totales</label><input id="f-min" inputmode="numeric" placeholder="20"></div></div>
      <label>Rondas completadas</label><input id="f-rounds" inputmode="numeric" placeholder="Si las hiciste todas, déjalo vacío">
      <label>Qué hacías cada minuto</label><input id="f-work" placeholder="12 wall balls + 10 burpees">`,
    amrap: `<div class="grid2"><div><label>Minutos</label><input id="f-min" inputmode="numeric" placeholder="15"></div><div><label>Rondas</label><input id="f-rounds" inputmode="numeric" placeholder="6"></div></div>
      <label>Reps extra</label><input id="f-reps2" inputmode="numeric" placeholder="12">
      <label>Ejercicios</label><input id="f-work" placeholder="10 KB swings + 10 box jumps + 200 m">`,
    fuerza: `<label>Qué has hecho</label><input id="f-title" placeholder="Pierna: sentadilla 5×5 a 100 kg"><label>Duración (min)</label><input id="f-min" inputmode="numeric" placeholder="60">`,
  };
  F.larga = F.rodaje;
  F.fartlek = F.rodaje + `<div class="grid2"><div><label>Nº de cambios</label><input id="f-ch" inputmode="numeric" placeholder="8"></div><div><label>Estructura</label><input id="f-det" placeholder="1' fuerte / 1' suave"></div></div>`;
  F.hibrido = `<label>Nombre (opcional)</label><input id="f-name" placeholder="Simulacro Hyrox, Murph…">
    <div class="grid2"><div><label>Rondas</label><input id="f-rounds" inputmode="numeric" placeholder="2"></div><div><label>Tiempo total</label><input id="f-t" inputmode="decimal" placeholder="38:20"></div></div>
    <label>Bloques (uno por línea)</label><textarea id="f-blocks" rows="5" placeholder="1 km run&#10;30 sentadillas&#10;500 m remo&#10;50 m burpees"></textarea>`;
  const val = (id) => bg.querySelector('#' + id)?.value?.trim() || '';
  const read = () => {
    if (type === 'rodaje' || type === 'larga') return { km: Number(val('f-km').replace(',', '.')), secs: parseVal(val('f-t'), 'time') };
    if (type === 'fartlek') return { km: Number(val('f-km').replace(',', '.')) || null, secs: parseVal(val('f-t'), 'time') || null, changes: Number(val('f-ch')) || null, detail: val('f-det') || null };
    if (type === 'hibrido') { const blocks = val('f-blocks').split('\n').map((x) => x.trim()).filter(Boolean);
      return { name: val('f-name') || null, rounds: Number(val('f-rounds')) || 1, secs: parseVal(val('f-t'), 'time') || null, blocks, km: runKm(blocks) * effRounds(blocks, Number(val('f-rounds')) || 1) || null }; }
    if (type === 'series') return { reps: Number(val('f-reps')), dist: Number(val('f-dist')), times: parseTimes(val('f-times')), rest: val('f-rest') || null };
    if (type === 'emom') { const every = Number(val('f-every')) || 1, min = Number(val('f-min'));
      return { every, min, rounds: val('f-rounds') ? Number(val('f-rounds')) : Math.floor(min / every), work: val('f-work') || null }; }
    if (type === 'amrap') return { min: Number(val('f-min')), rounds: Number(val('f-rounds')) || 0, reps: Number(val('f-reps2')) || 0, work: val('f-work') || null };
    return { title: val('f-title'), min: Number(val('f-min')) || null };
  };
  const live = () => {
    const d = read(); let h = '';
    if ((type === 'rodaje' || type === 'larga') && d.km && d.secs) h = `Ritmo: <b>${pace(d.secs, d.km)}</b>`;
    if (type === 'series' && d.reps && d.dist) {
      const t = d.times; h = `Volumen: <b>${((d.reps * d.dist) / 1000).toLocaleString('es-ES')} km</b>`;
      if (t.length) { const avg = t.reduce((a, b) => a + b, 0) / t.length; h += ` · Media <b>${fmtVal(avg, 'time')}</b> (${pace(avg, d.dist / 1000)})`; }
    }
    $live.innerHTML = h;
  };
  const paint = () => { $f.innerHTML = F[type]; bg.querySelectorAll('#s-types .chip').forEach((c) => c.classList.toggle('on', c.dataset.t === type)); live(); };
  bg.querySelector('#s-types').addEventListener('click', (e) => { const c = e.target.closest('[data-t]'); if (c) { type = c.dataset.t; paint(); } });
  $f.addEventListener('input', live);
  const $r = bg.querySelector('#s-rpe');
  $r.addEventListener('input', () => { bg.querySelector('#s-rpev').textContent = $r.value; bg.querySelector('#s-rpee').innerHTML = rpeBadge($r.value); });
  paint();
  bg.querySelector('#s-save').addEventListener('click', async (ev) => {
    const sbtn = ev.currentTarget; if (sbtn.dataset.busy) return; sbtn.dataset.busy = '1'; setTimeout(() => { delete sbtn.dataset.busy; }, 2500);
    const err = bg.querySelector('#s-err'); err.textContent = '';
    const d = read();
    if ((type === 'rodaje' || type === 'larga') && !(d.km > 0 && d.secs > 0)) return (err.textContent = 'Pon distancia y tiempo.');
    if (type === 'series') {
      if (!(d.reps > 0 && d.dist > 0)) return (err.textContent = 'Pon nº de series y distancia.');
      if (d.times.length === 1 && d.reps > 1) d.times = Array(d.reps).fill(d.times[0]);
    }
    if ((type === 'emom' || type === 'amrap') && !(d.min > 0)) return (err.textContent = 'Pon los minutos.');
    if (type === 'hibrido' && !d.blocks.length) return (err.textContent = 'Añade al menos un bloque.');
    if (type === 'fartlek' && !(d.km || d.secs)) return (err.textContent = 'Pon distancia o tiempo.');
    if (type === 'fuerza' && !d.title) return (err.textContent = 'Escribe qué has hecho.');
    const row = { user_id: S.me.id, day: val('s-day'), type, data: d, rpe: Number($r.value), note: val('s-note') || null };
    const { data, error } = await sb.from('sessions').insert(row).select().single();
    if (error) return (err.textContent = 'No se pudo guardar. Inténtalo de nuevo.');
    S.sessions.unshift(data); S.sessions.sort((a, b) => b.day.localeCompare(a.day) || b.id - a.id);
    bg.remove(); S.tab = 'ses'; render(); openSummary(data, true);
  });
}

function emomEvery(d) {
  let ev = d.every || 1;
  if (ev === 1 && d.rounds && d.min && d.rounds < d.min && d.min % d.rounds === 0) ev = d.min / d.rounds; // datos antiguos sin «cada»
  return ev;
}
// Rondas distintas en formato compacto: tramos de carrera finos y estaciones con icono, reparto y carga
function roundsHtml(G) {
  const row = (b) => { const run = /^(carrera|run|correr)/i.test(b.name) || /carrera/i.test(b.name) && b.unit !== '';
    const q = b.qty != null ? `${fmtQty(b.qty, '')}<small>${b.unit && b.unit !== 'x' ? b.unit : ''}</small>` : '';
    if (run) return `<div class="st run"><span class="st-i">${i3('shoe')}</span><b class="st-q">${q}</b><span class="st-n">${esc(b.name.replace(/^carrera\s*/i, 'Carrera '))}</span></div>`;
    const ppl = '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><circle cx="17" cy="9" r="2.4"/><path d="M16 14.6c2.8.2 5 2.2 5 5.4"/></svg>', kgI = '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8h12l2 12H4z"/><path d="M9 8a3 3 0 0 1 6 0"/></svg>';
    return `<div class="st"><span class="st-i">${blockIcon(b.name)}</span><b class="st-q">${q}</b><div class="st-n"><span>${esc(b.name)}</span>${b.per || b.weight ? `<div class="st-tags">${b.per ? `<em class="st-p">${ppl}${esc(b.per.replace(/\s*por persona/i, ' por persona'))}</em>` : ''}${b.weight ? `<em class="st-w">${kgI}${esc(b.weight)}</em>` : ''}</div>` : ''}</div></div>`; };
  return `<div class="rgs">${G.map((g) => { const L = g.items.map(parseBlock), km = L.filter((b) => /carrera|run/i.test(b.name)).reduce((a, b) => a + (b.unit === 'km' ? b.qty : b.unit === 'm' ? b.qty / 1000 : 0), 0), nst = L.filter((b) => !/carrera|run/i.test(b.name)).length;
    const M = g.mult || 1, tot = L.filter((b) => b.qty != null && b.unit === 'm').sort((a, b) => b.qty - a.qty)[0];
    if (g.set) { const R = M === 1 ? '1 ronda' : `${M} rondas`, sub = tot ? `${(tot.qty * M / 1000).toLocaleString("es-ES", { maximumFractionDigits: 2 })} km ${esc(tot.name.toLowerCase())}` : '';
      return `<div class="rg2 rg2-set"><div class="rg2-h"><span class="rg2-m">${M}<i>×</i></span><div class="rg2-t"><b>${esc(g.label)}</b><span>${R} de</span></div>${sub ? `<small>${sub}</small>` : ''}</div>${L.map(row).join('')}</div>`; }
    return `<div class="rg2"><div class="rg2-h"><span class="rg2-n">${g.n}</span><b>${esc(g.label || 'Ronda ' + g.n)}</b>${M > 1 ? `<span class="rg2-x">× ${M} rondas</span>` : ''}<small>${M > 1 ? (tot ? `${(tot.qty * M).toLocaleString('es-ES')} m ${esc(tot.name.toLowerCase())}` : '') : [km ? `${nf1(km)} km` : '', nst ? `${nst} ${nst === 1 ? 'estación' : 'estaciones'}` : ''].filter(Boolean).join(' · ')}</small></div>${L.map(row).join('')}</div>`; }).join('')}</div>`;
}
// Libras a los kilos habituales del box (14 lb → 6 kg, 20 lb → 9 kg…)
const LB_KG = { 6: 3, 8: 4, 10: 4, 12: 5, 14: 6, 15: 7, 16: 7, 18: 8, 20: 9, 25: 11, 26: 12, 30: 14, 35: 16, 40: 18, 44: 20, 45: 20, 50: 22, 53: 24, 55: 25, 62: 28, 70: 32, 88: 40 };
const lbToKg = (lb) => LB_KG[lb] ?? Math.round(lb * 0.4536);
const effRounds = (blocks, r) => (groupsOf(blocks) ? 1 : r || 1);
// Km de carrera de bloques agrupados (cada bloque por sus rondas)
const groupKm = (G) => G.reduce((a, g) => a + g.items.map(parseBlock).filter((b) => /carrera|run|correr/i.test(b.name)).reduce((s2, b) => s2 + (b.unit === 'km' ? b.qty : b.unit === 'm' ? b.qty / 1000 : 0), 0) * g.mult, 0);
// Totales por ejercicio de bloques agrupados
function groupTotals(G) { const T = new Map(); G.forEach((g) => g.items.map(parseBlock).forEach((b) => { if (b.qty == null) return; const k = b.name.toLowerCase() + '|' + (b.unit || ''); const o = T.get(k) || { name: b.name, unit: b.unit || '', q: 0 }; o.q += b.qty * g.mult; T.set(k, o); })); return [...T.values()]; }
const RONDA_RE = /^Ronda\s+(\d+)\s*[·:.\-–]\s*/i;
// Agrupa bloques «Ronda N · …» en rondas distintas (cada una hecha una vez)
const BLOQ_RE = /^Bloque\s+(\d+)\s*\((\d+)\s*rondas?\)\s*[·:.\-–]\s*/i, NRD_RE = /^(\d+)\s*rondas?\s*(?:de)?\s*[:·]\s*/i;
// Bloques con sus propias rondas: «Bloque 1 (4 rondas) · …» o «4 rondas de: A + B»
function setGroups(blocks) {
  const L = (blocks || []).map(String);
  if (L.filter((b) => BLOQ_RE.test(b)).length >= 2) { const G = []; L.forEach((b) => { const m = b.match(BLOQ_RE); const n = m ? Number(m[1]) : G[G.length - 1]?.n || 1; let g = G.find((x) => x.n === n); if (!g) G.push((g = { n, mult: m ? Number(m[2]) : 1, items: [], label: `Bloque ${n}`, set: true })); g.items.push(b.replace(BLOQ_RE, '')); }); return G.sort((a, b) => a.n - b.n); }
  if (L.length >= 2 && L.every((b) => NRD_RE.test(b))) return L.map((b, i) => ({ n: i + 1, mult: Number(b.match(NRD_RE)[1]), items: b.replace(NRD_RE, '').split(/\s+\+\s+/).map((z) => z.trim()).filter(Boolean), label: `Bloque ${i + 1}`, set: true }));
  return null;
}
const groupsOf = (blocks) => roundGroups(blocks) || setGroups(blocks);
function roundGroups(blocks) {
  const L = (blocks || []).map(String); if (L.filter((b) => RONDA_RE.test(b)).length < 2) return null;
  const G = []; L.forEach((b) => { const m = b.match(RONDA_RE), n = m ? Number(m[1]) : (G[G.length - 1]?.n || 1); let g = G.find((x) => x.n === n); if (!g) G.push((g = { n, mult: 1, items: [], label: `Ronda ${n}` })); g.items.push(b.replace(RONDA_RE, '')); });
  return G.sort((a, b) => a.n - b.n);
}
function sledLoad(raw) {
  const m = raw.match(/(\d+(?:[.,]\d+)?)\s*kg\s*(?:en\s+discos|añadidos|de\s+discos)?\s*(?:\(\s*(\d+)\s*[x×]\s*(\d+(?:[.,]\d+)?)\s*kg\s*\))?\s*\+\s*(?:el\s+)?peso\s+del\s+trineo/i);
  if (!m) return null; return { text: m[0], label: `${m[1]} kg en discos${m[2] ? ` (${m[2]} × ${m[3]} kg)` : ''} + peso del trineo` };
}
function parseBlock(b) {
  let raw = String(b).trim().replace(RONDA_RE, '');
  const sl = sledLoad(raw); if (sl) raw = raw.replace(sl.text, '').replace(/[,;]\s*$/, '').trim();
  const pm = raw.match(/\(([^()]*por\s+persona[^()]*)\)/i); const per = pm ? pm[1].trim() : ''; if (pm) raw = raw.replace(pm[0], '').replace(/\s{2,}/g, ' ').replace(/\s+([,;])/g, '$1').trim();
  const r = parseBlock0(raw); r.raw = String(b).trim(); if (sl) r.weight = sl.label; r.per = per; r.name = r.name.replace(/[,;]\s*$/, '').trim(); return r;
}
function parseBlock0(raw) { const w = raw.match(/(?:con\s+)?(\d+\s*[x×]\s*)?(\d+(?:[.,]\d+)?)\s*(kg|kilos?|kilogramos?|lbs?|libras?)\b/i);
  const m = raw.match(/^(\d+(?:[.,]\d+)?)\s*(km|kil[oó]metros?|metros?|m|cal(?:or[ií]as)?|reps?|repeticiones|x)?\b\s*(?:de\s+)?(.*)$/i);
  let qty = null, unit = '', name = raw;
  if (m) { qty = Number(m[1].replace(',', '.')); unit = (m[2] || '').toLowerCase(); name = m[3] || raw; if (unit === 'x' || unit.startsWith('rep')) unit = ''; if (/^kil/.test(unit)) unit = 'km'; else if (/^metro/.test(unit)) unit = 'm'; else if (/^cal/.test(unit)) unit = 'cal'; }
  name = name.replace(/\s*(con\s+)?(dos|2)?\s*(\d+\s*[x×]\s*)?\d+(?:[.,]\d+)?\s*(?:kg|kilos?|kilogramos?|lbs?|libras?)\b.*$/i, '').replace(/\s+de$/i, '').trim();
  { const nm = name.replace(/\s+con\s+(dos|2|una|1)?\s*(kettlebells?|kbs?|mancuernas?|discos?|pesas?|balón|pelota)?\s*$/i, '').trim(); if (nm.includes(' ') || nm === name) name = nm; }
  if (m && !m[3] && (unit === 'km' || unit === 'm')) name = unit === 'km' ? 'Carrera' : 'Distancia';
  if (/^(run|running|correr)$/i.test(name.trim())) name = 'Carrera';
  name = name.charAt(0).toUpperCase() + name.slice(1);
  const weight = w ? (w[1] ? w[1].replace(/\s/g, '').replace('x', '×') : (/\b(dos|2)\s+(kettlebells?|kbs?|mancuernas?|pesas?)\b|\b2\s*x\s*\d/i.test(raw) ? '2×' : '')) + (/^(lb|libra)/i.test(w[3]) ? lbToKg(Number(w[2].replace(',', '.'))) : w[2]) + ' kg' : '';
  return { raw, qty, unit, name: name || raw, weight };
}
function blockIcon(name) {
  const n = name.toLowerCase();
  if (n === 'distancia') return i3('road');
  if (/ski|esqu/.test(n)) return i3('ski');
  if (/remo|row/.test(n)) return i3('row');
  if (/bici|bike|assault|airbike|echo/.test(n)) return i3('bike');
  if (/comba|double.?under|rope|saltos? a la/.test(n)) return i3('rope');
  if (/box jump|cajón|cajon|step.?up/.test(n)) return i3('box');
  if (/burpee|salto|jump|broad/.test(n)) return i3('jump');
  if (/wall ?ball|balón|pelota|ball/.test(n)) return i3('ball');
  if (/farmer|granjer|carry/.test(n)) return i3('farmer');
  if (/pull|cuerda|tirar|arrastr/.test(n) && /sled|trineo/.test(n)) return i3('sledpull');
  if (/sled|trineo/.test(n)) return i3('sled');
  if (/zancada|lunge|walking|sandbag|saco/.test(n)) return i3('walk');
  if (/kettle|swing|kb|rusa/.test(n)) return i3('kettle');
  if (/dominada|pull.?up|chin.?up|muscle.?up|toes.?to/.test(n)) return i3('pullup');
  if (/flexi[oó]n|push.?up|fondos/.test(n)) return i3('pushup');
  if (/press|overhead|militar|jerk|push.?press|hombro/.test(n)) return i3('press');
  if (/sentadilla|squat|thruster/.test(n)) return i3('squat');
  if (/muerto|deadlift|clean|snatch|cargada|arrancada|barra/.test(n)) return i3('deadlift');
  if (/peso|mancuerna|dumbbell|curl|remo con/.test(n)) return i3('dumbbell');
  if (/run|carrera|correr|trote|sprint|milla|\bkm\b/.test(n)) return i3('shoe');
  if (/calent|movilidad|estira|calma/.test(n)) return i3('wave');
  return i3('flame');
}
const fmtQty = (q, u) => (u === 'km' ? `${q.toLocaleString('es-ES')} km` : u === 'm' ? (q >= 1000 ? `${(q / 1000).toLocaleString('es-ES')} km` : `${q.toLocaleString('es-ES')} m`) : u === 'cal' ? `${q} cal` : `${q.toLocaleString('es-ES')}`);
function openSummary(x, fresh) {
  const t = stOf(x), d = x.data || {};
  const nf = (n, dec = 1) => Number(n).toLocaleString('es-ES', { maximumFractionDigits: dec });
  let head = sessionTitle(x), kpis = [], blocks = [], rounds = 1, extra = '';
  if (['rodaje', 'larga', 'fartlek'].includes(x.type)) {
    head = d.race && d.name ? d.name : d.km ? `${nf(d.km, 2)} km` : d.secs ? fmtVal(d.secs, 'time') : t.label;
    kpis = d.km ? [[d.secs ? fmtVal(d.secs, 'time') : '—', 'tiempo'], [d.secs ? fmtVal(d.secs / d.km, 'time') : '—', 'min/km'], [d.secs ? nf(d.km / (d.secs / 3600), 1) : '—', 'km/h']] : [[d.secs ? fmtVal(d.secs, 'time') : '—', 'tiempo'], [d.hr ? d.hr : '—', 'ppm'], [x.rpe || '—', 'esfuerzo']];
    if (x.type === 'fartlek' && (d.changes || d.detail)) extra = `<div class="sx-chip">${d.changes ? d.changes + ' cambios' : ''}${d.changes && d.detail ? ' · ' : ''}${esc(d.detail || '')}</div>`;
  } else if (x.type === 'series') {
    const tt = d.times || [], avg = tt.length ? tt.reduce((p, c) => p + c, 0) / tt.length : 0;
    head = `${d.reps} × ${d.dist >= 1000 ? nf(d.dist / 1000) + ' km' : d.dist + ' m'}`;
    kpis = [[avg ? fmtVal(avg / (d.dist / 1000), 'time') : '—', 'min/km'], [tt.length ? fmtVal(Math.min(...tt), 'time') : '—', 'mejor serie'], [nf((d.dist * d.reps) / 1000), 'km de calidad']];
    if (d.rest) extra = `<div class="sx-chip">Recuperación ${esc(d.rest)}</div>`;
  } else if (x.type === 'emom') {
    const ev = emomEvery(d); rounds = d.rounds ?? Math.floor(d.min / ev);
    head = `${ev > 1 ? 'E' + ev + 'MOM' : 'EMOM'} · ${d.min}'`;
    kpis = [[rounds, 'rondas'], [`${ev}'`, 'cada'], [`${d.min}'`, 'total']];
    blocks = splitBlocks(d.work || '').blocks;
  } else if (x.type === 'amrap' && amrapLadder(x)) {
    const L = amrapLadder(x); rounds = 1; head = `AMRAP · ${d.min}'`;
    kpis = [[`${d.min}'`, 'duración'], [d.rounds || '—', 'rondas'], [(L.endShort || '—').replace(/\s*remo$/i, ''), 'remo final']];
    blocks = [];
    const parts = String(L.start).split(/\s*\+\s*/).filter(Boolean).map(parseBlock);
    extra = `<div class="lad"><div class="lad-p"><i></i><div class="lad-t">Empieza</div>${parts.map((b) => `<div class="ssx-r"><b>${b.qty ?? ''}${b.unit && b.unit !== 'x' ? '<small> ' + b.unit + '</small>' : ''}</b><span>${esc(b.name)}</span>${b.weight ? `<em>${esc(b.weight)}</em>` : ''}</div>`).join('')}</div><div class="lad-p"><i></i><div class="lad-t">Cada ronda</div><div class="lad-inc">${esc(L.inc)}</div></div>${L.end ? `<div class="lad-p end"><i></i><div class="lad-t">Final</div><div class="lad-end">${esc(L.end.replace(/^hasta\s+/i, ''))}</div></div>` : ''}</div>` + (extra || '');
  } else if (x.type === 'amrap') {
    rounds = d.rounds || 1; head = `AMRAP · ${d.min}'`;
    kpis = [[d.rounds || 0, 'rondas'], [d.reps ? '+' + d.reps : '—', 'reps extra'], [`${d.min}'`, 'total']];
    blocks = splitBlocks(d.work || '').blocks;
  } else if (x.type === 'hibrido' && Array.isArray(d.parts) && d.parts.length) {
    head = d.title || d.name || 'Sesión completa'; blocks = [];
    const PT = partTotals(d.parts), big = PT.filter((q) => q.unit === 'm').sort((a2, b2) => b2.q - a2.q)[0];
    kpis = [[d.parts.length, 'bloques'], [d.secs ? fmtVal(d.secs, 'time') : d.min ? d.min + "'" : '—', 'tiempo'], d.km ? [nf2(d.km), 'km carrera'] : big ? [big.q, `m ${big.name.toLowerCase()}`] : [PT.reduce((a2, q) => a2 + (q.unit ? 0 : q.q), 0) || '—', 'reps']];
    extra = `<div class="pts">${d.parts.map((pp, i) => partHtml(pp, i)).join('')}</div>${PT.length > 1 ? `<div class="ptt"><div class="ptt-h">Total de la sesión</div><div class="ptt-g">${PT.map((q) => `<div><b>${q.q.toLocaleString('es-ES')}${q.unit ? `<small> ${q.unit}</small>` : ''}</b><span>${esc(q.name)}</span></div>`).join('')}</div></div>` : ''}`;
  } else if (x.type === 'hibrido') {
    rounds = d.rounds || 1; blocks = d.blocks || [];
    head = d.name || `${rounds > 1 ? rounds + ' rondas' : 'Híbrido'}`;
    const GH = groupsOf(blocks);
    if (GH) { const TT = groupTotals(GH).filter((o) => o.unit === 'm' || o.unit === 'km').sort((a, b) => b.q - a.q)[0]; kpis = [[GH.length, GH[0].mult > 1 || GH.some((g) => g.mult > 1) ? 'bloques' : 'rondas'], [d.secs ? fmtVal(d.secs, 'time') : d.min ? d.min + "'" : '—', 'tiempo'], d.km ? [nf(d.km), 'km carrera'] : TT ? [TT.q >= 1000 ? nf(TT.q / 1000, 2) : TT.q.toLocaleString('es-ES'), `${TT.q >= 1000 ? 'km' : 'm'} ${TT.name.toLowerCase()}`] : ['—', 'km carrera']]; }
    else kpis = [[rounds, 'rondas'], [d.secs ? fmtVal(d.secs, 'time') : '—', 'tiempo'], [d.km ? nf(d.km) : '—', 'km carrera']];
  } else if (x.type === 'fuerza' && d.sport) {
    head = d.ckm ? `${nf(d.ckm, 2)} km` : CARDIO[d.sport] || 'Cardio';
    kpis = [[d.secs ? fmtVal(d.secs, 'time') : d.min ? d.min + "'" : '—', 'tiempo'], [d.ckm && d.secs ? (d.sport === 'bici' ? nf(d.ckm / (d.secs / 3600), 1) : fmtVal(d.secs / d.ckm, 'time')) : '—', d.sport === 'bici' ? 'km/h' : 'min/km'], [d.hr || '—', 'ppm']];
    extra = `<div class="sx-chip">${esc(CARDIO[d.sport] || 'Cardio')} · no suma km de carrera</div>`;
  } else if (supersets(d.title)) {
    const SS = supersets(d.title), series = SS.reduce((a, g) => a + g.sets, 0), reps = SS.reduce((a, g) => a + g.sets * g.items.reduce((q, b) => q + (b.qty || 0), 0), 0);
    head = SS.length === 1 ? 'Superserie' : 'Superseries';
    kpis = [[SS.length, SS.length === 1 ? 'superserie' : 'superseries'], [series, 'series'], [d.min ? d.min + "'" : reps + ' reps', d.min ? 'duración' : 'en total']];
    extra = `<div class="ssx">${SS.map((g) => `<div class="ssx-g"><div class="ssx-k">${g.sets}<small>×</small></div><div class="ssx-l">${g.items.map((b) => `<div class="ssx-r"><b>${b.qty ?? ''}</b><span>${esc(b.name)}</span>${b.weight ? `<em>${esc(b.weight)}</em>` : ''}</div>`).join('')}</div></div>`).join('')}</div>`;
  } else {
    const fb = splitBlocks(d.title); rounds = fb.rounds; blocks = fb.blocks.length > 1 ? fb.blocks : [];
    head = blocks.length ? (rounds > 1 ? `${rounds} rondas` : 'Sesión') : (d.title || 'Sesión');
    kpis = blocks.length ? [[blocks.length, 'bloques'], [rounds, 'rondas'], [d.min ? d.min + "'" : '—', 'duración']] : [[d.secs ? fmtVal(d.secs, 'time') : d.min ? d.min + "'" : '—', 'duración'], [d.hr || '—', 'ppm'], [x.rpe || '—', 'esfuerzo']];
  }
  const pb = blocks.map(parseBlock);
  const compact = (x.type === 'amrap' || x.type === 'emom') && pb.length;
  if (compact) extra = `<div class="cmp"><div class="lad-t">${x.type === 'emom' ? (emomEvery(d) > 1 ? `Cada ${emomEvery(d)} minutos` : 'Cada minuto') : 'Cada ronda'}${rounds > 1 ? ` <span>× ${rounds}</span>` : ''}</div>${pb.map((b) => `<div class="ssx-r"><b>${b.qty != null ? fmtQty(b.qty, '') : ''}${b.unit ? '<small> ' + b.unit + '</small>' : ''}</b><span>${esc(b.name)}</span>${b.weight ? `<em>${esc(b.weight)}</em>` : ''}</div>`).join('')}</div>` + extra;
  const RG0 = x.type === 'hibrido' ? groupsOf(blocks) : null;
  const blocksHtml = RG0 && !compact ? `<div class="sx-sec"><div class="sx-h">${RG0.some((g) => g.mult > 1) ? `Bloques · ${RG0.map((g) => g.mult).join('-')}` : `${RG0.length} rondas`}</div>${roundsHtml(RG0)}</div>`
    : pb.length && !compact ? `<div class="sx-sec"><div class="sx-h">${rounds > 1 ? `Cada ronda <span>× ${rounds}</span>` : 'Bloques'}</div>
    ${pb.map((b, i) => `<div class="sx-b"><span class="sx-n">${i + 1}</span><span class="tile3d sx-bi">${blockIcon(b.name)}</span>
      <div class="grow"><div class="sx-bn">${esc(b.name)}</div>${b.per ? `<div class="sx-bw per">${esc(b.per)}</div>` : ''}${b.weight ? `<div class="sx-bw">${esc(b.weight)}</div>` : ''}</div>
      ${b.qty != null ? `<div class="sx-bq"><b>${fmtQty(b.qty, b.unit)}</b>${rounds > 1 ? `<span>${fmtQty(Math.round(b.qty * rounds * 100) / 100, b.unit)} total</span>` : ''}</div>` : ''}</div>`).join('')}</div>` : '';
  let bars = '';
  if (x.type === 'series' && d.times?.length) {
    const max = Math.max(...d.times), min = Math.min(...d.times);
    bars = `<div class="sx-sec"><div class="sx-h">Serie a serie</div><div class="bars">${d.times.map((v, i) => `<div class="b ${v === min ? 'best' : ''}">
      <span class="bt">${fmtVal(v, 'time')}</span><i style="height:${Math.round(35 + 65 * (1 - (v - min) / ((max - min) || 1)))}%"></i><span class="bn">${i + 1}</span></div>`).join('')}</div></div>`;
  }
  const rm = RG0 ? 1 : rounds, vol = pb.filter((b) => b.qty && (b.unit === 'm' || b.unit === 'km')).reduce((a, b) => a + (b.unit === 'km' ? b.qty * 1000 : b.qty) * rm, 0);
  const reps = pb.filter((b) => b.qty && !b.unit).reduce((a, b) => a + b.qty * rm, 0);
  const kmS = sesKm(x) || 0, motiv = x.rpe >= 9 ? 'Has ido al límite. Así se construye un atleta.' : x.rpe >= 7 ? 'Sesión exigente y bien resuelta.' : ['rodaje', 'larga'].includes(x.type) && kmS >= 15 ? 'Tirada seria. Las piernas lo agradecerán en carrera.' : ['rodaje', 'larga'].includes(x.type) ? 'Kilómetros de base. Así se construye la forma.' : x.type === 'series' ? 'Calidad hecha. Esto es lo que te hace más rápido.' : vol || reps ? 'Trabajo hecho. Constancia por encima de intensidad.' : 'Un día más sumando. Sigue así.';
  const LP = runLaps(x), isRun = ['rodaje', 'larga', 'fartlek'].includes(x.type);
  const lapStrip = LP ? (() => { const P = LP.map((l) => l.secs / l.km), lo = Math.min(...P), hi = Math.max(...P); return `<div class="sx-laps"><div class="sx-lstrip">${LP.map((l, i) => `<i class="${P[i] === lo ? 'best' : ''}" style="--h:${Math.round(35 + 65 * (1 - (P[i] - lo) / ((hi - lo) || 1)))}%;flex:${Math.max(l.km, 0.25)}"></i>`).join('')}</div><div class="sx-lcta">Ver ritmo por kilómetro <span>›</span></div></div>`; })() : '';
  const bg = sheet(`<div class="sx-hero ${LP ? 'tap' : ''}" style="--c:${t.color}" ${LP ? 'role="button" tabindex="0"' : ''}>
      <div class="sx-top"><span class="s3d-ic sx-ic">${t.icon}</span><div class="grow"><div class="sx-type">${esc(x.type === 'fuerza' && supersets(d.title) ? 'Fuerza' : t.label)}</div><div class="sx-date">${fresh ? '¡Registrado!' : esc(niceDate(x.day).replace(/^(\w{3})\w*,/, '$1,').replace(/ de (\w{3})\w+/, ' $1'))}</div></div>
        ${x.rpe ? `<div class="sx-rpe2" title="Esfuerzo percibido ${x.rpe}/10">${rpeBadge(x.rpe)}<span>Esfuerzo</span></div>` : ''}</div>
      <div class="sx-title${String(head).length > 11 && !/^\d/.test(head) ? " sm" : ""}">${esc(head)}</div>${(() => { const pbx = sesPB(x); return pbx ? `<div class="sx-pb"><span class="pb-tag">${i3('trophy')}Récord ${esc(pbx)}</span></div>` : ''; })()}${d.place || d.elev ? `<div class="sx-place">${d.place ? `${li('pin')}<span>${esc(d.place)}</span>` : ''}${d.elev ? `<span class="sx-elev"><b>↑ ${d.elev} m</b> desnivel +${d.elevDown ? ` · ↓ ${d.elevDown} m` : ''}</span>` : ''}</div>` : ''}
      <div class="sx-kpis" style="grid-template-columns:repeat(${Math.max(1, kpis.filter(([v]) => !/^[—–-]?$/.test(String(v).trim())).length)},1fr)">${kpis.filter(([v]) => !/^[—–-]?$/.test(String(v).trim())).map(([v, l]) => `<div><b data-v="${esc(String(v))}">${esc(String(v))}</b><span>${esc(String(v) === '1' ? ({ rondas: 'ronda', bloques: 'bloque', superseries: 'superserie', series: 'serie', sesiones: 'sesión' }[l] || l) : l)}</span></div>`).join('')}</div>
      ${RG0 ? `<div class="sx-tot">${groupTotals(RG0).filter((o) => !kpis.some(([, l]) => String(l).toLowerCase().includes(String(o.name).toLowerCase()))).map((o) => `<span><i class="sx-ti">${blockIcon(o.name)}</i><b>${o.unit === 'm' && o.q >= 1000 ? nf(o.q / 1000, 2) + '<small> km</small>' : o.q.toLocaleString('es-ES') + (o.unit ? `<small> ${o.unit}</small>` : '')}</b><em>${esc(o.name)}</em></span>`).join('')}</div>` : vol || reps ? `<div class="sx-vol">En total: ${vol ? `<b>${vol >= 1000 ? nf(vol / 1000, 2) + ' km' : vol + ' m'}</b> ${sesKm(x) > 0 && Math.abs(sesKm(x) * 1000 - vol) < 1 ? ' corriendo' : ` de distancia${sesKm(x) > 0 ? ` (${nf(sesKm(x), 1)} km corriendo)` : ''}`}` : ''}${vol && reps ? ' · ' : ''}${reps ? `<b>${reps} reps</b>` : ''}</div>` : ''}
      ${extra}
      ${lapStrip}
    </div>
    ${isRun && !LP && x.user_id === S.me.id ? '<button class="sx-addlaps" id="sum-laps">+ Añadir ritmos por km <small>foto del reloj, Strava o a mano</small></button>' : ''}
    ${!x.rpe && x.user_id === S.me.id ? `<div class="sx-sec sx-rate"><div class="sx-h">¿Cómo te sentiste? <span>1 suave · 10 al límite</span></div><div class="rate">${[1,2,3,4,5,6,7,8,9,10].map((n) => `<button data-r="${n}">${n}</button>`).join('')}</div></div>` : ''}
    ${blocksHtml}${bars}
    ${x.note ? `<div class="sx-sec"><div class="sx-h">Notas</div><div class="sx-note">${esc(x.note)}</div></div>` : ''}
    <div class="sx-fix" hidden><textarea id="sum-fixtxt" rows="3" placeholder="Cuéntalo bien: «E4MOM 32 minutos, 8 rondas: 500 m SkiErg, 12 wall balls 12 kg, 40 m farmer 2×32 kg»"></textarea>
      <button class="btn block big" id="sum-ai" style="margin-top:8px">${G.spark} Corregir con IA</button></div>
    ${x.user_id === S.me.id && S.sessions.some((z) => z.user_id === S.me.id && z.day === x.day && z.id !== x.id) ? `<button class="sx-join" id="sum-join">${li('loop')}<span><b>Juntar con otros entrenos de este día</b><small>Para que cuenten como una sola sesión</small></span></button>` : ''}
    <div class="sx-actions"><button class="btn ghost" id="sum-man">Editar</button><button class="btn ghost" id="sum-edit">${G.spark} IA</button><button class="btn ghost" id="sum-share" aria-label="Compartir">${G.share}<span>Compartir</span></button><button class="btn ghost" id="sum-ok" hidden>Cerrar</button><button class="btn ghost sx-del" id="sum-del" aria-label="Borrar">${G.x}</button></div>`);
  bg.querySelector('#sum-edit').onclick = () => { const f = bg.querySelector('.sx-fix'); f.hidden = !f.hidden; if (!f.hidden) { bg.querySelector('#sum-fixtxt').value = x.type === 'fuerza' ? d.title || '' : ''; bg.querySelector('#sum-fixtxt').focus(); } };
  bg.querySelector('#sum-ok').onclick = () => bg.remove();
  bg.querySelector('#sum-share').onclick = () => shareFromSummary(bg, x);
  if (LP) { const h = bg.querySelector('.sx-hero'); const go = (e) => { if (e.target.closest('button, .sx-rpe')) return; openLaps(x); }; h.addEventListener('click', go); h.addEventListener('keydown', (e) => { if (e.key === 'Enter') openLaps(x); }); }
  bg.querySelector('#sum-laps')?.addEventListener('click', () => { bg.remove(); openAddLaps(x); });
  if (fresh) { bg.querySelector('.sx-hero')?.classList.add('pop'); setTimeout(() => confetti({ count: 110, power: .9 }), 250); haptic(20); }
  bg.querySelector('#sum-man').onclick = () => { bg.remove(); setTimeout(() => (x.type === 'hibrido' && Array.isArray(d.parts) ? openEditParts(x) : openEditSession(x)), 60); };
  bg.querySelector('#sum-join')?.addEventListener('click', () => { bg.remove(); setTimeout(() => openJoinDay(x), 60); });
  bg.querySelectorAll('[data-pl]').forEach((b) => b.addEventListener('click', () => { const pp = d.parts?.[Number(b.dataset.pl)]; if (pp) openLaps({ ...x, type: pp.type, data: pp.data }); }));
  bg.querySelectorAll('.rate [data-r]').forEach((b) => b.onclick = async () => {
    const r = Number(b.dataset.r); bg.querySelectorAll('.rate button').forEach((z) => z.classList.toggle('on', Number(z.dataset.r) <= r)); if (navigator.vibrate) navigator.vibrate(15);
    if (bg._busy) return; bg._busy = true;
    const { id, created_at, ...rest } = x; const ins = await sb.from('sessions').insert({ ...rest, rpe: r }).select().single();
    if (ins.error) { bg._busy = false; return toast('No se pudo guardar'); }
    await sb.from('sessions').delete().eq('id', x.id);
    S.sessions = S.sessions.map((z) => (z.id === x.id ? ins.data : z)); toast(`Esfuerzo ${r}/10 guardado`); bg.remove(); render(); openSummary(ins.data);
  });
  const $ai = bg.querySelector('#sum-ai');
  if ($ai) $ai.onclick = async () => {
    $ai.disabled = true; $ai.innerHTML = 'Corrigiendo…';
    try {
      const r = await fetch('/api/ai', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${S.session.access_token}` },
        body: JSON.stringify({ prompt: AI_PROMPT + `\n\nHoy es ${iso(new Date())} (${new Date().toLocaleDateString('es-ES', { weekday: 'long' })}).`, text: `Fecha: ${x.day}. ${(bg.querySelector('#sum-fixtxt')?.value || '').trim() || d.title || ''}${x.note ? '. ' + x.note : ''}` }) });
      const j = await r.json(); if (!r.ok) throw new Error(j.error);
      const raw = j.result; let arr = JSON.parse(raw.slice(raw.search(/[\[{]/), Math.max(raw.lastIndexOf(']'), raw.lastIndexOf('}')) + 1));
      if (!Array.isArray(arr)) arr = [arr];
      const ses = arr.map(aiToSession).find(Boolean); if (!ses) throw new Error('No lo he podido ordenar.');
      ses.day = x.day; ses.rpe = ses.rpe || x.rpe; ses.note = ses.note || x.note;
      const fixTxt = bg.querySelector('#sum-fixtxt')?.value || ''; if (d.min && !/\d+\s*(min|minutos|')/i.test(fixTxt) && ses.data && 'min' in ses.data && ses.type === x.type) ses.data.min = d.min;
      const ins = await sb.from('sessions').insert(ses).select().single(); if (ins.error) throw new Error('No se pudo guardar.');
      await sb.from('sessions').delete().eq('id', x.id);
      S.sessions = S.sessions.filter((z) => z.id !== x.id); S.sessions.unshift(ins.data); S.sessions.sort((a, b) => b.day.localeCompare(a.day) || b.id - a.id);
      bg.remove(); render(); openSummary(ins.data);
    } catch (e) { $ai.disabled = false; $ai.innerHTML = G.spark + ' Corregir con IA'; toast(e.message || 'No se pudo'); }
  };
  bg.querySelector('#sum-del').onclick = () => { bg.remove(); deleteSession(x.id); };
  if (x.user_id !== S.me.id) { bg.querySelector('.sheet')?.classList.add('sx-ro'); bg.querySelectorAll('#sum-man, #sum-edit, #sum-del, .sx-fix, .rate, .sx-addlaps').forEach((e) => e.remove()); const nm = (S.profiles.find((p) => p.id === x.user_id)?.name || '').split(' ')[0]; bg.querySelector('.sx-date')?.insertAdjacentHTML('afterbegin', `<b class="sx-who">${esc(nm)} · </b>`); }
  return bg;
}

// ---------- Pegar desde IA ----------
const AI_PROMPT = `Eres mi asistente de entrenamiento. Cuando te mande un audio, un texto o una captura (Strava, reloj, resultados de una carrera, foto de la pizarra del box…) con lo que he entrenado o una marca, saca tú los datos y respóndeme SOLO con un bloque JSON (sin explicaciones) con este formato: una lista de objetos.

Tipos posibles y campos:
- Rodaje o tirada larga: {"tipo":"rodaje" o "larga","fecha":"AAAA-MM-DD","km":10,"tiempo":"45:30","parciales":[{"km":1,"tiempo":"4:26","fc":143}]}  ("km" de cada parcial es la DISTANCIA de ese parcial, normalmente 1, NUNCA el número de kilómetro ni la distancia acumulada; "tiempo" es lo que tardó ese parcial. "parciales" SOLO si en la imagen o el texto aparecen los tiempos de cada km o vuelta: uno por fila, en orden, con su distancia en km (el último puede ser 0.01), el TIEMPO de ese tramo (no el ritmo) y "fc" si salen las pulsaciones. Copia TODAS las filas, no resumas ni hagas la media).
- Series: {"tipo":"series","fecha":"AAAA-MM-DD","series":8,"metros":400,"tiempos":["1:22","1:21"],"recuperacion":"90 s"}
- Fartlek: {"tipo":"fartlek","fecha":"AAAA-MM-DD","km":8,"tiempo":"40:00","cambios":8,"estructura":"1' fuerte / 1' suave","parciales":[...]}  (parciales igual que en rodaje, si salen)
- Entreno híbrido o circuito (estilo Hyrox: carrera + estaciones): {"tipo":"hibrido","fecha":"AAAA-MM-DD","nombre":"Simulacro","rondas":2,"bloques":["1 km run","30 sentadillas","500 m remo"],"tiempo":"38:20","km_carrera":3,"formato":"1 min de máximas reps por ejercicio, 15 s entre ejercicios y 1 min entre rondas","fc":154}  (cada ejercicio como bloque con su carga: «Wall balls 14 lb», «Goblet squat 17,5 kg»; "formato" solo si sale)
- EMOM: {"tipo":"emom","fecha":"AAAA-MM-DD","cada":1,"minutos":20,"rondas":20,"trabajo":"12 wall balls + 10 burpees"}  ("cada" = cada cuántos minutos empieza una ronda; "minutos" = duración total; "rondas" = minutos ÷ cada, salvo que diga que hizo menos)
- AMRAP: {"tipo":"amrap","fecha":"AAAA-MM-DD","minutos":15,"rondas":6,"reps":12,"trabajo":"..."}
- Bici, remo, ski, elíptica o caminata (cardio que NO es correr; sus km NUNCA cuentan como carrera): {"tipo":"cardio","deporte":"bici","fecha":"AAAA-MM-DD","km":4,"tiempo":"11:18","fc":128}  (deporte: bici, remo, ski, eliptica o caminata; un finisher de remo/ski también es cardio)
- Fuerza u otro: {"tipo":"fuerza","fecha":"AAAA-MM-DD","titulo":"Sentadilla 5x5 a 100 kg","minutos":60}
- Marca o récord: {"tipo":"marca","fecha":"AAAA-MM-DD","prueba":"5K","resultado":"18:13"}
- Tarea o cosa que tengo que hacer (NO es un entreno: grabar, reunión, entrevista, llamada, recado, «tengo que…», «apúntame…»): {"tipo":"tarea","fecha":"AAAA-MM-DD","texto":"Grabación de anuncios de 10:00 a 13:00"}  (una tarea por cosa; incluye la hora en el texto si la digo)

Opcional en todos: "sensacion" (1 a 10), "nota" y "fc" (frecuencia cardiaca media en ppm, si sale). Si una captura o un audio tiene varios bloques seguidos del mismo entreno (circuito + carrera + bici…), devuelve un objeto por bloque EN EL ORDEN en que se hicieron y no repitas datos de un bloque en otro. Si no digo la fecha, usa la de hoy. Respeta las fechas relativas: «mañana» = hoy + 1 día, «pasado mañana» = hoy + 2, «el lunes/martes…» = el próximo día con ese nombre, «ayer» = hoy − 1. Si hablo de algo que voy a hacer en el futuro y no es un entreno, es una tarea. Un entreno que todavía no he hecho («mañana voy a hacer…») también va como tarea con texto «Entreno: …». Tiempos siempre como "mm:ss" o "h:mm:ss". Si solo digo la media de las series, pon un único tiempo.

JERGA (el audio puede venir mal transcrito, interprétalo):
- «EMOM», «emon», «e-mom», «em-om», «cada minuto» → tipo emom con cada=1. «E2MOM», «E3MOM», «cada 2/3/4 minutos» → emom con cada=2/3/4. Ej.: «EMOM cada 4 minutos durante 32 minutos» → cada 4, minutos 32, rondas 8. «8 rondas cada 4 minutos» → cada 4, rondas 8, minutos 32.
- «AMRAP», «amrap», «an rap», «a.m.rap», «todas las rondas que puedas en X minutos» → amrap.
- «For time», «por tiempo», «RFT», «X rondas por tiempo», «chipper» → hibrido con su "tiempo" total y sus bloques.
- Si las rondas son distintas entre sí (cada ronda con otras estaciones), NO pongas «rondas» como repetición: escribe cada bloque con su ronda delante, en orden y con las estaciones repetidas tal cual: «Ronda 1 · 500 m de carrera», «Ronda 2 · 50 m sled pull (25 m por persona), 75 kg en discos (3 × 25 kg) + peso del trineo»… y pon «rondas» = número de rondas distintas. En pareja, el reparto va entre paréntesis («(25 m por persona)»).
- Bloques con distinto número de rondas (p. ej. 4-3-2-1): un bloque por ejercicio con su bloque y sus rondas delante, en orden: «Bloque 1 (4 rondas) · 23 m sled push unbroken, 188 kg», «Bloque 1 (4 rondas) · 500 m remo», «Bloque 2 (3 rondas) · …». «rondas» = 1. Título corto con lo que se hizo (p. ej. «4-3-2-1 sled + remo»), sin palabras de relleno como «entrenamiento híbrido».
- Pesos siempre en kg: si te dicen libras, pon los kilos habituales del box (14 lb = 6 kg, 20 lb = 9 kg, 10 lb = 4 kg, 35 lb = 16 kg, 53 lb = 24 kg, 70 lb = 32 kg).
- Trineo (sled push/pull): la carga es la de los discos más el trineo. Escríbela así: «75 kg en discos (3 × 25 kg) + peso del trineo». No multipliques la carga por el número de tramos y no calcules un total si no te dicen cuánto pesa el trineo vacío.
- «Tabata» → emom con nota "Tabata 20/10" (8 rondas de 20 s trabajo y 10 s descanso por ejercicio).
- «Superserie», «subserie», «biserie», «series de X de A + X de B», «emparejado con» → fuerza. En "titulo" pon cada bloque así: «3×(6 press banca inclinado 60 kg + 6 dominadas supinas) + 2×(8 press banca inclinado 70 kg + 8 dominadas pronas)». Si no dice minutos, calcula unos 4 min por serie.
- «Unwrap», «un rap», «anrap», «am rap» = AMRAP. «Cada ronda se sube / se añade X» = escalera: añade "inicio" con la primera ronda («200 m remo + 10 air squat + 10 wall balls 6 kg»), "sube" con lo que se añade cada ronda («+50 m · +5 · +5») y "final" con dónde acabó, corto («hasta 500 m remo»). Cuenta las rondas COMPLETAS que salen de lo que dice («he acabado los 500 m de remo y no empecé las sentadillas» con 200→500 de 50 en 50 = 6 rondas completas + 500 m de remo) y pon lo que sobra en "nota" («6 rondas + 500 m remo»).
- Si en un mismo audio hay una parte de fuerza y luego un AMRAP/EMOM/for time, devuelve DOS objetos (uno fuerza y otro amrap/emom/hibrido) con la misma fecha.
- Nombres: «banca/press banca inclinado», «dominadas supinas/pronas», «air squat = sentadilla sin peso», «wall ball(s)», «remo» (ergómetro), «ski/SkiErg», «BBJ = burpee broad jump», «farmer», «sandbag lunges», «sled push/pull».
- «Fartlek», «fartle», «farlek», «cambios de ritmo» → fartlek. «Rodaje», «trote», «Z2», «suave», «regenerativo», «tempo», «umbral», «progresivo» → rodaje (pon el matiz en la nota); a partir de 18 km o si dice «tirada larga», «long run», «largo» → larga.
- «Series», «repeticiones», «4 por 1000», «4x1000», «10 de 400», «rectas», «cuestas», «400s», «milas» → series (series = el primer número, metros = la distancia). «Recu», «recuperación», «trote de X», «parado X» → recuperacion.
- «Km», «kas», «kilómetros»; «a 4 y 10», «a 4:10», «a cuatro diez» → tiempos o ritmos mm:ss. Si da ritmo por km en un rodaje y la distancia, calcula el tiempo total.
- Hyrox: SkiErg, sled push, sled pull, burpee broad jump, remo/row, farmers carry, sandbag lunges/zancadas, wall balls; «compromised running», «simulacro», «estaciones» → hibrido con cada estación como bloque.

MUY IMPORTANTE: usa solo los datos que yo diga o que salgan en la imagen; no inventes ni redondees nada. Si cuento varias cosas (por ejemplo calentamiento + series + un récord), crea un objeto para cada una. "Fartlek" siempre es tipo fartlek. Si mezcla carrera con ejercicios o estaciones, es "hibrido" y cada ejercicio va como un bloque corto («1 km run», «30 sentadillas», «30 m zancadas 20 kg»), sin repetir los bloques de cada ronda. Si algo no encaja en ningún tipo, usa "fuerza" con un "titulo" que lo resuma con mis palabras. Escribe la "nota" con mis palabras.

Ejemplo: «hoy 10 minutos de calentamiento y luego 6 por 1000 a 3:45, 3:43, 3:44, 3:40, 3:41 y 3:38 con 2 minutos de descanso, muy cansado» →
[{"tipo":"series","series":6,"metros":1000,"tiempos":["3:45","3:43","3:44","3:40","3:41","3:38"],"recuperacion":"2 min","sensacion":8,"nota":"10 min de calentamiento, muy cansado"}]`;

function aiLaps(o) { const P = Array.isArray(o.parciales) ? o.parciales : Array.isArray(o.laps) ? o.laps : []; const L = P.map((l) => { const km = Number(String(l.km ?? 1).replace(',', '.')) || 1; const tx = String(l.tiempo ?? l.secs ?? '').trim(), mm = tx.match(/^(?:(\d+):)?(\d+):(\d{1,2}(?:[.,]\d+)?)$/); let secs = typeof l.tiempo === 'number' ? l.tiempo : mm ? (Number(mm[1] || 0) * 3600 + Number(mm[2]) * 60 + Number(mm[3].replace(',', '.'))) : Number(tx.replace(',', '.')) || 0; if (!(secs > 0) && l.ritmo) secs = parseVal(String(l.ritmo).replace(/[’'´]/g, ':').replace(/["”]/g, ''), 'time') * km; const hr = Math.round(Number(l.fc || l.hr)) || null; return secs > 0 ? (hr ? { km, secs: Math.round(secs), hr } : { km, secs: Math.round(secs) }) : null; }).filter(Boolean); return L.length >= 2 ? fixLaps(L, Number(String(o.km || '').replace(',', '.')) || 0) : null; }
function aiToSession(o) { const r = aiToSession0(o); if (r && Number(o.fc) > 30 && r.data && !r.data.hr) r.data.hr = Math.round(Number(o.fc)); if (r && r.type === 'hibrido' && o.formato) r.data.format = String(o.formato); return r; }
function aiToSession0(o) {
  const t = String(o.tipo || '').toLowerCase();
  const day = o.fecha || iso(new Date());
  const base = { user_id: S.me.id, day, rpe: o.sensacion ? Math.min(10, Math.max(1, Number(o.sensacion))) : null, note: o.nota || null };
  const hr = Number(o.fc) > 30 ? Math.round(Number(o.fc)) : null;
  if (t === 'cardio' || t === 'bici' || t === 'remo' || t === 'ski' || t === 'eliptica' || t === 'caminata') { const sp = CARDIO[String(o.deporte || t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')] ? String(o.deporte || t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '') : 'bici'; const ckm = Number(String(o.km || '').replace(',', '.')) || null, secs = parseVal(o.tiempo, 'time') || null;
    return { ...base, type: 'fuerza', data: { title: `${CARDIO[sp]}${ckm ? ' ' + nf1(ckm) + ' km' : ''}`, sport: sp, ckm, secs, min: secs ? Math.round(secs / 60) : null, ...(hr ? { hr } : {}) } }; }
  if (t === 'rodaje' || t === 'larga' || t === 'tirada larga') { const lp = aiLaps(o); return { ...base, type: t === 'rodaje' ? 'rodaje' : 'larga', data: { km: Number(String(o.km).replace(',', '.')), secs: parseVal(o.tiempo, 'time'), ...(lp ? { laps: lp } : {}) } }; }
  if (t === 'series') {
    const reps = Number(o.series), times = (Array.isArray(o.tiempos) ? o.tiempos : [o.tiempos]).map((x) => parseVal(x, 'time')).filter((x) => x > 0);
    return { ...base, type: 'series', data: { reps, dist: Number(o.metros), times: times.length === 1 && reps > 1 ? Array(reps).fill(times[0]) : times, rest: o.recuperacion || null } };
  }
  if (t === 'fartlek') { const lp = aiLaps(o); return { ...base, type: 'fartlek', data: { km: Number(String(o.km || '').replace(',', '.')) || null, secs: parseVal(o.tiempo, 'time') || null, changes: Number(o.cambios) || null, detail: o.estructura || null, ...(lp ? { laps: lp } : {}) } }; }
  if (t === 'hibrido' || t === 'híbrido' || t === 'circuito') { const blocks = (o.bloques || []).map(String); const rounds = Number(o.rondas) || 1;
    return { ...base, type: 'hibrido', data: { name: o.nombre || null, rounds, secs: parseVal(o.tiempo, 'time') || null, blocks, km: Number(o.km_carrera) || runKm(blocks) * effRounds(blocks, rounds) || null } }; }
  if (t === 'emom') { const every = Number(o.cada) || 1, min = Number(o.minutos) || every * (Number(o.rondas) || 0);
    return { ...base, type: 'emom', data: { every, min, rounds: Number(o.rondas) || Math.floor(min / every), work: o.trabajo || null } }; }
  if (t === 'amrap') return { ...base, type: 'amrap', data: { min: Number(o.minutos), rounds: Number(o.rondas) || 0, reps: Number(o.reps) || 0, work: o.trabajo || o.inicio || null, ...(o.sube ? { start: o.inicio || o.trabajo || null, inc: o.sube, end: o.final || null } : {}) } };
  if (t === 'fuerza' || t === 'otro') return { ...base, type: 'fuerza', data: { title: o.titulo || 'Sesión', min: Number(o.minutos) || null } };
  return null;
}

async function replaceSessions(row, oldIds) {
  const ins = await sb.from('sessions').insert(row).select().single(); if (ins.error) return null;
  const del = await sb.from('sessions').delete().in('id', oldIds).eq('user_id', S.me.id);
  S.sessions = S.sessions.filter((z) => del.error ? true : !oldIds.includes(z.id)); S.sessions.unshift(ins.data); S.sessions.sort((a, b) => b.day.localeCompare(a.day) || b.id - a.id); return ins.data;
}
function openJoinDay(x) {
  const L = S.sessions.filter((z) => z.user_id === S.me.id && z.day === x.day).sort((a, b) => a.id - b.id);
  const bg = sheet(`<div class="sx-type">${esc(niceDate(x.day))}</div><h3 style="margin:2px 0 4px">Juntar en una sola sesión</h3><p class="muted small">Marca los bloques que hiciste seguidos. Se guardan en este orden y los originales se sustituyen (no se duplican).</p>
    <div class="aib-l">${L.map((z) => `<label class="aib aib-x"><input type="checkbox" class="aib-in" value="${z.id}" ${z.id === x.id ? 'checked' : ''}><span class="rl-i">${(STYPES[z.type] || {}).icon || ''}</span><span class="aib-t"><b>${esc(partName({ type: z.type, data: z.data || {} }, false))}</b><small>${esc(sessionTitle(z))}</small></span></label>`).join('')}</div>
    <div id="j-err" class="err"></div><button class="btn block big" id="j-go" style="margin-top:12px">Juntar</button>`);
  const lab = () => { const k = [...bg.querySelectorAll('.aib-in')].filter((c) => c.checked).length; const b = bg.querySelector('#j-go'); b.disabled = k < 2; b.textContent = k < 2 ? 'Marca al menos 2' : `Juntar ${k} en 1 sesión`; };
  bg.querySelectorAll('.aib-in').forEach((c) => c.addEventListener('change', lab)); lab();
  bg.querySelector('#j-go').onclick = async () => { const b = bg.querySelector('#j-go'); if (b.dataset.busy) return; b.dataset.busy = '1'; b.disabled = true; b.textContent = 'Juntando…';
    const ids = [...bg.querySelectorAll('.aib-in')].filter((c) => c.checked).map((c) => Number(c.value)), sel = L.filter((z) => ids.includes(z.id));
    const row = joinSessions(sel); row.user_id = S.me.id; const r = await replaceSessions(row, ids);
    if (!r) { delete b.dataset.busy; b.disabled = false; lab(); return (bg.querySelector('#j-err').textContent = 'No se pudo juntar.'); }
    bg.remove(); render(); toast('Juntado en 1 sesión'); openSummary(r); };
}
function openEditParts(x) {
  const d = x.data || {}, P = d.parts.map((pp) => ({ type: pp.type, data: { ...(pp.data || {}) }, rpe: pp.rpe || null, note: pp.note || null }));
  const bg = sheet(`<h3>Editar sesión</h3><label>Título</label><input id="ep-t" value="${esc(d.title || d.name || '')}">
    <div class="aib-l">${P.map((pp, n) => `<details class="aib" data-n="${n}"><summary><span class="aib-no">${n + 1}</span><span class="rl-i">${(STYPES[pp.type] || {}).icon || ''}</span><span class="aib-t"><b>${esc(partName(pp, n === 0))}</b><small>${esc(sessionTitle(pp))}</small></span><i class="aib-c">Editar</i></summary><div class="aib-e">${blkEditor(pp)}</div></details>`).join('')}</div>
    <div class="row2"><div><label>Fecha</label><input id="ep-day" type="date" value="${x.day}"></div><div><label>Esfuerzo (1-10)</label><input id="ep-rpe" inputmode="numeric" value="${x.rpe ?? ''}"></div></div>
    <div id="ep-err" class="err"></div><button class="btn block big" id="ep-save" style="margin-top:12px">Guardar cambios</button>`);
  bg.querySelector('#ep-save').onclick = async () => { const b = bg.querySelector('#ep-save'); if (b.dataset.busy) return; b.dataset.busy = '1'; b.disabled = true;
    bg.querySelectorAll('details.aib').forEach((dd) => blkRead(P[Number(dd.dataset.n)], dd));
    const parts = P.map((pp) => ({ type: pp.type, data: pp.data, ...(pp.note ? { note: pp.note } : {}), ...(pp.rpe ? { rpe: pp.rpe } : {}) }));
    const row = joinSessions([{ user_id: S.me.id, day: bg.querySelector('#ep-day').value || x.day, type: 'hibrido', rpe: Number(bg.querySelector('#ep-rpe').value) || x.rpe, data: { parts } }]);
    const t = bg.querySelector('#ep-t').value.trim(); if (t) { row.data.title = t; row.data.name = t; } row.day = bg.querySelector('#ep-day').value || x.day; const rp = Number(bg.querySelector('#ep-rpe').value); row.rpe = rp >= 1 && rp <= 10 ? rp : null;
    const r = await replaceSessions(row, [x.id]); if (!r) { delete b.dataset.busy; b.disabled = false; return (bg.querySelector('#ep-err').textContent = 'No se pudo guardar.'); }
    bg.remove(); render(); toast('Sesión actualizada'); openSummary(r); };
}
function openEditSession(x) {
  const d = x.data || {}, run = ['rodaje', 'larga', 'fartlek'].includes(x.type);
  const bg = sheet(`<h3>Editar sesión</h3>
    ${run ? `<div class="row2"><div><label>Distancia (km)</label><input id="e-km" inputmode="decimal" value="${d.km ?? ''}"></div><div><label>Tiempo</label><input id="e-t" inputmode="numeric" value="${d.secs ? fmtVal(d.secs, 'time') : ''}"></div></div>` : ''}
    ${!run && x.type !== 'series' ? `<label>Minutos</label><input id="e-min" inputmode="numeric" value="${d.min ?? ''}">` : ''}
    <label>Fecha</label><input id="e-day" type="date" value="${x.day}">
    <label>Esfuerzo (1-10)</label><input id="e-rpe" inputmode="numeric" value="${x.rpe ?? ''}">
    <label>Nota</label><input id="e-note" value="${esc(x.note || '')}">
    <div id="e-err" class="err"></div><button class="btn block big" id="e-save" style="margin-top:12px">Guardar cambios</button>`);
  bg.querySelector('#e-save').onclick = async () => {
    const nd = { ...d };
    if (run) { const km = Number(String(bg.querySelector('#e-km').value).replace(',', '.')), sec = parseVal(bg.querySelector('#e-t').value, 'time'); if (km > 0) nd.km = km; if (sec > 0) nd.secs = sec; if (nd.secs) nd.min = Math.round(nd.secs / 60); }
    const mi = bg.querySelector('#e-min'); if (mi && Number(mi.value) > 0) nd.min = Number(mi.value);
    const rpe = Number(bg.querySelector('#e-rpe').value);
    const { id, created_at, ...rest } = x;
    const row = { ...rest, data: nd, day: bg.querySelector('#e-day').value || x.day, rpe: rpe >= 1 && rpe <= 10 ? rpe : null, note: bg.querySelector('#e-note').value.trim() || null };
    const b = bg.querySelector('#e-save'); b.disabled = true;
    const ins = await sb.from('sessions').insert(row).select().single();
    if (ins.error) { b.disabled = false; return (bg.querySelector('#e-err').textContent = 'No se pudo guardar.'); }
    await sb.from('sessions').delete().eq('id', x.id);
    S.sessions = S.sessions.filter((z) => z.id !== x.id); S.sessions.unshift(ins.data); S.sessions.sort((a, b2) => b2.day.localeCompare(a.day) || b2.id - a.id);
    bg.remove(); render(); toast('Sesión actualizada');
  };
}
function blkEditor(ses) {
  const d = ses.data || {}, t = ses.type, f = (k, lab, v, im = 'text', ph = '') => `<label class="ae-l"><span>${lab}</span><input data-k="${k}" inputmode="${im}" value="${esc(v ?? '')}" placeholder="${esc(ph)}"></label>`;
  const run = ['rodaje', 'larga', 'fartlek'].includes(t), cardio = t === 'fuerza' && d.sport;
  let h = f('label', 'Nombre del bloque', d.label || (t === 'hibrido' ? partName({ type: t, data: d }, false) : '') || '', 'text', partName({ type: t, data: d }, false));
  if (run) h += `<div class="row2">${f('km', 'Distancia (km)', d.km, 'decimal')}${f('secs', 'Tiempo', d.secs ? fmtVal(d.secs, 'time') : '', 'numeric', 'mm:ss')}</div>`;
  if (cardio) h += `<div class="row2">${f('ckm', 'Distancia (km)', d.ckm, 'decimal')}${f('secs', 'Tiempo', d.secs ? fmtVal(d.secs, 'time') : '', 'numeric', 'mm:ss')}</div>`;
  if (t === 'hibrido') h += `<div class="row2">${f('rounds', 'Rondas', d.rounds, 'numeric')}${f('secs', 'Tiempo', d.secs ? fmtVal(d.secs, 'time') : '', 'numeric', 'mm:ss')}</div><label class="ae-l"><span>Ejercicios y cargas (uno por línea)</span><textarea data-k="blocks" rows="${Math.max(3, (d.blocks || []).length)}">${esc((d.blocks || []).join('\n'))}</textarea></label>${f('format', 'Formato y descansos', d.format, 'text', '1 min máx. reps · 15 s entre ejercicios · 1 min entre rondas')}`;
  if (t === 'amrap' || t === 'emom') h += `<div class="row2">${f('min', 'Minutos', d.min, 'numeric')}${f('rounds', 'Rondas', d.rounds, 'numeric')}</div>`;
  if (t === 'fuerza' && !cardio) h += `<label class="ae-l"><span>Qué hiciste</span><textarea data-k="title" rows="2">${esc(d.title || '')}</textarea></label>${f('min', 'Minutos', d.min, 'numeric')}`;
  h += `<div class="row2">${f('hr', 'FC media (ppm)', d.hr, 'numeric')}${f('rpe', 'Esfuerzo (1-10)', ses.rpe, 'numeric')}</div>${f('note', 'Nota', ses.note)}`;
  return h;
}
function blkRead(ses, el) {
  const d = { ...(ses.data || {}) }, g = (k) => el.querySelector(`[data-k="${k}"]`)?.value.trim();
  const num = (v) => { const n = Number(String(v || '').replace(',', '.')); return n > 0 ? n : null; };
  if (g('label') !== undefined) { if (g('label')) d.label = g('label'); else delete d.label; if (ses.type === 'hibrido' && g('label')) d.name = g('label'); }
  if (g('km') !== undefined) d.km = num(g('km'));
  if (g('ckm') !== undefined) { d.ckm = num(g('ckm')); if (d.sport) d.title = `${CARDIO[d.sport]}${d.ckm ? ' ' + nf1(d.ckm) + ' km' : ''}`; }
  if (g('secs') !== undefined) { const v = parseVal(g('secs'), 'time'); d.secs = v > 0 ? v : null; if (d.secs && ses.type !== 'hibrido') d.min = Math.round(d.secs / 60); }
  if (g('rounds') !== undefined) d.rounds = num(g('rounds')) || (ses.type === 'hibrido' ? 1 : 0);
  if (g('min') !== undefined) d.min = num(g('min'));
  if (g('blocks') !== undefined) d.blocks = g('blocks').split('\n').map((q) => q.trim()).filter(Boolean);
  if (g('format') !== undefined) { if (g('format')) d.format = g('format'); else delete d.format; }
  if (g('title') !== undefined) d.title = g('title') || 'Sesión';
  if (g('hr') !== undefined) { const h = num(g('hr')); if (h) d.hr = Math.round(h); else delete d.hr; }
  const rpe = num(g('rpe')); ses.rpe = rpe && rpe <= 10 ? Math.round(rpe) : null; ses.note = g('note') || null; ses.data = d;
  if (ses.type === 'hibrido' && !d.parts) d.km = d.km || runKm(d.blocks || []) * effRounds(d.blocks, d.rounds || 1) || null;
}
const sameSes = (a, b) => a.day === b.day && a.type === b.type && (((a.data?.secs || 0) && Math.abs((a.data.secs || 0) - (b.data?.secs || 0)) <= 3) || ((a.data?.km || 0) && Number(a.data.km) === Number(b.data?.km)) || (a.type === 'fuerza' && String(a.data?.title || '') === String(b.data?.title || '')));
function openAIPaste() {
  const bg = sheet(`<h3>Registrar con IA</h3>
    <p class="muted small">Graba un audio contando lo que has hecho o sube una captura (Strava, reloj, resultados, pizarra del box…).</p>
    <div class="ai-btns"><button class="ai-big" id="ai-rec"><span>${G.mic}</span>Grabar audio</button>
      <label class="ai-big" for="ai-file"><span>${G.camera}</span>Subir foto</label><input type="file" id="ai-file" accept="image/*" hidden></div>
    <div id="ai-status" class="live"></div>
    <textarea id="ai-free" rows="2" style="margin-top:12px" placeholder="O escríbelo: «hoy rodaje de 8 km en 40 min» o «EMOM 20 cada 2 min: 15 wall balls y 250 m remo»"></textarea>
    <details class="muted small" style="margin-top:8px"><summary>O pegar respuesta de ChatGPT/Claude</summary>
      <button class="btn block ghost" id="ai-copy" style="margin-top:8px">${G.copy} Copiar instrucciones para la IA</button>
      <textarea id="ai-txt" rows="5" style="margin-top:8px" placeholder='[{"tipo":"series","series":8,"metros":400,"tiempos":["1:22"]}]'></textarea></details>
    <div id="ai-prev"></div><div id="ai-err" class="err"></div>
    <button class="btn block big" id="ai-go" style="margin-top:12px">Revisar</button>`);
  const $st = bg.querySelector('#ai-status');
  const askAI = async (payload, tries = 0) => {
    bg.querySelector('#ai-err').textContent = '';
    const t0 = Date.now(); let stage = tries ? `Reintento ${tries} · la IA está analizando` : 'La IA está analizando';
    const tick = setInterval(() => { $st.innerHTML = `${stage}… ${Math.round((Date.now() - t0) / 1000)} s`; }, 500);
    const done = () => clearInterval(tick);
    try {
      const ctrl = new AbortController(); const timer = setTimeout(() => ctrl.abort(), 75000);
      const r = await fetch('/api/ai', { method: 'POST', signal: ctrl.signal, headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${S.session.access_token}` },
        body: JSON.stringify({ prompt: AI_PROMPT + `\n\nHoy es ${iso(new Date())} (${new Date().toLocaleDateString('es-ES', { weekday: 'long' })}).`, ...payload }) });
      clearTimeout(timer);
      const j = await r.json().catch(() => ({ error: r.status === 413 ? 'El archivo es demasiado grande. Prueba con un audio más corto.' : 'Error del servidor (' + r.status + ')' }));
      if (!r.ok) { const e = new Error(j.error || 'Error'); e.retry = j.retry; throw e; }
      done(); $st.innerHTML = ' Listo, revisa y guarda'; bg.querySelector('#ai-txt').value = j.result; items = null; bg.querySelector('#ai-go').click();
    } catch (e) {
      done();
      if ((e.retry || e.name === 'AbortError') && tries < 3 && document.body.contains(bg)) {
        // Guardamos el audio y lo reintentamos solos con cuenta atrás
        let n = 20; const cd = setInterval(() => { $st.innerHTML = `${esc(e.message || 'La IA va lenta')} Reintento automático en ${n--} s… (tu audio está guardado)`; if (n < 0) { clearInterval(cd); askAI(payload, tries + 1); } }, 1000);
        return;
      }
      $st.innerHTML = ''; bg.querySelector('#ai-err').textContent = e.name === 'AbortError' ? 'Ha tardado demasiado. Inténtalo otra vez.' : (e.message || 'No se pudo analizar.') + (e.retry ? ' Prueba en unos minutos.' : '');
    }
  };
  const toB64 = (blob) => new Promise((ok) => { const fr = new FileReader(); fr.onload = () => ok(String(fr.result).split(',')[1]); fr.readAsDataURL(blob); });
  let rec = null, chunks = [];
  bg.querySelector('#ai-rec').onclick = async (e) => {
    const btn = e.currentTarget;
    if (rec && rec.state === 'recording') { rec.stop(); return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      rec = new MediaRecorder(stream); chunks = [];
      rec.ondataavailable = (ev) => ev.data.size && chunks.push(ev.data);
      rec.onstop = async () => { stream.getTracks().forEach((t) => t.stop()); btn.classList.remove('on'); btn.innerHTML = `<span>${G.mic}</span>Grabar audio`;
        const blob = new Blob(chunks, { type: rec.mimeType || 'audio/mp4' }); askAI({ media: await toB64(blob), mime: (rec.mimeType || 'audio/mp4').split(';')[0] }); };
      rec.start(); btn.classList.add('on'); btn.innerHTML = `<span>${G.stop}</span>Parar y enviar`;
    } catch { bg.querySelector('#ai-err').textContent = 'No tengo acceso al micrófono. Revisa los permisos.'; }
  };
  bg.querySelector('#ai-file').onchange = async (e) => {
    const f = e.target.files[0]; if (!f) return;
    const img = await createImageBitmap(f); const k = Math.min(1, 1600 / Math.max(img.width, img.height));
    const c = document.createElement('canvas'); c.width = img.width * k; c.height = img.height * k; c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    const blob = await new Promise((ok) => c.toBlob(ok, 'image/jpeg', 0.82)); askAI({ media: await toB64(blob), mime: 'image/jpeg' });
  };
  let items = null;
  bg.querySelector('#ai-copy').onclick = async () => {
    try { await navigator.clipboard.writeText(AI_PROMPT); toast('Instrucciones copiadas'); }
    catch { bg.querySelector('#ai-txt').value = AI_PROMPT; toast('Cópialas del cuadro de texto'); }
  };
  bg.querySelector('#ai-free').addEventListener('input', () => { items = null; bg.querySelector('#ai-txt').value = ''; bg.querySelector('#ai-go').textContent = 'Revisar'; bg.querySelector('#ai-prev').innerHTML = ''; });
  bg.querySelector('#ai-txt').addEventListener('input', () => { items = null; bg.querySelector('#ai-go').textContent = 'Revisar'; bg.querySelector('#ai-prev').innerHTML = ''; });
  bg.querySelector('#ai-go').onclick = async () => {
    const err = bg.querySelector('#ai-err'); err.textContent = '';
    if (!items) {
      const free = bg.querySelector('#ai-free').value.trim();
      if (free && !bg.querySelector('#ai-txt').value.trim()) { if (bg._busy) return; bg._busy = true; bg.querySelector('#ai-go').textContent = 'Analizando…'; await askAI({ text: free }); bg._busy = false; if (!items) bg.querySelector('#ai-go').textContent = 'Revisar'; return; }
      let raw = bg.querySelector('#ai-txt').value; const a = raw.search(/[\[{]/), b = Math.max(raw.lastIndexOf(']'), raw.lastIndexOf('}'));
      let arr; try { arr = JSON.parse(raw.slice(a, b + 1)); } catch { return (err.textContent = 'No entiendo el texto. Pega la respuesta de la IA tal cual.'); }
      if (!Array.isArray(arr)) arr = [arr];
      items = arr.map((o) => {
        if (String(o.tipo).toLowerCase() === 'tarea') { const txt = String(o.texto || o.titulo || o.nota || '').trim(); if (!txt) return null; const day = /^\d{4}-\d{2}-\d{2}$/.test(o.fecha || '') ? o.fecha : iso(new Date());
          return { kind: 'tarea', day, text: txt.slice(0, 120), icon: '✓', label: `Tarea · ${txt} · ${niceDate(day)}` }; }
        if (String(o.tipo).toLowerCase() === 'marca') {
          let test = S.tests.find((x) => x.name.toLowerCase() === String(o.prueba || '').toLowerCase());
          return { kind: 'marca', o, test, label: ` ${o.prueba}: ${o.resultado}${test ? '' : ' (prueba nueva)'}` };
        }
        const ses = aiToSession(o); if (!ses) return null;
        if (ses.day > iso(new Date())) { const txt = `Entreno: ${sessionTitle(ses)}`; return { kind: 'tarea', day: ses.day, text: txt.slice(0, 120), icon: '✓', label: `Tarea · ${txt} · ${niceDate(ses.day)}` }; }
        return { kind: 'ses', ses, icon: (STYPES[ses.type] || {}).icon || '', label: `${sessionTitle(ses)} · ${niceDate(ses.day)}${ses.data?.laps?.length ? ` · ${ses.data.laps.length} parciales por km` : ''}` };
      }).filter(Boolean);
      if (!items.length) return (err.textContent = 'No he encontrado entrenos, marcas ni tareas.');
      const SI = items.filter((i) => i.kind === 'ses'); const canJoin = SI.length >= 2 && SI.every((i) => i.ses.day === SI[0].ses.day);
      bg.querySelector('#ai-prev').innerHTML = `${canJoin ? `<label class="ai-join"><input type="checkbox" id="ai-join" checked><span><b>Juntar en una sola sesión</b><small>Los bloques marcados se guardan como 1 entreno, en este orden</small></span></label>` : ''}<div class="aib-l">${items.map((i, n) => i.kind === 'ses' ? `<details class="aib" data-n="${n}"><summary>${canJoin ? `<input type="checkbox" class="aib-in" data-n="${n}" checked aria-label="Incluir en la sesión">` : ''}<span class="aib-no">${SI.indexOf(i) + 1}</span><span class="rl-i">${i.icon || ''}</span><span class="aib-t"><b>${esc(partName({ type: i.ses.type, data: i.ses.data }, SI.indexOf(i) === 0))}</b><small>${esc(sessionTitle(i.ses))}</small></span><i class="aib-c">Revisar</i></summary><div class="aib-e">${blkEditor(i.ses)}</div></details>` : `<div class="aib aib-x">${i.icon ? `<span class="rl-i">${i.icon}</span>` : ''}<span class="aib-t"><b>${esc(i.label)}</b></span></div>`).join('')}</div><div id="ai-dup"></div>`;
      const dupCheck = () => { const P = SI.map((i) => i.ses), D = S.sessions.filter((z) => z.user_id === S.me.id && P.some((q) => sameSes(q, z)));
        bg.querySelector('#ai-dup').innerHTML = D.length ? `<label class="ai-join ai-dup"><input type="checkbox" id="ai-rep" checked><span><b>Ya tienes ${D.length === 1 ? 'este bloque guardado' : D.length + ' de estos bloques guardados'}</b><small>Sustituirlos para no duplicar: ${D.map((z) => esc(sessionTitle(z))).join(' · ')}</small></span></label>` : ''; bg._dups = D; };
      dupCheck();
      const lab = () => { const j = canJoin && bg.querySelector('#ai-join')?.checked, k = [...bg.querySelectorAll('.aib-in')].filter((c) => c.checked).length; bg.querySelectorAll('.aib-in').forEach((c) => (c.style.display = j ? '' : 'none')); bg.querySelector('#ai-go').textContent = j && k >= 2 ? `Guardar 1 sesión${items.length - k ? ` y ${items.length - k} más` : ''}` : `Guardar ${items.length}`; };
      bg.querySelectorAll('.aib-in').forEach((c) => { c.addEventListener('click', (e) => e.stopPropagation()); c.addEventListener('change', lab); });
      bg.querySelectorAll('details.aib').forEach((dd) => dd.addEventListener('input', () => { const it = items[Number(dd.dataset.n)]; blkRead(it.ses, dd); dd.querySelector('.aib-t small').textContent = sessionTitle(it.ses); dupCheck(); }));
      bg.querySelector('#ai-join')?.addEventListener('change', lab); lab(); return;
    }
    const goBtn = bg.querySelector('#ai-go'); if (goBtn.dataset.busy) return; goBtn.dataset.busy = '1'; goBtn.disabled = true; goBtn.textContent = 'Guardando…';
    let ok = 0, lastSes = null;
    bg.querySelectorAll('details.aib').forEach((dd) => blkRead(items[Number(dd.dataset.n)].ses, dd));
    const reps = bg.querySelector('#ai-rep')?.checked ? (bg._dups || []) : [];
    if (bg.querySelector('#ai-join')?.checked) { const inc = new Set([...bg.querySelectorAll('.aib-in')].filter((c) => c.checked).map((c) => Number(c.dataset.n))), SI = items.filter((i, n) => i.kind === 'ses' && inc.has(n));
      if (SI.length >= 2) items = [...items.filter((i, n) => !(i.kind === 'ses' && inc.has(n))), { kind: 'ses', ses: joinSessions(SI.map((i) => i.ses)) }]; }
    for (const i of items) {
      if (i.kind === 'tarea') { const { data, error } = await sb.from('todos').insert({ user_id: S.me.id, day: i.day, text: i.text }).select().single(); if (!error && data) { (S.todos = S.todos || []).push(data); ok++; } continue; }
      if (i.kind === 'ses') { const { data, error } = await sb.from('sessions').insert(i.ses).select().single(); if (!error) { S.sessions.unshift(data); lastSes = data; ok++; } }
      else {
        let test = i.test;
        const kind = /^\d+([.,]\d+)?$/.test(String(i.o.resultado).trim()) ? (/kg/i.test(i.o.prueba) || /rm/i.test(i.o.prueba) ? 'kg' : 'reps') : 'time';
        if (!test) { const r = await sb.from('tests').insert({ name: i.o.prueba, kind, lower_is_better: kind === 'time', created_by: S.me.id }).select().single(); if (r.error) continue; test = r.data; S.tests.push(test); }
        const value = parseVal(i.o.resultado, test.kind); if (!(value > 0)) continue;
        const { data, error } = await sb.from('records').insert({ user_id: S.me.id, test_id: test.id, value, day: i.o.fecha || iso(new Date()), note: i.o.nota || null }).select().single();
        if (!error) { S.records.push(data); ok++; }
      }
    }
    if (ok && reps.length) { const ids = reps.map((z) => z.id); const del = await sb.from('sessions').delete().in('id', ids).eq('user_id', S.me.id); if (!del.error) S.sessions = S.sessions.filter((z) => !ids.includes(z.id)); }
    S.sessions.sort((a, b) => b.day.localeCompare(a.day) || b.id - a.id); S.records.sort((a, b) => a.day.localeCompare(b.day));
    bg.remove(); toast(` ${ok} guardado${ok === 1 ? '' : 's'}${reps.length ? ` · ${reps.length} sustituido${reps.length === 1 ? '' : 's'}` : ''}`); render();
    if (lastSes && ok === 1) openSummary(lastSes, true);
  };
}

// ---------- Importar desde Strava (activities.csv del archivo de exportación) ----------
function parseCSV(text, sep = ',') {
  const rows = []; let row = [], f = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true; else if (c === sep) { row.push(f); f = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(f); rows.push(row); row = []; f = ''; }
    else f += c;
  }
  if (f || row.length) { row.push(f); rows.push(row); }
  return rows.filter((r) => r.length > 1);
}
function hmsToSecs(v) { const p = String(v || '').trim().split(':').map(Number); if (p.some(isNaN) || !p.length) return 0; return p.reduce((a, b) => a * 60 + b, 0); }
function genericToSessions(rows) {
  // Formato tipo «Fecha;Hora;Distancia (km);Tiempo total (hh:mm:ss);Ritmo medio;Pulsaciones»
  const h = rows.shift().map((x) => x.trim().toLowerCase());
  const iD = h.findIndex((x) => /^fecha|^date/.test(x)), iK = h.findIndex((x) => /distancia|distance/.test(x)), iT = h.findIndex((x) => /tiempo|time|duraci/.test(x));
  if (iD < 0 || iK < 0 || iT < 0) throw new Error('No reconozco las columnas del archivo (necesito fecha, distancia y tiempo).');
  const inMeters = /\(m\)|metros|meters/.test(h[iK]);
  return rows.map((r) => {
    const raw = (r[iD] || '').trim(); let day = '';
    if (/^\d{4}-\d{2}-\d{2}/.test(raw)) day = raw.slice(0, 10);
    else if (/^\d{1,2}\/\d{1,2}\/\d{4}/.test(raw)) { const [d, m, y] = raw.split('/'); day = `${y.slice(0, 4)}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`; }
    else { const dt = new Date(raw); if (!isNaN(dt)) day = iso(dt); }
    let km = Number(String(r[iK] || '').replace(',', '.')) || 0; if (inMeters) km /= 1000; km = Math.round(km * 100) / 100;
    const secs = /:/.test(r[iT] || '') ? hmsToSecs(r[iT]) : Math.round(Number(r[iT]) || 0);
    if (!day || km < 1 || !secs || secs / km > 540) return null; // fuera tramos sueltos, caminatas y pausas
    return { user_id: S.me.id, day, type: km >= 18 ? 'larga' : 'rodaje', data: { km, secs }, note: null };
  }).filter(Boolean);
}
function stravaToSessions(text) {
  const first = text.split(/\r?\n/)[0] || '';
  if ((first.match(/;/g) || []).length > (first.match(/,/g) || []).length) return genericToSessions(parseCSV(text, ';'));
  const rows = parseCSV(text);
  if (!rows[0].some((x) => /activity date|fecha de la actividad/i.test(x))) return genericToSessions(rows); const h = rows.shift().map((x) => x.trim().toLowerCase());
  const col = (names) => h.findIndex((x) => names.includes(x));
  const iDate = col(['activity date', 'fecha de la actividad']), iName = col(['activity name', 'nombre de la actividad']), iType = col(['activity type', 'tipo de actividad']);
  const iTime = col(['moving time', 'tiempo en movimiento']), iEl = col(['elapsed time', 'tiempo transcurrido']), iDist = col(['distance', 'distancia']);
  if (iDate < 0 || iType < 0) throw new Error('Este archivo no parece el activities.csv de Strava.');
  const runTypes = /run|carrera|correr|trail/i;
  return rows.map((r) => {
    const d = new Date(r[iDate]); if (isNaN(d)) return null;
    const day = iso(d), type = r[iType] || '', name = r[iName] || type;
    const secs = Math.round(Number(r[iTime]) || Number(r[iEl]) || 0);
    let km = Number(String(r[iDist] || '').replace(',', '.')) || 0; if (km > 300) km = km / 1000;
    km = Math.round(km * 100) / 100;
    if (runTypes.test(type) && km > 0) {
      if (km < 1 || (secs && secs / km > 540)) return null;
      const t = /fartlek/i.test(name) ? 'fartlek' : km >= 18 ? 'larga' : 'rodaje';
      return { user_id: S.me.id, day, type: t, data: { km, secs }, note: name || null };
    }
    return { user_id: S.me.id, day, type: 'fuerza', data: { title: `${type}${name && name !== type ? ' · ' + name : ''}${km ? ` · ${km} km` : ''}`, min: secs ? Math.round(secs / 60) : null }, note: null };
  }).filter(Boolean);
}
function openSettings() {
  const open = document.querySelector('.sheet-bg.st-sheet');
  if (open) { open.remove(); document.body.classList.remove('st-open'); return; }
  const me = S.me || {}; let gender = me.gender || '', avatar = me.avatar || null;
  const yr = new Date().getFullYear(), mine = S.sessions.filter((x) => x.user_id === me.id && x.day.startsWith(String(yr)));
  const kmTot = mine.reduce((a, x) => a + sesKm(x), 0), hTot = mine.reduce((a, x) => a + sesMin(x), 0) / 60;
  const bg = sheet(`<div class="st-top"><label class="st-av" for="st-photo">${avatarOf(me.id)}<span class="st-cam">${G.camera}</span></label><input type="file" id="st-photo" accept="image/*" hidden>
      <div class="st-nm">${esc(me.nick || me.name || '')}</div><div class="muted small">${esc(me.email || S.session?.user?.email || '')}</div></div>
    <div class="st-kpi"><div><span>Km totales ${yr}</span><b>${Math.round(kmTot).toLocaleString('es-ES')}</b></div><div><span>Total actividades ${yr}</span><b>${mine.length.toLocaleString('es-ES')}</b></div></div>
    <div class="st-box">
      <label class="st-row"><span>Nombre</span><input id="st-name" value="${esc(me.name || '')}" placeholder="Tu nombre"></label>
      <label class="st-row"><span>Apodo en el ranking</span><input id="st-nick" value="${esc(me.nick || '')}" placeholder="Opcional"></label>
      <label class="st-row"><span>Fecha de nacimiento</span><input id="st-birth" type="date" value="${esc(me.birth || '')}"></label>
      <div class="st-row"><span>Género</span><div class="st-seg" id="st-gender"><button data-g="Hombre" class="${gender === 'Hombre' ? 'on' : ''}">Hombre</button><button data-g="Mujer" class="${gender === 'Mujer' ? 'on' : ''}">Mujer</button></div></div>
      <label class="st-row"><span>Box o gimnasio</span><input id="st-box" value="${esc(me.box || '')}" placeholder="Opcional"></label>
      <div class="st-row"><span>Modo Run al abrir</span><button class="st-tg ${S.run ? 'on' : ''}" id="st-run"><i></i></button></div>
    </div>
    <div id="st-err" class="err"></div>
    <button class="btn block big" id="st-save">Guardar cambios</button>
    ${XMAS ? `<div class="st-box" style="margin-top:16px"><button class="st-row" id="st-snow"><span style="color:#fff;display:inline-flex;align-items:center;gap:8px">${ms('snow')} Nieve navideña</span><span class="muted">${snowOn() ? 'Activada' : 'Desactivada'}</span></button></div>` : ''}<div class="st-box" style="margin-top:16px"><button class="st-row" id="st-steps"><span style="color:#fff">Pasos del iPhone</span><span class="muted">${stepsLast() ? 'Conectado ›' : 'Conectar ›'}</span></button></div>
    ${me.is_admin ? `<div class="st-box" style="margin-top:16px"><button class="st-row" data-act-admin="1" id="st-admin"><span style="color:#fff">Cargar planes</span><span class="muted">›</span></button></div>` : ''}`);
  bg.classList.add('st-sheet'); document.body.classList.add('st-open');
  new MutationObserver((m, o) => { if (!bg.isConnected) { document.body.classList.remove('st-open'); o.disconnect(); } }).observe(document.body, { childList: true });
  const adm = bg.querySelector('#st-admin'); if (adm) adm.onclick = () => { bg.remove(); S.tab = 'admin'; render(); window.scrollTo(0, 0); };
  bg.querySelector('#st-gender').onclick = (e) => { const b = e.target.closest('[data-g]'); if (!b) return; gender = b.dataset.g; bg.querySelectorAll('#st-gender button').forEach((x) => x.classList.toggle('on', x === b)); };
  bg.querySelector('#st-run').onclick = (e) => { const on = !e.currentTarget.classList.contains('on'); e.currentTarget.classList.toggle('on', on); S.run = on; try { localStorage.setItem('ema-run', on ? '1' : '0'); } catch {} };
  bg.querySelector('#st-photo').onchange = async (e) => {
    const f = e.target.files[0]; if (!f) return;
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = URL.createObjectURL(f); });
    const c = document.createElement('canvas'); c.width = c.height = 192; const k = Math.min(img.width, img.height);
    c.getContext('2d').drawImage(img, (img.width - k) / 2, (img.height - k) / 2, k, k, 0, 0, 192, 192);
    avatar = c.toDataURL('image/jpeg', 0.78); bg.querySelector('.st-av').innerHTML = `<img class="avimg" src="${avatar}" alt=""><span class="st-cam">${G.camera}</span>`;
  };
  bg.querySelector('#st-save').onclick = async () => {
    const err = bg.querySelector('#st-err'), btn = bg.querySelector('#st-save'); err.textContent = '';
    const upd = { name: bg.querySelector('#st-name').value.trim() || me.name, nick: bg.querySelector('#st-nick').value.trim() || null, birth: bg.querySelector('#st-birth').value || null, gender: gender || null, box: bg.querySelector('#st-box').value.trim() || null, avatar };
    btn.disabled = true; btn.textContent = 'Guardando…';
    const { error } = await sb.from('profiles').update(upd).eq('id', me.id);
    btn.disabled = false; btn.textContent = 'Guardar cambios';
    if (error) return (err.textContent = /column/i.test(error.message) ? 'Falta activar esta parte en el servidor. Avisa a Quique.' : 'No se pudo guardar. Prueba otra vez.');
    Object.assign(me, upd); const p = S.profiles.find((x) => x.id === me.id); if (p) Object.assign(p, upd);
    if (avatar) AV[me.id] = { h: '', src: avatar }; else delete AV[me.id]; try { localStorage.setItem('ema-av', JSON.stringify(AV)); } catch {}
    bg.remove(); toast('Perfil guardado'); render();
  };
}
function openRecordsImport() {
  const bg = sheet(`<h3>Importar marcas</h3>
    <p class="muted small">Sube un archivo <b>.csv</b> con una marca por línea: <b>prueba;tiempo;fecha;nota</b>. Ej.: <i>Hyrox Dobles;1:01:56;2025-03-22;Hyrox Málaga</i>. No se duplica lo que ya tengas.</p>
    <label class="ai-big" for="ri-file" style="margin-top:16px"><span>${G.upload}</span>Elegir archivo CSV</label><input type="file" id="ri-file" accept=".csv,.txt,text/csv,text/plain" hidden>
    <div id="ri-list"></div>`);
  bg.querySelector('#ri-file').onchange = async (e) => {
    const f = e.target.files[0]; if (!f) return; const $l = bg.querySelector('#ri-list');
    const lines = (await f.text()).replace(/^\uFEFF/, '').split(/\r?\n/).map((x) => x.trim()).filter(Boolean);
    const rows = lines.map((ln) => ln.split(/;|\t/).map((x) => x.trim())).filter((c) => c.length >= 3 && !/^prueba$/i.test(c[0])).map(([name, val, day, note]) => {
      const t = S.tests.find((z) => z.name.toLowerCase() === name.toLowerCase());
      const kind = t ? t.kind : /\d+:\d+/.test(val) ? 'time' : 'reps';
      const v = parseVal(val, kind), d = /^\d{4}-\d{2}-\d{2}$/.test(day) ? day : (day.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/) || []).slice(1).reverse().map((x) => x.padStart(2, '0')).join('-');
      const dup = t && S.records.some((r) => r.user_id === S.me.id && r.test_id === t.id && Number(r.value) === v && r.day === d);
      return { name, t, kind, v, d, note: note || null, ok: v > 0 && /^\d{4}-\d{2}-\d{2}$/.test(d) && !dup, dup };
    });
    const ok = rows.filter((r) => r.ok);
    $l.innerHTML = `<div class="sx-sec" style="margin-top:16px">${rows.map((r) => `<div class="rc-r"><span class="rc-pos">${r.ok ? G.check : G.x}</span><div class="grow"><div class="rc-v" style="font-size:16px">${esc(r.name)} · ${r.v > 0 ? fmtVal(r.v, r.kind) : esc('?')}</div><div class="rc-n">${esc(r.note || '')} · ${esc(r.d || 'sin fecha')}${r.dup ? ' · ya la tienes' : !r.ok ? ' · revisa tiempo o fecha' : ''}</div></div></div>`).join('')}</div>
      ${ok.length ? `<button class="btn block big" id="ri-go" style="margin-top:12px">Importar ${ok.length} marca${ok.length > 1 ? 's' : ''}</button>` : '<p class="muted small">No hay marcas nuevas para importar.</p>'}`;
    const go = bg.querySelector('#ri-go'); if (!go) return;
    go.onclick = async () => {
      go.disabled = true; go.textContent = 'Importando…';
      for (const r of ok) {
        let t = r.t || S.tests.find((z) => z.name.toLowerCase() === r.name.toLowerCase());
        if (!t) { const c = await sb.from('tests').insert({ name: r.name, kind: r.kind, lower_is_better: r.kind === 'time', created_by: S.me.id }).select().single(); if (c.error) continue; t = c.data; S.tests.push(t); }
        const { data, error } = await sb.from('records').insert({ user_id: S.me.id, test_id: t.id, value: r.v, day: r.d, note: r.note }).select().single();
        if (!error) S.records.push(data);
      }
      bg.remove(); toast(`${ok.length} marcas importadas`); S.tab = 'rank'; S.perf = 'ind'; S.statTab = 'mt'; render();
    };
  };
}
function openStravaImport() {
  const bg = sheet(`<h3>Importar actividades</h3>
    <p class="muted small">Sube el <b>activities.csv</b> de Strava o cualquier CSV de tu reloj o app con <b>fecha, distancia y tiempo</b>. No se duplica lo que ya tengas.</p>
    <label class="ai-big" for="st-file" style="margin-top:16px"><span>${G.upload}</span>Elegir archivo CSV</label><input type="file" id="st-file" accept=".csv,text/csv" hidden>
    <div id="st-msg" class="live"></div>`);
  bg.querySelector('#st-file').onchange = async (e) => {
    const f = e.target.files[0]; if (!f) return; const $m = bg.querySelector('#st-msg');
    try {
      const all = stravaToSessions(await f.text());
      const have = S.sessions.map((z) => [z.day, Number(z.data?.km || 0), z.data?.title || '']);
      const rows = all.filter((x) => !have.some(([d, k, t]) => d === x.day && (x.data.km ? Math.abs(k - x.data.km) < 0.3 : t === x.data.title)));
      // Si ese día ya tiene la carrera guardada como récord (p. ej. un maratón mal registrado por el reloj), no se duplica
      const raceDays = S.records.filter((r) => r.user_id === S.me.id).map((r) => [r.day, testKm(testById(r.test_id))]).filter(([, k]) => k);
      const rows2 = rows.filter((x) => !(x.data.km && raceDays.some(([d, k]) => d === x.day && x.data.km >= k * 0.8)));
      rows.length = 0; rows.push(...rows2);
      if (!rows.length) { $m.innerHTML = 'No hay actividades nuevas que importar.'; return; }
      let ok = 0;
      for (let i = 0; i < rows.length; i += 200) {
        $m.innerHTML = `Importando ${Math.min(i + 200, rows.length)} de ${rows.length}…`;
        const { data, error } = await sb.from('sessions').insert(rows.slice(i, i + 200)).select();
        if (error) throw new Error('Error al guardar: ' + error.message);
        S.sessions.push(...data); ok += data.length;
      }
      S.sessions.sort((a, b) => b.day.localeCompare(a.day) || b.id - a.id);
      bg.remove(); toast(` ${ok} actividades importadas`); render();
    } catch (err) { $m.innerHTML = `<span class="err">${esc(err.message)}</span>`; }
  };
}

// ---------- Benchmarks míticos ----------
const WODS = [
  // Hyrox · oficiales y simulaciones
  { cat: 'Hyrox', name: 'HYROX PFT', short: 'PFT', kind: 'time', format: 'Todo seguido · por tiempo', mide: 'Rendimiento híbrido global (test oficial)',
    items: ['1.000 m carrera (cinta al 2 %)', '50 burpee broad jumps', '100 zancadas sin peso', '1.000 m remo', '30 flexiones hand release', '100 wall balls 6/4 kg'],
    refs: [['15–25 min', 'Open / Pro'], ['25–35 min', 'Open'], ['30–40 min', 'Doubles'], ['35–45 min', 'Relay']] },
  { cat: 'Hyrox', name: 'Half HYROX', short: 'Half HYROX', kind: 'time', format: '8 × (500 m carrera + media estación)', mide: 'Rendimiento global y transiciones',
    items: ['500 m + 500 m SkiErg', '500 m + 25 m sled push', '500 m + 25 m sled pull', '500 m + 40 m burpee broad jumps', '500 m + 500 m remo', '500 m + 100 m farmer carry', '500 m + 50 m zancadas con saco', '500 m + 50 wall balls'] },
  { cat: 'Hyrox', name: 'Full HYROX', short: 'Full HYROX', kind: 'time', format: '8 × (1 km carrera + estación) · formato oficial', mide: 'Simulación completa de competición',
    items: ['1 km + 1.000 m SkiErg', '1 km + 50 m sled push', '1 km + 50 m sled pull', '1 km + 80 m burpee broad jumps', '1 km + 1.000 m remo', '1 km + 200 m farmer carry', '1 km + 100 m zancadas con saco', '1 km + 100 wall balls'],
    tip: 'Apunta cada km, cada estación y las transiciones por separado.' },
  { cat: 'Hyrox', name: 'VCF 15 Minutes Of', short: 'VCF 15 min', kind: 'reps', unit: 'wall balls', format: '15 min · cuenta los wall balls totales', mide: 'Trabajo sostenido bajo fatiga',
    items: ['1.000 m remo', '50 wall balls 9/6 kg', '1.000 m remo', 'Máximos wall balls hasta el minuto 15'] },
  { cat: 'Hyrox', name: 'VCF 30/60/90', short: 'VCF 30/60/90', kind: 'time', format: 'Por tiempo · sin material', mide: 'Resistencia muscular y tolerancia a la fatiga',
    items: ['30 flexiones hand release', '60 burpees', '90 sentadillas con salto'] },
  { cat: 'Hyrox', name: 'Compromised Running Test', short: 'Compromised', kind: 'time', format: '5 rondas por tiempo · sin descanso', mide: 'Carrera bajo fatiga',
    items: ['1.000 m carrera', '20 wall balls', '10 burpee broad jumps', '20 zancadas con saco'], tip: 'Compara el 1.er km con el 5.º: ahí está la mejora.' },
  { cat: 'Hyrox', name: 'HYROX Engine Test', short: 'Engine Test', kind: 'time', format: '3 rondas por tiempo · 9.000 m', mide: 'Motor aeróbico y eficiencia en ergómetros',
    items: ['1.000 m SkiErg', '1.000 m carrera', '1.000 m remo'] },
  // Running
  { cat: 'Running', name: 'Test de Cooper', short: 'Cooper', kind: 'distance', format: 'Máxima distancia en 12 min', mide: 'Capacidad aeróbica · VO₂máx estimado',
    items: ['Calentamiento 15 min', '12 min a tope: apunta los metros'], calc: 'cooper' },
  { cat: 'Running', name: 'Medio Cooper', short: 'Medio Cooper', kind: 'distance', format: 'Máxima distancia en 6 min', mide: 'VAM (velocidad aeróbica máxima)',
    items: ['Calentamiento 15 min', '6 min a tope: apunta los metros'], calc: 'vam' },
  { cat: 'Running', name: 'Course Navette', short: 'Navette', kind: 'reps', unit: 'periodo', format: 'Ida y vuelta de 20 m con pitidos', mide: 'Potencia aeróbica y cambios de dirección',
    items: ['Ida y vuelta de 20 m al ritmo de los pitidos', 'Cada minuto sube la velocidad', 'Apunta el periodo al que llegas'] },
  { cat: 'Running', name: 'Milla', short: 'Milla', kind: 'time', format: '1.609 m a tope', mide: 'Velocidad y resistencia', items: ['Calentamiento 15 min', '1.609 m a máxima velocidad'] },
  { cat: 'Running', name: '5K', short: '5K', kind: 'time', format: '5.000 m a tope', mide: 'Rendimiento aeróbico', items: ['Calentamiento 15 min', '5 km a tope'] },
  { cat: 'Running', name: '10K', short: '10K', kind: 'time', format: '10.000 m a tope', mide: 'Resistencia y ritmo sostenible', items: ['Calentamiento 15 min', '10 km a tope'] },
  { cat: 'Running', name: 'Test de Joe Friel', short: 'Joe Friel 30\u2032', kind: 'distance', format: '30 min al máximo sostenible', mide: 'FC de umbral estimada',
    items: ['Calentamiento 15–20 min', '30 min al máximo ritmo sostenible', 'Marca vuelta en el minuto 10'], tip: 'Tu FC media de los últimos 20 min ≈ tu FC de umbral.' },
  // CrossFit
  { cat: 'CrossFit', name: 'Fran', kind: 'time', format: '21-15-9 por tiempo', mide: 'Potencia metabólica', items: ['Thrusters 43/29 kg', 'Dominadas'],
    refs: [['6 min', 'Buen nivel'], ['4 min', 'Muy bueno'], ['< 2:30', 'Excepcional']] },
  { cat: 'CrossFit', name: 'Murph', kind: 'time', format: 'Por tiempo · con chaleco 9/6 kg', mide: 'Resistencia muscular y mental',
    items: ['1.609 m carrera', '100 dominadas', '200 flexiones', '300 sentadillas', '1.609 m carrera'], tip: 'Lo del medio se puede partir en 20 rondas de 5-10-15.',
    refs: [['55 min', 'Buen nivel'], ['45 min', 'Muy bueno'], ['< 35 min', 'Excepcional']] },
  { cat: 'CrossFit', name: 'Cindy', kind: 'reps', unit: 'rondas', format: 'AMRAP 20 min · rondas', mide: 'Resistencia muscular relativa', items: ['5 dominadas', '10 flexiones', '15 sentadillas'],
    refs: [['18 rondas', 'Buen nivel'], ['23 rondas', 'Muy bueno'], ['28+', 'Excepcional']] },
  { cat: 'CrossFit', name: 'Helen', kind: 'time', format: '3 rondas por tiempo', mide: 'Capacidad híbrida y carrera bajo fatiga', items: ['400 m carrera', '21 KB swings 24/16 kg', '12 dominadas'],
    refs: [['11 min', 'Buen nivel'], ['9 min', 'Muy bueno'], ['< 7:30', 'Excepcional']] },
  { cat: 'CrossFit', name: 'Grace', kind: 'time', format: 'Por tiempo', mide: 'Potencia, fuerza y técnica', items: ['30 clean & jerk 61/43 kg'],
    refs: [['5 min', 'Buen nivel'], ['3 min', 'Muy bueno'], ['< 2 min', 'Excepcional']] },
  { cat: 'CrossFit', name: 'Karen', kind: 'time', format: 'Por tiempo', mide: 'Resistencia de piernas · clave en Hyrox', items: ['150 wall balls 9/6 kg'],
    refs: [['9 min', 'Buen nivel'], ['7 min', 'Muy bueno'], ['< 5 min', 'Excepcional']] },
  { cat: 'CrossFit', name: 'Annie', kind: 'time', format: '50-40-30-20-10 por tiempo', mide: 'Coordinación y resistencia abdominal', items: ['Dobles de comba', 'Abdominales sit-ups'],
    refs: [['9 min', 'Buen nivel'], ['7 min', 'Muy bueno'], ['< 5 min', 'Excepcional']] },
  { cat: 'CrossFit', name: 'Angie', kind: 'time', format: 'Por tiempo · en orden', mide: 'Resistencia gimnástica', items: ['100 dominadas', '100 flexiones', '100 abdominales sit-ups', '100 sentadillas'] },
  { cat: 'CrossFit', name: 'Barbara', kind: 'time', format: '5 rondas por tiempo · 3 min de descanso entre rondas', mide: 'Resistencia gimnástica con pausas', items: ['20 dominadas', '30 flexiones', '40 abdominales sit-ups', '50 sentadillas'] },
  { cat: 'CrossFit', name: 'Chelsea', kind: 'reps', unit: 'rondas', format: 'EMOM 30 min · rondas completadas', mide: 'Resistencia bajo reloj', items: ['5 dominadas', '10 flexiones', '15 sentadillas'], tip: 'Si fallas un minuto, el test acaba ahí: apunta las rondas hechas.' },
  { cat: 'CrossFit', name: 'Diane', kind: 'time', format: '21-15-9 por tiempo', mide: 'Fuerza de cadena posterior y empuje', items: ['Peso muerto 102/70 kg', 'Flexiones en pino (HSPU)'] },
  { cat: 'CrossFit', name: 'Elizabeth', kind: 'time', format: '21-15-9 por tiempo', mide: 'Potencia y empuje', items: ['Cargadas 61/43 kg', 'Fondos en anillas'] },
  { cat: 'CrossFit', name: 'Isabel', kind: 'time', format: 'Por tiempo', mide: 'Potencia olímpica', items: ['30 arrancadas 61/43 kg'] },
  { cat: 'CrossFit', name: 'Jackie', kind: 'time', format: 'Por tiempo', mide: 'Motor y transición remo-pesas', items: ['1.000 m remo', '50 thrusters 20/15 kg', '30 dominadas'] },
  { cat: 'CrossFit', name: 'Kelly', kind: 'time', format: '5 rondas por tiempo', mide: 'Capacidad aeróbica con piernas', items: ['400 m carrera', '30 box jumps 60/50 cm', '30 wall balls 9/6 kg'] },
  { cat: 'CrossFit', name: 'Linda', kind: 'time', format: '10-9-8-7-6-5-4-3-2-1 por tiempo', mide: 'Fuerza relativa con volumen', items: ['Peso muerto 1,5 × tu peso', 'Press banca 1 × tu peso', 'Cargada 0,75 × tu peso'], tip: 'También se conoce como «3 Bars of Death».' },
  { cat: 'CrossFit', name: 'Mary', kind: 'reps', unit: 'rondas', format: 'AMRAP 20 min · rondas', mide: 'Gimnásticos avanzados', items: ['5 flexiones en pino (HSPU)', '10 pistols alternas', '15 dominadas'] },
  { cat: 'CrossFit', name: 'Nancy', kind: 'time', format: '5 rondas por tiempo', mide: 'Carrera y estabilidad overhead', items: ['400 m carrera', '15 sentadillas overhead 43/29 kg'] },
  { cat: 'CrossFit', name: 'Nicole', kind: 'reps', unit: 'dominadas', format: 'AMRAP 20 min · dominadas totales', mide: 'Carrera y resistencia de agarre', items: ['400 m carrera', 'Máximas dominadas seguidas'] },
  { cat: 'CrossFit', name: 'Amanda', kind: 'time', format: '9-7-5 por tiempo', mide: 'Técnica y potencia avanzada', items: ['Muscle-ups en anillas', 'Arrancadas 61/43 kg'] },
  { cat: 'CrossFit', name: 'Eva', kind: 'time', format: '5 rondas por tiempo', mide: 'Resistencia larga', items: ['800 m carrera', '30 KB swings 32/24 kg', '30 dominadas'] },
  { cat: 'CrossFit', name: 'Lynne', kind: 'reps', unit: 'reps', format: '5 rondas · máximas repeticiones (reps totales)', mide: 'Fuerza relativa de tren superior', items: ['Máx. press banca con tu peso', 'Máx. dominadas'] },
  { cat: 'CrossFit', name: 'Fight Gone Bad', short: 'FGB', kind: 'reps', unit: 'reps', format: '3 rondas · 1 min por estación · 1 min de descanso', mide: 'Potencia y recuperación', items: ['Wall balls 9/6 kg', 'Sumo deadlift high pull 34/25 kg', 'Box jumps 50 cm', 'Push press 34/25 kg', 'Remo (calorías)'] },
  { cat: 'CrossFit', name: 'Filthy Fifty', short: 'Filthy 50', kind: 'time', format: 'Por tiempo · 50 de cada', mide: 'Resistencia muscular general', items: ['50 box jumps 60 cm', '50 dominadas con salto', '50 KB swings 16 kg', '50 zancadas', '50 knees to elbows', '50 push press 20 kg', '50 extensiones de espalda', '50 wall balls 9 kg', '50 burpees', '50 dobles de comba'] },
  { cat: 'CrossFit', name: 'The Chief', short: 'Chief', kind: 'reps', unit: 'rondas', format: '5 × AMRAP 3 min · 1 min de descanso · rondas totales', mide: 'Potencia repetida', items: ['3 power cleans 61/43 kg', '6 flexiones', '9 sentadillas'] },
  { cat: 'CrossFit', name: 'Death by Pull-ups', short: 'Death by PU', kind: 'reps', unit: 'minutos', format: 'Cada minuto, 1 dominada más que el anterior', mide: 'Resistencia de tracción', items: ['Minuto 1: 1 dominada', 'Minuto 2: 2 dominadas', 'Sigue hasta que no completes el minuto'] },
  { cat: 'CrossFit', name: 'Tabata Something Else', short: 'Tabata SE', kind: 'reps', unit: 'reps', format: 'Tabata 20 s / 10 s · 8 rondas por ejercicio', mide: 'Capacidad anaeróbica', items: ['Dominadas', 'Flexiones', 'Abdominales sit-ups', 'Sentadillas'] },
  { cat: 'Héroes', name: 'DT', kind: 'time', format: '5 rondas por tiempo', mide: 'Resistencia con barra', items: ['12 peso muerto 70/47 kg', '9 hang power cleans', '6 push jerks'] },
  { cat: 'Héroes', name: 'Randy', kind: 'time', format: 'Por tiempo', mide: 'Potencia sostenida', items: ['75 power snatch 34/25 kg'] },
  { cat: 'Héroes', name: 'Nate', kind: 'reps', unit: 'rondas', format: 'AMRAP 20 min · rondas', mide: 'Gimnásticos y kettlebell', items: ['2 muscle-ups', '4 flexiones en pino (HSPU)', '8 KB swings 32/24 kg'] },
  { cat: 'Héroes', name: 'Michael', kind: 'time', format: '3 rondas por tiempo', mide: 'Carrera y core', items: ['800 m carrera', '50 extensiones de espalda', '50 abdominales sit-ups'] },
  { cat: 'Héroes', name: 'JT', kind: 'time', format: '21-15-9 por tiempo', mide: 'Empuje gimnástico', items: ['Flexiones en pino (HSPU)', 'Fondos en anillas', 'Flexiones'] },
  { cat: 'Héroes', name: 'Kalsu', kind: 'time', format: 'Por tiempo · cada minuto empieza con 5 burpees', mide: 'Tolerancia extrema', items: ['100 thrusters 61/43 kg', '5 burpees al inicio de cada minuto'] },
  { cat: 'Héroes', name: 'Badger', kind: 'time', format: '3 rondas por tiempo', mide: 'Resistencia mixta', items: ['30 squat cleans 43/29 kg', '30 dominadas', '800 m carrera'] },
  { cat: 'Héroes', name: 'The Seven', short: 'Seven', kind: 'time', format: '7 rondas por tiempo', mide: 'Volumen completo', items: ['7 flexiones en pino (HSPU)', '7 thrusters 61/43 kg', '7 knees to elbows', '7 peso muerto 111/75 kg', '7 burpees', '7 KB swings 32/24 kg', '7 dominadas'] },
  { cat: 'Héroes', name: 'Chad', kind: 'time', format: 'Por tiempo · con chaleco 20/10 kg', mide: 'Resistencia mental y de piernas', items: ['1.000 step-ups a cajón 50 cm'] },
  // Complementarios
  { cat: 'Hyrox', name: 'SkiErg 1000 m', short: 'SkiErg 1K', kind: 'time', format: '1.000 m a tope', mide: 'Potencia en SkiErg', items: ['1.000 m SkiErg a tope'] },
  { cat: 'Hyrox', name: 'Remo 2000 m', short: 'Remo 2K', kind: 'time', format: '2.000 m a tope', mide: 'Motor y técnica en remo', items: ['2.000 m remo a tope'] },
  { cat: 'Running', name: '1 km', short: '1 km a tope', kind: 'time', format: '1.000 m a tope', mide: 'Velocidad', items: ['Calentamiento 15 min', '1.000 m a tope'] },
];
const wodFmt = (w, v) => (w.unit ? (w.unit === 'periodo' ? `Periodo ${v}` : `${v} ${w.unit}`) : fmtVal(v, w.kind));
const WCOL = { CrossFit: '#d9963f', 'Héroes': '#8a5a24', Hyrox: '#f2c46d', Running: '#3a3f52' };

const voiceOn = () => { try { return localStorage.getItem('ema-voice') !== '0'; } catch { return true; } };
let esVoice = null;
function say(text) {
  if (!voiceOn() || !window.speechSynthesis) return;
  try { if (!esVoice) esVoice = speechSynthesis.getVoices().find((v) => /^es(-|_)ES/i.test(v.lang)) || speechSynthesis.getVoices().find((v) => /^es/i.test(v.lang)) || null;
    const u = new SpeechSynthesisUtterance(text); u.lang = 'es-ES'; if (esVoice) u.voice = esVoice; u.rate = 1.05; u.pitch = 1; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch {}
}
function openTimer({ title = 'Cronómetro', mode = 'up', minutes = 0, every = 1, rounds = 0, items = [], onDone } = {}) {
  const total = mode === 'down' ? minutes * 60 : mode === 'emom' ? every * 60 * rounds : 0;
  const ov = document.createElement('div'); ov.className = 'tm';
  ov.innerHTML = `<div class="tm-top"><button class="tm-x" aria-label="Cerrar">${G.x}</button><div class="tm-t">${esc(title)}</div><button class="tm-x tm-vo ${voiceOn() ? 'on' : ''}" id="tm-vo" aria-label="Voz">${li(voiceOn() ? 'spk' : 'mute')}</button></div>
    <div class="tm-mode">${mode === 'up' ? 'Por tiempo' : mode === 'down' ? `Cuenta atrás · ${minutes}'` : `EMOM cada ${every}' · ${rounds} rondas`}</div>
    <div class="tm-ring"><svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="90" class="tm-trk"/><circle cx="100" cy="100" r="90" class="tm-arc" id="tm-arc"/></svg>
      <div class="tm-c"><div class="tm-big" id="tm-big">${mode === 'up' ? '0:00' : fmtVal(mode === 'emom' ? every * 60 : total, 'time')}</div><div class="tm-sub" id="tm-sub">${mode === 'emom' ? `Ronda 1 / ${rounds}` : mode === 'down' ? 'Rondas: 0' : 'Listo'}</div></div></div>
    ${items.length ? `<div class="tm-items" id="tm-items"><div class="tm-ih">Toca cada ejercicio al terminarlo</div>${items.slice(0, 8).map((it, ii) => { const b = parseBlock(it); return `<div class="ssx-r tm-it ${ii === 0 ? 'cur' : ''}" data-i="${ii}"><b>${b.qty != null ? b.qty : ''}${b.unit ? '<small> ' + b.unit + '</small>' : ''}</b><span>${esc(b.name)}</span>${b.weight ? `<em>${esc(b.weight)}</em>` : ''}</div>`; }).join('')}</div>` : ''}
    ${mode !== 'emom' ? `<button class="tm-round" id="tm-round">+1 ronda</button>` : ''}
    <div class="tm-btns"><button class="tm-b ghost" id="tm-reset">Reiniciar</button><button class="tm-b go" id="tm-go">Empezar</button><button class="tm-b ghost" id="tm-end">Terminar</button></div>`;
  document.body.appendChild(ov);
  let t0 = 0, acc = 0, run = false, raf = 0, rnd = 0, lastBeep = -1, lock = null, started = false;
  const resetItems = () => { const all = [...ov.querySelectorAll('.tm-it')]; all.forEach((z, i) => { z.classList.remove('done'); z.classList.toggle('cur', i === 0); }); };
  const cue = (tot, left) => { const marks = [[Math.round(tot / 2), 'Mitad del tiempo'], [60, 'Último minuto'], [30, 'Treinta segundos'], [10, 'Diez segundos']]; for (const [sec, txt] of marks) { if (tot > sec + 5 && Math.ceil(left) === sec && ov._cue !== sec) { ov._cue = sec; say(txt); } } };
  let ctx = null; const beep = (f = 880, d = 0.12) => { try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = f; o.connect(g); g.connect(ctx.destination); g.gain.setValueAtTime(0.25, ctx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + d); o.start(); o.stop(ctx.currentTime + d); } catch {} if (navigator.vibrate) navigator.vibrate(60); };
  const C = 2 * Math.PI * 90, arc = ov.querySelector('#tm-arc'); arc.style.strokeDasharray = C; arc.style.strokeDashoffset = mode === 'up' ? C : 0;
  const el = () => acc + (run ? (performance.now() - t0) / 1000 : 0);
  const draw = () => {
    const e = el(); let shown, frac, sub;
    if (mode === 'up') { shown = e; frac = (e % 60) / 60; sub = rnd ? `Rondas: ${rnd}` : run ? 'En marcha' : started ? 'Pausa' : 'Listo'; const mm = Math.floor(e / 60); if (run && mm > 0 && mm % 5 === 0 && ov._m !== mm) { ov._m = mm; say(`${mm} minutos`); } }
    else if (mode === 'down') { shown = Math.max(0, total - e); frac = shown / total; sub = `Rondas: ${rnd}`; if (shown <= 3.5 && shown > 0 && Math.ceil(shown) !== lastBeep) { lastBeep = Math.ceil(shown); beep(660); } if (shown <= 0 && run) { beep(1200, 0.5); say('¡Tiempo!'); stop(); finish(); return; } cue(total, shown); }
    else { const per = every * 60, k = Math.floor(e / per); shown = per - (e % per); frac = shown / per; sub = `Ronda ${Math.min(k + 1, rounds)} / ${rounds}`;
      if (k !== lastBeep && e > 0.2) { lastBeep = k; if (k >= rounds) { beep(1200, 0.5); say('¡Terminado! Buen trabajo'); stop(); finish(); return; } beep(1000, 0.25); if (k > 0) { say(k + 1 === rounds ? 'Última ronda' : `Ronda ${k + 1}`); resetItems(); haptic(30); } }
      else if (shown <= 3.5 && Math.ceil(shown) !== ov._c) { ov._c = Math.ceil(shown); beep(660); } }
    ov.querySelector('#tm-big').textContent = fmtVal(Math.floor(mode === 'up' ? shown : Math.ceil(shown)), 'time');
    ov.querySelector('#tm-sub').textContent = sub; arc.style.strokeDashoffset = C * (1 - frac);
    if (run) raf = requestAnimationFrame(draw);
  };
  const start = async () => { run = true; t0 = performance.now(); started = true; ov.classList.add('on'); ov.querySelector('#tm-go').textContent = 'Pausa'; try { lock = await navigator.wakeLock?.request('screen'); } catch {} draw(); };
  const stop = () => { if (run) acc += (performance.now() - t0) / 1000; run = false; cancelAnimationFrame(raf); ov.classList.remove('on'); ov.querySelector('#tm-go').textContent = started ? 'Seguir' : 'Empezar'; try { lock?.release(); } catch {} };
  const close = () => { stop(); ov.remove(); };
  const finish = () => { const e = Math.round(el()); close(); onDone && onDone({ secs: mode === 'up' ? e : Math.min(e, total), rounds: rnd }); };
  ov.querySelector('#tm-go').onclick = () => { if (run) return stop();
    if (!started) { let n = 3; const big = ov.querySelector('#tm-big'); big.textContent = n; beep(660); say('Tres'); const iv = setInterval(() => { n--; if (n > 0) { big.textContent = n; beep(660); say(n === 2 ? 'Dos' : 'Uno'); } else { clearInterval(iv); beep(1100, 0.3); say('¡Ya!'); start(); } }, 1000); ov.querySelector('#tm-go').textContent = '…'; }
    else start(); };
  ov.querySelector('#tm-reset').onclick = () => { stop(); acc = 0; rnd = 0; started = false; lastBeep = -1; ov.querySelector('#tm-go').textContent = 'Empezar'; draw(); };
  ov.querySelector('#tm-end').onclick = () => (started ? finish() : close());
  ov.querySelector('.tm-x').onclick = close;
  const rb = ov.querySelector('#tm-round'); if (rb) rb.onclick = () => { rnd++; if (navigator.vibrate) navigator.vibrate(20); say(`Ronda ${rnd}`); resetItems(); draw(); };
  ov.querySelectorAll('.tm-it').forEach((it) => it.onclick = () => { it.classList.toggle('done'); haptic(10);
    const all = [...ov.querySelectorAll('.tm-it')], nx = all.find((z) => !z.classList.contains('done')); all.forEach((z) => z.classList.toggle('cur', z === nx));
    if (!nx && mode !== 'emom') { rnd++; haptic(35); say(`Ronda ${rnd}`); ov.querySelector('#tm-items')?.classList.add('flash'); setTimeout(() => { resetItems(); ov.querySelector('#tm-items')?.classList.remove('flash'); }, 500); draw(); } });
  ov.querySelector('#tm-vo').onclick = (e) => { e.stopPropagation(); const on = !voiceOn(); try { localStorage.setItem('ema-voice', on ? '1' : '0'); } catch {} e.currentTarget.innerHTML = li(on ? 'spk' : 'mute'); e.currentTarget.classList.toggle('on', on); if (on) say('Voz activada'); };
  draw();
}
function timerFor(text, fallbackMin) {
  const f = String(text || ''); const m = f.match(/(\d+)\s*(?:min|')/i); const am = /amrap/i.test(f), em = f.match(/E(\d*)MOM/i);
  if (em) return { mode: 'emom', every: Number(em[1] || 1), rounds: Math.round((m ? Number(m[1]) : fallbackMin || 10) / Number(em[1] || 1)) };
  if (am || /m[aá]xima distancia en|en \d+ ?min|30 min al/i.test(f)) return { mode: 'down', minutes: m ? Number(m[1]) : fallbackMin || 10 };
  return { mode: 'up' };
}
function openRoulette() {
  let cat = 'Todo', angle = 0, spinning = false;
  let pool = null;
  const list = () => { if (!pool) { const all = cat === 'Todo' ? WODS : WODS.filter((w) => w.cat === cat); pool = all.length > 16 ? [...all].sort(() => Math.random() - 0.5).slice(0, 16) : all; } return pool; };
  const bg = sheet(`<h3>Ruleta de benchmarks</h3>
    <div class="chips" id="rl-cats">${['Todo', 'CrossFit', 'Héroes', 'Hyrox', 'Running'].map((c) => `<button class="chip ${c === cat ? 'on' : ''}" data-c="${c}">${c}</button>`).join('')}</div>
    <div class="wheel-wrap"><div class="wheel-pin"></div><div class="wheel" id="rl-wheel"></div><button class="wheel-btn" id="rl-spin">GIRAR</button></div>
    <div id="rl-res"></div>`);
  const $w = bg.querySelector('#rl-wheel');
  const paint = () => {
    const L = list(), n = L.length, seg = 360 / n;
    $w.style.background = `conic-gradient(${L.map((w, i) => `${WCOL[w.cat]}${i % 2 ? '' : 'cc'} ${i * seg}deg ${(i + 1) * seg}deg`).join(',')})`;
    const fs = n <= 6 ? 13 : n <= 12 ? 12 : 10;
    $w.innerHTML = L.map((w, i) => { const a = i * seg + seg / 2, flip = a > 180;
      const t = w.short || w.name, f = Math.max(9, Math.min(fs, Math.floor(84 / (0.62 * t.length))));
      return `<span class="wl ${w.cat === 'Running' ? 'lt' : ''}" style="transform:rotate(${a - 90}deg);font-size:${f}px"><b class="${flip ? 'fl' : ''}">${esc(t)}</b></span>`; }).join('');
  };
  paint();
  bg.querySelector('#rl-cats').onclick = (e) => { const c = e.target.closest('[data-c]'); if (!c || spinning) return; cat = c.dataset.c; pool = null;
    bg.querySelectorAll('#rl-cats .chip').forEach((x) => x.classList.toggle('on', x.dataset.c === cat)); angle = 0; $w.style.transition = 'none'; $w.style.transform = 'rotate(0)'; paint(); bg.querySelector('#rl-res').innerHTML = ''; };
  bg.querySelector('#rl-spin').onclick = () => {
    if (spinning) return; spinning = true; bg.querySelector('#rl-res').innerHTML = '';
    const L = list(), n = L.length, seg = 360 / n, pick = Math.floor(Math.random() * n);
    const target = 360 - (pick * seg + seg / 2);
    angle = angle - (angle % 360) + 360 * 6 + target;
    $w.style.transition = 'transform 4.2s cubic-bezier(.12,.75,.15,1)'; $w.style.transform = `rotate(${angle}deg)`;
    if (navigator.vibrate) navigator.vibrate(20);
    setTimeout(() => { spinning = false; if (navigator.vibrate) navigator.vibrate([30, 40, 30]); showWod(L[pick]); }, 4300);
  };
  const showWod = (w) => {
    const best = (() => { const t = S.tests.find((z) => z.name === w.name); if (!t) return null; return bests(S.me.id).get(`${S.me.id}|${t.id}`); })();
    bg.querySelector('#rl-res').innerHTML = `<div class="sx-hero wod-card" style="--c:${WCOL[w.cat]}">
      <div class="sx-type">${esc(w.cat)}</div><div class="sx-title" style="margin:8px 0 4px">${esc(w.name)}</div>
      <div class="sx-chip" style="margin-top:0">${esc(w.format)}</div>
      ${w.mide ? `<div class="wod-mide">${G.bolt} ${esc(w.mide)}</div>` : ''}
      <div class="sx-sec" style="margin-top:12px">${w.items.map((it, i) => `<div class="sx-b"><span class="sx-n">${i + 1}</span><span class="tile3d sx-bi">${blockIcon(it)}</span><div class="grow"><div class="sx-bn">${esc(it)}</div></div></div>`).join('')}</div>
      ${w.tip ? `<div class="wod-tip">${esc(w.tip)}</div>` : ''}
      ${w.refs ? `<div class="wod-refs">${w.refs.map(([v, l]) => `<div><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join('')}</div>` : ''}
      ${best ? `<div class="sx-vol">Tu mejor marca: <b>${wodFmt(w, best.value)}</b></div>` : ''}
    </div>
    <button class="btn block tm-start" id="rl-timer">${G.timer} Empezar con cronómetro</button>
    <label>Tu resultado ${w.kind === 'time' ? '(tiempo, ej. 4:35)' : w.kind === 'distance' ? '(metros)' : '(' + (w.unit || 'número') + ')'}</label><input id="rl-val" inputmode="decimal" placeholder="${w.kind === 'time' ? 'mm:ss' : w.kind === 'distance' ? 'metros' : 'número'}">
    <div id="rl-calc" class="wod-calc"></div>
    <div id="rl-err" class="err"></div>
    <button class="btn block big" id="rl-save" style="margin-top:12px">Registrar resultado</button>`;
    bg.querySelector('#rl-res').scrollIntoView({ behavior: 'smooth' });
    bg.querySelector('#rl-timer').onclick = () => openTimer({ title: w.name, ...timerFor(w.format), items: w.items || w.ejercicios || (w.desc ? String(w.desc).split(/\s*(?:,|\+|\n)\s*/) : []), onDone: ({ secs, rounds }) => { const i = bg.querySelector('#rl-val');
      if (w.kind === 'time') i.value = fmtVal(secs, 'time'); else if (rounds && w.unit === 'rondas') i.value = rounds; i.focus(); i.dispatchEvent(new Event('input')); toast(w.kind === 'time' ? '¡Tiempo apuntado!' : 'Apunta tu resultado'); } });
    if (w.calc) bg.querySelector('#rl-val').oninput = (e) => { const m = Number(String(e.target.value).replace(',', '.')); const o = bg.querySelector('#rl-calc');
      if (!(m > 0)) return (o.innerHTML = '');
      if (w.calc === 'cooper') o.innerHTML = `VO₂máx estimado <b>${((m - 504.9) / 44.73).toLocaleString('es-ES', { maximumFractionDigits: 1 })}</b> ml/kg/min`;
      if (w.calc === 'vam') { const v = m / 100; o.innerHTML = `VAM <b>${v.toLocaleString('es-ES', { maximumFractionDigits: 1 })} km/h</b> · ${fmtVal(3600 / v, 'time')}/km`; } };
    bg.querySelector('#rl-save').onclick = async () => {
      const v = parseVal(bg.querySelector('#rl-val').value, w.kind); const err = bg.querySelector('#rl-err');
      if (!(v > 0)) return (err.textContent = 'Pon tu resultado.');
      let t = S.tests.find((z) => z.name === w.name);
      if (!t) { const r = await sb.from('tests').insert({ name: w.name, kind: w.kind, lower_is_better: w.kind === 'time', created_by: S.me.id }).select().single(); if (r.error) return (err.textContent = 'No se pudo crear la prueba.'); t = r.data; S.tests.push(t); }
      const prev = bests(S.me.id).get(`${S.me.id}|${t.id}`);
      const { data, error } = await sb.from('records').insert({ user_id: S.me.id, test_id: t.id, value: v, day: iso(new Date()), note: w.format }).select().single();
      if (error) return (err.textContent = 'No se pudo guardar.');
      S.records.push(data); bg.remove(); if (!prev || better(t, v, Number(prev.value))) celebratePB({ test: t, value: v, prev: prev ? Number(prev.value) : null }); else toast('Resultado guardado'); S.tab = 'rank'; S.perf = 'ind'; S.statTab = 'mt'; render();
    };
  };
}

// ---------- Generador de entrenos con IA ----------
const GEN_PROMPT = `Si el objetivo es «WOD CrossFit», diseña un WOD de estilo CrossFit (gimnásticos, halterofilia y metcon) en formato For time, AMRAP o EMOM, con pesos RX hombre/mujer; puede inspirarse en un benchmark clásico (Fran, Cindy, DT…) adaptado al tiempo. Eres un entrenador élite de Hyrox, CrossFit y running. Diseña UN entreno serio y exigente para un atleta híbrido con el nivel que te indico. Reglas:
- La suma de calentamiento + bloques + vuelta a la calma = EXACTAMENTE el tiempo indicado. El bloque principal ocupa al menos el 65 % del tiempo (en 20 min: calentamiento 4', principal 14', calma 2').
- Volúmenes reales de competición para ese nivel (p. ej. por ronda: 500–1000 m SkiErg/remo, 15–25 wall balls, 400–1000 m carrera, 20–40 m sled, 10–20 burpee broad jumps), nada de cantidades simbólicas.
- Pesos Hyrox: wall ball 6 kg hombre / 4 kg mujer; sled push 152/102 kg (Pro 202/152); farmer 2×24 / 2×16 kg; saco zancadas 20/10 kg. Si es CrossFit usa sus estándares.
- Todo en español (zancadas, sentadillas al aire, carrera suave…). Cada ejercicio con su cantidad delante: «500 m SkiErg», «20 wall balls 6 kg», «1 km carrera».
- Ajusta al material disponible. No repitas el estímulo de los entrenos recientes del día anterior. Sin explicar técnica.
Responde SOLO con JSON:
{"titulo":"nombre corto y potente","objetivo":"una frase de qué mejora","calentamiento":["..."],"bloques":[{"nombre":"Bloque principal","formato":"EMOM|E2MOM|E3MOM|E4MOM|AMRAP|For time|Intervalos|Series","minutos":14,"cada":3,"rondas":4,"ejercicios":["500 m SkiErg","20 wall balls 6 kg","400 m carrera"]}],"vuelta_calma":["..."]}`;
function openGenerator() {
  let mins = 20, goal = 'Hyrox general', gear = 'Box completo';
  const opt = (id, arr, cur) => `<div class="chips" id="${id}">${arr.map((v) => `<button class="chip ${v === cur ? 'on' : ''}" data-v="${v}">${v}</button>`).join('')}</div>`;
  const bg = sheet(`<h3>Crear entreno</h3>
    <label>Tiempo</label>${opt('g-min', ['15', '20', '25', '30', '45'], String(mins))}
    <label>Objetivo</label>${opt('g-goal', ['Hyrox general', 'WOD CrossFit', 'Carrera', 'Estaciones', 'Fuerza', 'Test', 'Sorpréndeme'], goal)}
    <label>Material</label>${opt('g-gear', ['Box completo', 'Gimnasio básico', 'Sin material'], gear)}
    <button class="btn block big" id="g-go" style="margin-top:16px">${G.spark} Crear mi entreno</button>
    <div id="g-st" class="live"></div><div id="g-res"></div>`);
  const pick = (id, set) => bg.querySelector('#' + id).onclick = (e) => { const c = e.target.closest('[data-v]'); if (!c) return; set(c.dataset.v); bg.querySelectorAll(`#${id} .chip`).forEach((x) => x.classList.toggle('on', x === c)); };
  pick('g-min', (v) => (mins = Number(v))); pick('g-goal', (v) => (goal = v)); pick('g-gear', (v) => (gear = v));
  bg.querySelector('#g-go').onclick = async () => {
    if (goal === 'Test') { bg.remove(); setTimeout(() => openRoulette(), 60); return; }
    const $st = bg.querySelector('#g-st'), $b = bg.querySelector('#g-go'); $b.disabled = true; $st.innerHTML = 'Diseñando tu entreno…'; bg.querySelector('#g-res').innerHTML = '';
    const level = [...bests(S.me.id).values()].map((r) => { const t = testById(r.test_id); return t ? `${t.name} ${fmtVal(r.value, t.kind)}` : ''; }).filter(Boolean).slice(0, 8).join(', ');
    const recent = S.sessions.slice(0, 4).map((x) => `${x.day}: ${STYPES[x.type]?.label || x.type} ${sessionTitle(x)}`).join('; ');
    try {
      const r = await fetch('/api/ai', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${S.session.access_token}` },
        body: JSON.stringify({ prompt: GEN_PROMPT, text: `Tiempo: ${mins} minutos. Objetivo: ${goal}. Material: ${gear}. Nivel del atleta (mejores marcas): ${level || 'intermedio'}. Entrenos recientes: ${recent || 'ninguno'}.` }) });
      const j = await r.json(); if (!r.ok) throw new Error(j.error);
      const raw = j.result; const w = JSON.parse(raw.slice(raw.indexOf('{'), raw.lastIndexOf('}') + 1));
      $st.innerHTML = ''; showGen(w);
    } catch (e) { $st.innerHTML = `<span class="err">${esc(e.message || 'No se pudo crear. Prueba otra vez.')}</span>`; }
    $b.disabled = false; $b.innerHTML = `${G.retry} Crear otro`;
  };
  const showGen = (w) => {
    const main = (w.bloques || [])[0] || {};
    bg.querySelector('#g-res').innerHTML = `<div class="sx-hero" style="--c:#f5c76b;margin-top:16px">
      <div class="sx-type">${mins} min · ${esc(goal)}</div><div class="sx-title" style="margin:8px 0 4px">${esc(w.titulo || 'Tu entreno')}</div>
      ${w.objetivo ? `<div class="sx-motiv" style="margin-top:4px">${esc(w.objetivo)}</div>` : ''}</div>
      ${w.calentamiento?.length ? `<div class="sx-sec"><div class="sx-h">Calentamiento</div><div class="sx-note">${w.calentamiento.map(esc).join(' · ')}</div></div>` : ''}
      ${(w.bloques || []).map((b) => `<div class="sx-sec"><div class="sx-h">${esc(b.nombre || 'Bloque')} <span>${esc([b.formato, b.cada ? 'cada ' + b.cada + "'" : '', b.minutos ? b.minutos + "'" : '', b.rondas ? b.rondas + ' rondas' : ''].filter(Boolean).join(' · '))}</span></div>
        ${(b.ejercicios || []).map((it, i) => `<div class="sx-b"><span class="sx-n">${i + 1}</span><span class="tile3d sx-bi">${blockIcon(it)}</span><div class="grow"><div class="sx-bn">${esc(it)}</div></div></div>`).join('')}</div>`).join('')}
      ${w.vuelta_calma?.length ? `<div class="sx-sec"><div class="sx-h">Vuelta a la calma</div><div class="sx-note">${w.vuelta_calma.map(esc).join(' · ')}</div></div>` : ''}
      <button class="btn block tm-start" id="g-timer" style="margin-top:12px">${G.timer} Empezar entreno</button>
      <div class="sx-actions"><button class="btn big grow" id="g-done">${G.check} Hecho, registrar</button><button class="btn ghost" id="g-later">Para otro día</button></div>`;
    setTimeout(() => bg.querySelector('#g-res').scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
    bg.querySelector('#g-timer').onclick = () => { const fm = String(main.formato || ''); const cada = Number(main.cada) || (fm.match(/E(\d+)MOM/i) || [])[1];
      const cfg = /MOM/i.test(fm) ? { mode: 'emom', every: Number(cada || 1), rounds: Number(main.rondas) || Math.round((Number(main.minutos) || 12) / Number(cada || 1)) } : /amrap/i.test(fm) || !/for time|por tiempo/i.test(fm) ? { mode: 'down', minutes: Number(main.minutos) || mins } : { mode: 'up' };
      openTimer({ title: w.titulo || 'Entreno', ...cfg, items: main.ejercicios || [], onDone: () => toast('¡Hecho! Dale a «Hecho, registrar»') }); };
    const toSession = () => {
      const f = String(main.formato || '').toUpperCase(); const ex = (main.ejercicios || []).map(String);
      const base = { user_id: S.me.id, day: iso(new Date()), note: w.titulo || null };
      const m = f.match(/E(\d)MOM/);
      if (f.includes('EMOM') || m) return { ...base, type: 'emom', data: { every: Number(main.cada) || (m ? Number(m[1]) : 1), min: Number(main.minutos) || mins, rounds: Number(main.rondas) || null, work: ex.join(', ') } };
      if (f.includes('AMRAP')) return { ...base, type: 'amrap', data: { min: Number(main.minutos) || mins, rounds: 0, reps: 0, work: ex.join(', ') } };
      return { ...base, type: 'hibrido', data: { name: w.titulo || null, rounds: Number(main.rondas) || 1, blocks: ex, secs: mins * 60, km: runKm(ex) * effRounds(ex, Number(main.rondas) || 1) || null } };
    };
    bg.querySelector('#g-done').onclick = async (ev) => {
      const gb = ev.currentTarget; if (gb.dataset.busy) return; gb.dataset.busy = '1'; gb.disabled = true;
      const ses = toSession(); if (ses.type === 'emom' && !ses.data.rounds) ses.data.rounds = Math.floor(ses.data.min / ses.data.every);
      const { data, error } = await sb.from('sessions').insert(ses).select().single(); if (error) return toast('No se pudo guardar');
      S.sessions.unshift(data); bg.remove(); S.tab = 'ses'; render(); openSummary(data, true);
    };
    bg.querySelector('#g-later').onclick = async () => {
      const day = addDays(iso(new Date()), 1);
      const details = [(w.calentamiento || []).length ? 'Calentamiento: ' + w.calentamiento.join(', ') : '', ...(w.bloques || []).map((b) => `${b.formato || ''}${b.cada ? ' cada ' + b.cada + "'" : ''}${b.minutos ? ' ' + b.minutos + "'" : ''}: ${(b.ejercicios || []).join(', ')}`)].filter(Boolean).join('\n');
      const { data, error } = await sb.from('plan_items').insert({ user_id: S.me.id, day, kind: 'entreno', title: w.titulo || 'Entreno', details }).select().single();
      if (error) return toast('No se pudo guardar'); S.plan.push(data); bg.remove(); toast('Guardado para mañana en tu Agenda');
    };
  };
}

// ---------- Importar plan (admin) ----------
const KIND_MAP = { entreno: 'entreno', entrenamiento: 'entreno', carrera: 'carrera', competicion: 'carrera', 'competición': 'carrera', test: 'test', record: 'test', 'récord': 'test', descanso: 'descanso' };
async function importPlan() {
  const msg = document.getElementById('adm-msg'); msg.innerHTML = '';
  const uid = document.getElementById('adm-user').value;
  let raw = document.getElementById('adm-json').value.trim();
  raw = raw.replace(/^```(json)?/i, '').replace(/```$/, '').trim();
  let arr; try { arr = JSON.parse(raw); } catch { msg.innerHTML = '<p class="err">El texto no tiene el formato correcto. Cópialo entero tal cual te lo pasa Claude.</p>'; return; }
  if (!Array.isArray(arr)) arr = arr.plan || arr.items || [];
  const rows = arr.map((x) => ({ user_id: uid, day: x.fecha || x.day, kind: KIND_MAP[String(x.tipo || x.kind || 'entreno').toLowerCase()] || 'entreno',
    title: x.titulo || x.title, details: x.detalle || x.details || null })).filter((r) => r.day && r.title);
  if (!rows.length) { msg.innerHTML = '<p class="err">No he encontrado entrenos en el texto.</p>'; return; }
  if (document.getElementById('adm-replace').checked) {
    const days = [...new Set(rows.map((r) => r.day))];
    const { error } = await sb.from('plan_items').delete().eq('user_id', uid).in('day', days);
    if (error) { msg.innerHTML = '<p class="err">No se pudo sustituir el plan anterior.</p>'; return; }
  }
  const { error } = await sb.from('plan_items').insert(rows);
  if (error) { msg.innerHTML = `<p class="err">Error al cargar: ${esc(error.message)}</p>`; return; }
  document.getElementById('adm-json').value = '';
  msg.innerHTML = `<p style="color:var(--green);font-weight:600"> ${rows.length} entrenos cargados para ${esc(nameOf(uid))}.</p>`;
  if (uid === S.me.id) await loadPlan();
}

// ---------- Acceso ----------
function renderAuth() {
  const signup = S.authMode === 'signup';
  $app.innerHTML = `<div style="padding-top:8vh">
    <div class="brand bl" style="font-size:28px">${brandMarkSvg()}<span>enmovimientoaprendo</span></div>
    <p class="sub">Tus entrenos, tu calendario y tus récords.</p>
    <div class="card">
      ${signup ? '<label>Tu nombre</label><input id="a-name" autocomplete="name" placeholder="Ej.: Diego">' : ''}
      <label>Correo</label><input id="a-email" type="email" autocomplete="email" inputmode="email">
      <label>Contraseña</label><input id="a-pass" type="password" autocomplete="${signup ? 'new-password' : 'current-password'}" placeholder="${signup ? 'Mínimo 6 caracteres' : ''}">
      <div id="a-err" class="err"></div>
      <button class="btn block" id="a-go" style="margin-top:16px">${signup ? 'Crear cuenta' : 'Entrar'}</button>
    </div>
    <p class="muted" style="text-align:center">${signup ? '¿Ya tienes cuenta?' : '¿Primera vez?'} <button class="link" id="a-switch">${signup ? 'Entrar' : 'Crear cuenta'}</button></p>
  </div>`;
  document.getElementById('a-switch').onclick = () => { S.authMode = signup ? 'login' : 'signup'; renderAuth(); };
  document.getElementById('a-go').onclick = async () => {
    const email = document.getElementById('a-email').value.trim(), password = document.getElementById('a-pass').value;
    const err = document.getElementById('a-err'); err.textContent = '';
    if (!email || password.length < 6) return (err.textContent = 'Revisa el correo y la contraseña (mínimo 6 caracteres).');
    const res = signup
      ? await sb.auth.signUp({ email, password, options: { data: { name: document.getElementById('a-name').value.trim() } } })
      : await sb.auth.signInWithPassword({ email, password });
    if (res.error) return (err.textContent = signup ? 'No se pudo crear la cuenta: ' + res.error.message : 'Correo o contraseña incorrectos.');
    if (signup && !res.data.session) err.innerHTML = '<span style="color:var(--green)">Cuenta creada. Revisa tu correo para confirmarla y luego entra.</span>';
  };
}

// ---------- Eventos ----------
$app.addEventListener('submit', async (e) => {
  const f = e.target.closest('[data-form="todo"]'); if (!f) return; e.preventDefault();
  const inp = f.querySelector('#td-in'); const text = inp.value.trim(); if (!text) return;
  const { data, error } = await sb.from('todos').insert({ user_id: S.me.id, text, day: iso(new Date()) }).select().single();
  if (error) return toast('No se pudo añadir');
  S.todos = [...(S.todos || []), data]; render(); setTimeout(() => document.querySelector('#td-in')?.focus(), 30);
});
$app.addEventListener('click', async (e) => {
  const el = e.target.closest('[data-tab],[data-act]'); if (!el) return;
  if (el.dataset.tab && el.dataset.tab === S.tab && el.closest('nav.tabs')) { window.scrollTo({ top: 0, behavior: 'smooth' }); haptic(6); return; }
  if (el.dataset.tab) { const from = TAB_ORDER.indexOf(S.tab), to = TAB_ORDER.indexOf(el.dataset.tab); if (el.dataset.tab === 'rank') S.statTab = ''; S.tab = el.dataset.tab; render(); window.scrollTo(0, 0); if (from >= 0 && to >= 0 && from !== to) { $app.classList.remove('slide-l', 'slide-r'); void $app.offsetWidth; $app.classList.add(to > from ? 'slide-l' : 'slide-r'); } haptic(6); return; }
  const a = el.dataset.act;
  if (a === 'toggle') {
    const it = S.plan.find((i) => i.id === Number(el.dataset.id)); if (!it) return;
    it.done = !it.done; render();
    const { error } = await sb.from('plan_items').update({ done: it.done, done_at: it.done ? new Date().toISOString() : null }).eq('id', it.id);
    if (error) { it.done = !it.done; render(); toast('No se pudo guardar'); } else if (it.done) toast('¡Entreno hecho!');
  }
  if (a === 'set-mode') { const was = S.run; S.run = el.dataset.r === '1'; try { localStorage.setItem('ema-run', S.run ? '1' : '0'); } catch {} if (S.run && !was) speedFx(); render(); window.scrollTo(0, 0); haptic(12); return; }
  if (a === 'gen') openGenerator();
  if (a === 'roulette') openRoulette();
  if (a === 'new-session') openSessionForm();
  if (a === 'ai-paste') openAIPaste();
  if (a === 'strava') openStravaImport();
  if (a === 'open-session') { const x = S.sessions.find((z) => z.id === Number(el.dataset.id)); if (x) openSummary(x); }
  if (a === 'next-quote') { S.qOff++; render(); }
  if (a === 'home-day') { S.homeDay = el.dataset.d; render(); if (navigator.vibrate) navigator.vibrate(8); }
  if (a === 'rank-pick') { S.rankTest = Number(el.dataset.id); render(); }
  if (a === 'rank-open') { S.rankOpen = !S.rankOpen; render(); }
  if (a === 'rank-cat') { S.rankCat = el.dataset.c; S.rankTest = null; S.rankOpen = false; render(); }
  if (a === 'rec-cat') { S.recCat = el.dataset.c; S.recOpen = false; render(); window.scrollTo(0, 0); }
  if (a === 'rec-open') { S.recOpen = !S.recOpen; render(); }
  if (a === 'new-item') openItemForm(S.selDay);
  if (a === 'del-item') {
    const id = Number(el.dataset.id), it = S.plan.find((i) => i.id === id); if (!it) return;
    S.plan = S.plan.filter((i) => i.id !== id); render(); let undo = false;
    toastAction('Quitado del calendario', 'Deshacer', () => { undo = true; S.plan.push(it); S.plan.sort((a, b) => a.day.localeCompare(b.day) || a.id - b.id); render(); });
    setTimeout(async () => { if (undo) return; const { error } = await sb.from('plan_items').delete().eq('id', id); if (error) { S.plan.push(it); render(); toast('No se pudo borrar'); } }, 5200);
  }
  if (a === 'mode') { S.calMode = el.dataset.m; render(); }
  if (a === 'day') { S.selDay = el.dataset.d; render(); }
  if (a === 'wk') { S.selDay = addDays(S.selDay, Number(el.dataset.n)); render(); }
  if (a === 'mo') { const d = parseDay(S.monthRef); d.setMonth(d.getMonth() + Number(el.dataset.n)); S.monthRef = iso(d); render(); }
  if (a === 'new-record') openRecordForm();
  if (a === 'np-see' || a === 'np-ok') { const mx = Math.max(0, ...S.plan.map((i) => i.id)); try { localStorage.setItem('ema-seen-plan-' + S.me.id, String(mx)); } catch {} if (a === 'np-see') S.tab = 'cal'; render(); window.scrollTo(0, 0); return; }
  if (a === 'todo-t') { const t = S.todos.find((z) => z.id === Number(el.dataset.id)); if (!t) return; t.done = !t.done; if (t.done) { if (!t.day || t.day < iso(new Date())) t.day = iso(new Date()); if (navigator.vibrate) navigator.vibrate(12); }
    render(); const { error } = await sb.from('todos').update({ done: t.done, day: t.day }).eq('id', t.id); if (error) { t.done = !t.done; render(); toast('No se pudo guardar'); }
    else { const td = iso(new Date()), L = S.todos.filter((z) => z.day === td || (z.day < td && !z.done)); if (t.done && L.length && L.every((z) => z.done)) { toast('Día redondo: todo hecho'); confetti({ count: 90, power: .8 }); haptic(30); } else if (t.done) { const r = document.querySelector(`[data-sw="todo"][data-id="${t.id}"]`); r?.classList.add('just'); } } }
  if (a === 'todo-d') deleteTodo(Number(el.dataset.id));
  if (a === 'perf') { S.perf = el.dataset.k; S.statTab = ''; render(); window.scrollTo(0, 0); }
  if (a === 'reto-new') openRetoForm();
  if (a === 'reto-seg') { S.retoSeg = el.dataset.k; render(); if (S.retoSeg === 'car' && !S.carreras) loadCarreras().then(render); return; }
    if (a === 'car-web') { const c = (S.carreras || []).find((z) => z.id === Number(el.dataset.id)); if (c?.url) window.open(c.url, '_blank', 'noopener'); return; }
  if (a === 'badge') { const b = badges().find((z) => z.id === el.dataset.b); if (b) showBadge(b, false); return; }
  if (a === 'reto-focus') { S.retoFocus = el.dataset.k; S.retoFocusUser = true; if (navigator.vibrate) navigator.vibrate(8); render(); window.scrollTo({ top: 0, behavior: 'smooth' }); document.querySelector('.rth')?.classList.add('pop'); return; }
  if (a === 'split-add') openSplitForm();
  if (a === 'rec-sp') { const r = S.records.find((x) => x.id === Number(el.dataset.id)); if (r?.splits) openSplits(r); else if (r) { const x = [...(S.sessions || []), ...(S.fses || [])].find((z) => z.user_id === r.user_id && z.day === r.day && RUN_TYPES.includes(z.type) && z.data?.laps?.length); if (x) openSummary(x); else { if (navigator.vibrate) navigator.vibrate(5); toast('Esta carrera no tiene parciales'); } } return; }
  if (a === 'sp-view') openSplits(S.records.find((r) => r.id === Number(el.dataset.id)));
  if (a === 'cmp-swap') { [S.cmpA, S.cmpB] = [S.cmpB, S.cmpA]; render(); }
  if (a === 'reto-join') { const g = retoGroups().find((x) => x.k === el.dataset.k); if (!g) return; const r0 = g.list[0];
    const { data, error } = await sb.from('retos').insert({ user_id: S.me.id, day: r0.day, hora: r0.hora, title: r0.title, note: (r0.note || '').split(/\s+·\s+|\s+con\s+/i)[0].trim() || null }).select().single();
    if (error) return toast('No se pudo guardar'); S.retos.push(data); if (navigator.vibrate) navigator.vibrate(12); toast('¡Te has apuntado!'); render(); }
  if (a === 'reto-del') { const id = Number(el.dataset.id), r = S.retos.find((x) => x.id === id); if (!r) return; S.retos = S.retos.filter((x) => x.id !== id); render(); let undo = false;
    toastAction('Te has desapuntado', 'Deshacer', () => { undo = true; S.retos.push(r); S.retos.sort((a2, b2) => a2.day.localeCompare(b2.day)); render(); });
    setTimeout(async () => { if (undo) return; const { error } = await sb.from('retos').delete().eq('id', id); if (error) { S.retos.push(r); render(); toast('No se pudo borrar'); } }, 5200); }
  if (a === 'go-admin') { document.querySelector('.sheet-bg.st-sheet')?.remove(); S.tab = 'admin'; render(); window.scrollTo(0, 0); }
  if (a === 'stat-tab') { S.statTab = el.dataset.k; render(); window.scrollTo(0, 0); }
  if (a === 'vol-mode') { S.volMode = el.dataset.m; S.volOff = 0; render(); }
  if (a === 'vol-off') { S.volOff = Math.min(0, S.volOff + Number(el.dataset.n)); render(); }
  if (a === 'vol-pick') { S.volOff = Number(el.dataset.o); render(); if (navigator.vibrate) navigator.vibrate(8); }
  if (a === 'settings') openSettings();
  if (a === 'rec-import') openRecordsImport();
  if (a === 'save-found') { el.disabled = true;
    const { data, error } = await sb.from('records').insert({ user_id: S.me.id, test_id: Number(el.dataset.t), value: Number(el.dataset.v), day: el.dataset.d, note: 'Desde tus entrenos' }).select().single();
    if (error) { el.disabled = false; return toast('No se pudo guardar'); }
    S.records.push(data); render(); { const t = testById(Number(el.dataset.t)); if (t) celebratePB({ test: t, value: Number(el.dataset.v), prev: null }); } }
  if (a === 'skip-found') { let k = []; try { k = JSON.parse(localStorage.getItem('ema-skip-pb') || '[]'); } catch {} k.push(el.dataset.k); try { localStorage.setItem('ema-skip-pb', JSON.stringify(k)); } catch {} render(); }
  if (a === 'open-test') openTest(Number(el.dataset.id));
  if (a === 'import') importPlan();
});
$app.addEventListener('change', (e) => { if (e.target.dataset.act === 'rank-test') { S.rankTest = Number(e.target.value); render(); } });

// ---------- Arranque ----------
async function start(session) {
  S.session = session;
  if (!session) return render();
  let snap = null; try { snap = JSON.parse(localStorage.getItem('ema-snap-' + session.user.id) || 'null'); } catch {}
  if (snap) {
    Object.assign(S, snap); applyAv(); S.me = S.profiles.find((x) => x.id === session.user.id) || { id: session.user.id, name: '', is_admin: false };
    render();
  } else $app.innerHTML = '<div class="boot boot-ema"><img src="icons/ema/simbolo.webp" alt=""></div>';
  try { await loadAll(); } catch (e) { console.error(e); }
  if (!document.querySelector('.sheet-bg')) render();
  setTimeout(showQuestion, 350);
}
// Pintado instantáneo con la última copia guardada, antes de que cargue la conexión
(() => { try { const k = Object.keys(localStorage).find((x) => /^sb-.*-auth-token$/.test(x)); const raw = k && JSON.parse(localStorage.getItem(k)); const u = raw?.user; if (!u) return;
  const snap = JSON.parse(localStorage.getItem('ema-snap-' + u.id) || 'null'); if (!snap) return;
  Object.assign(S, snap); applyAv(); S.session = { user: u, access_token: raw.access_token }; S.me = S.profiles.find((x) => x.id === u.id) || { id: u.id, name: '', is_admin: false }; render(); } catch {} })();
sbReady.then(() => { sb.auth.getSession().then(({ data }) => start(data.session));
sb.auth.onAuthStateChange((ev, session) => { if (ev === 'SIGNED_IN' && !S.session) start(session); else if (session) S.session = session; if (ev === 'SIGNED_OUT') start(null); }); });

// Actualizaciones automáticas: al volver a la app busca versión nueva y recarga sola
// Bloquear zoom con dos dedos (iOS ignora user-scalable)
['gesturestart', 'gesturechange'].forEach((ev) => document.addEventListener(ev, (e) => e.preventDefault(), { passive: false }));
document.addEventListener('touchmove', (e) => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });
if ('serviceWorker' in navigator) {
  let reloading = false;
  navigator.serviceWorker.register('/sw.js').then((reg) => {
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reg.update().catch(() => {}); });
    setInterval(() => reg.update().catch(() => {}), 30 * 60 * 1000);
  }).catch(() => {});
  const busy = () => !!document.querySelector('.sheet-bg, .tm, .qd') || (document.activeElement && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName));
  const doReload = () => { if (reloading) return; reloading = true; location.reload(); };
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!busy()) return doReload();
    // Hay algo abierto (cronómetro, ventana, escribiendo): espera a que termine o a que la app pase a segundo plano
    const iv = setInterval(() => { if (!busy()) { clearInterval(iv); doReload(); } }, 1500);
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && !document.querySelector('.tm')) doReload(); });
  });
}
// Al volver a la app, refresca datos (marcas de los demás, planes nuevos…)
let lastLoad = Date.now();
document.addEventListener('visibilitychange', async () => {
  if (document.visibilityState === 'visible' && S.session && Date.now() - lastLoad > 60 * 1000) {
    lastLoad = Date.now(); try { await loadAll(); render(); } catch {}
    showQuestion();
  }
});

// ---------- Gestos: atrás desde el borde, cambiar de pestaña deslizando, tirar para actualizar ----------
const TAB_ORDER = ['hoy', 'cal', 'ses', 'rank', 'retos'];
function goBack() {
  const sh = document.querySelectorAll('.sheet-bg'); if (sh.length) { sh[sh.length - 1].remove(); return true; }
  if (document.querySelector('.tm')) return false;
  if (S.tab === 'rank' && S.perf === 'ind' && S.statTab) { S.statTab = ''; render(); window.scrollTo(0, 0); return true; }
  if (S.tab === 'admin') { S.tab = 'hoy'; render(); window.scrollTo(0, 0); return true; }
  if (S.tab !== 'hoy') { S.tab = 'hoy'; render(); window.scrollTo(0, 0); return true; }
  return false;
}
(() => {
  let sx = 0, sy = 0, mode = null, edge = false, t0 = 0, ptr = null;
  const shade = document.createElement('div'); shade.className = 'swipe-hint'; document.body.appendChild(shade);
  const noSwipe = (el) => el.closest('[data-sw="todo"], .chips, .vol-bars, .hx-bars, .bars, .rec-cats, input, textarea, select, .wheel-wrap, .sheet, .tm, .dd-m, [data-noswipe]');
  document.addEventListener('touchstart', (e) => {
    if (e.touches.length !== 1) return; const t = e.touches[0]; sx = t.clientX; sy = t.clientY; t0 = Date.now(); mode = null;
    edge = sx < 28; if (!edge && noSwipe(e.target)) { mode = 'skip'; }
    if (edge && !document.querySelector('.tm')) mode = 'edge';
  }, { passive: true });
  document.addEventListener('touchmove', (e) => {
    if (mode === 'skip' || e.touches.length !== 1) return; const t = e.touches[0], dx = t.clientX - sx, dy = t.clientY - sy;
    if (!mode) { if (Math.abs(dx) > 14 && Math.abs(dx) > Math.abs(dy) * 1.6) mode = document.querySelector('.sheet-bg') || (dx < 0 && e.target.closest?.('[data-sw]')) ? 'skip' : 'tab'; else if (dy > 14 && window.scrollY <= 0 && S.tab === 'hoy' && !document.querySelector('.sheet-bg')) mode = 'pull'; else if (Math.abs(dy) > 14) mode = 'skip'; }
    if (mode === 'tab') { const i = TAB_ORDER.indexOf(S.tab); const blocked = (dx > 0 && i <= 0) || (dx < 0 && i >= TAB_ORDER.length - 1); const v = blocked ? dx * 0.08 : dx * 0.28; $app.querySelectorAll(':scope > :not(nav):not(.modebar):not(.gear):not(.fab)').forEach((n) => { n.style.transform = `translateX(${v}px)`; n.style.opacity = String(1 - Math.min(0.35, Math.abs(v) / 300)); n.style.transition = 'none'; }); }
    if (mode === 'edge' && dx > 0) { shade.style.opacity = Math.min(1, dx / 120); shade.style.transform = `translateX(${Math.min(dx, 120) - 60}px)`; }
    if (mode === 'pull') { const p = Math.min(dy, 120); if (!ptr) { ptr = document.createElement('div'); ptr.className = 'ptr'; ptr.innerHTML = `${brandMarkSvg('ptr-m')}<span>Tira para actualizar</span>`; document.body.appendChild(ptr); } ptr.style.opacity = Math.min(1, p / 80); ptr.querySelector('.ptr-m').style.transform = `rotate(${p * 3}deg)`; ptr.querySelector('span').textContent = p >= 80 ? 'Suelta para actualizar' : 'Tira para actualizar'; if (p >= 80 && !ptr._h) { ptr._h = 1; haptic(10); } }
  }, { passive: true });
  document.addEventListener('touchend', async (e) => {
    const t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy, fast = Date.now() - t0 < 400;
    shade.style.opacity = 0;
    if (mode === 'tab') $app.querySelectorAll(':scope > *').forEach((n) => { n.style.transition = 'transform .2s ease, opacity .2s'; n.style.transform = ''; n.style.opacity = ''; setTimeout(() => { n.style.transition = ''; }, 220); });
    if (mode === 'edge' && (dx > 90 || (fast && dx > 50))) { if (navigator.vibrate) navigator.vibrate(8); goBack(); }
    else if (mode === 'tab' && Math.abs(dx) > 80) {
      const cur = S.tab === 'admin' ? 'hoy' : S.tab; const i = TAB_ORDER.indexOf(cur); const j = i + (dx < 0 ? 1 : -1);
      if (i >= 0 && j >= 0 && j < TAB_ORDER.length) { if (TAB_ORDER[j] === 'rank') S.statTab = ''; S.tab = TAB_ORDER[j]; render(); window.scrollTo(0, 0); $app.classList.remove('slide-l', 'slide-r'); void $app.offsetWidth; $app.classList.add(dx < 0 ? 'slide-l' : 'slide-r'); if (navigator.vibrate) navigator.vibrate(6); }
    } else if (mode === 'pull' && dy > 80) { if (ptr) { ptr.classList.add('spin'); ptr.querySelector('span').textContent = 'Actualizando…'; ptr.querySelector('.ptr-m').style.transform = ''; } try { await loadAll(); lastLoad = Date.now(); render(); toast('Actualizado'); } catch {} }
    if (ptr) { const p = ptr; ptr = null; setTimeout(() => p.remove(), 150); }
    mode = null;
  }, { passive: true });
})();

// ---------- Predicción de marcas (fórmula de Riegel) ----------
const PRED_T = [['5K', 5], ['10K', 10], ['15K', 15], ['Media maratón', 21.0975], ['Maratón', 42.195]];
function predBase(uid = S.me.id) {
  const runs = S.records.filter((r) => r.user_id === uid).map((r) => ({ r, t: testById(r.test_id) })).filter(({ t }) => t && isRunTest(t) && testKm(t) >= 3);
  if (!runs.length) return [];
  const lim = addDays(iso(new Date()), -365), rec = runs.filter(({ r }) => r.day >= lim), use = rec.length ? rec : runs;
  // mejor de cada distancia
  const best = {}; use.forEach(({ r, t }) => { const k = testKm(t); if (!best[k] || r.value < best[k].r.value) best[k] = { r, t, km: k }; });
  return Object.values(best);
}
function predict(km, base) {
  if (!base.length) return null;
  const c = base.map((b) => ({ b, v: b.r.value * Math.pow(km / b.km, 1.06), d: Math.abs(Math.log(km / b.km)) })).sort((a, z) => a.d - z.d).slice(0, 2);
  const w = c.map((x) => 1 / (x.d + 0.15)), sw = w.reduce((a, b) => a + b, 0);
  return { v: c.reduce((a, x, i) => a + x.v * w[i], 0) / sw, from: c.map((x) => x.b) };
}
function predHead() { const b = predBase(); const p = b.length && predict(10, b); return p ? `10K ${fmtVal(Math.round(p.v), 'time')}` : '—'; }
function viewPred() {
  const base = predBase();
  if (!base.length) return `<div class="card empty">Registra alguna marca de running (5K, 10K…) y te calculo lo que podrías hacer en cada distancia.</div>`;
  const pbOf = (km) => { const l = S.records.filter((r) => r.user_id === S.me.id).filter((r) => { const t = testById(r.test_id); return t && isRunTest(t) && Math.abs(testKm(t) - km) < 0.05; }); return l.length ? l.reduce((a, b) => (b.value < a.value ? b : a)) : null; };
  const rows = PRED_T.map(([n, km]) => { const p = predict(km, base), pb = pbOf(km), v = Math.round(p.v);
    const diff = pb ? pb.value - v : 0;
    return `<div class="pr-r"><div class="pr-n"><b>${n}</b><span class="muted small">${fmtVal(Math.round(v / km), 'time')}/km</span></div>
      <div class="pr-v"><b>${fmtVal(v, 'time')}</b>${pb ? `<span class="small ${diff > 0 ? 'pr-up' : 'muted'}">${diff > 0 ? `tu marca ${fmtVal(pb.value, 'time')} · puedes bajar ${fmtVal(diff, 'time')}` : `tu marca ${fmtVal(pb.value, 'time')}`}</span>` : '<span class="small muted">sin marca aún</span>'}</div></div>`; }).join('');
  const src = [...base].sort((a, b) => a.km - b.km).map((b) => `${esc(b.t.name)} ${fmtVal(b.r.value, 'time')} <span class="muted">(${shortDate(b.r.day)})</span>`).join(' · ');
  return `<div class="card pr">${rows}</div>
    <div class="muted small" style="margin:8px 4px 0;line-height:1.5">Calculado con tus mejores marcas del último año: ${src}. Usa la fórmula de Riegel, la estándar de calculadoras como las de Runna o Garmin. Es una estimación con buena preparación específica, sobre todo para maratón.</div>`;
}

// ---------- Un instante para ti (pregunta del día) ----------
const QUESTIONS = ["Si tuvieras garantizado el éxito económico para el resto de tu vida, ¿a qué dedicarías tu tiempo?", "¿Qué necesitas demostrar, a quién y por qué?", "¿Qué característica de las personas que más te irritan podría estar también presente en ti?", "¿Cuándo fue la última vez que disfrutaste de algo sin buscar ningún resultado?", "¿Qué característica que consideras una virtud podría ser también un mecanismo de defensa?", "¿Qué te da más miedo: no conseguir lo que deseas o conseguirlo y descubrir que no te hace feliz?", "¿Qué estás sacrificando hoy que tu yo de 70 años te pediría que no sacrificaras?", "Si nadie pudiera conocer tus logros, ¿seguirías teniendo las mismas metas?", "¿Qué intentas controlar porque te cuesta convivir con la incertidumbre?", "Si dejaras de producir, competir y conseguir objetivos durante seis meses, ¿quién serías?", "¿Cuándo fue la última vez que alguien te hizo sentir realmente comprendido?", "¿Te resulta más fácil ayudar a alguien que pedirle ayuda?", "¿Quién se interesa por ti sin necesitar nada a cambio?", "¿Cuándo fue la última vez que echaste de menos a alguien?", "¿Cómo te sientes cuando pasas un día entero sin hacer nada productivo?", "¿Qué te cuesta más en una relación: confiar, comprometerte, mostrar vulnerabilidad o dedicar tiempo?", "¿Qué diría de ti alguien que te quiere si pudiera criticarte con absoluta libertad?", "¿Qué admiras de las personas que tienen una vida aparentemente más sencilla que la tuya?", "¿Qué inseguridad tienes sobre ti que quizá los demás ni siquiera perciben?", "Si dentro de diez años consiguieras todos tus objetivos profesionales, pero tus relaciones personales siguieran igual, ¿considerarías que has tenido una buena década?", "¿Qué parte de tu personalidad has construido para encajar con los demás?", "¿Qué opinión sobre ti mantienes desde hace años sin haberla cuestionado?", "¿Quién eres cuando nadie te está observando?", "¿Qué haces especialmente bien y apenas valoras?", "¿Qué has dejado de hacer por miedo a lo que otros pudieran pensar?", "¿Qué versión anterior de ti echas de menos?", "¿Qué has cambiado de ti para gustarle a otras personas?", "¿Qué contradicción existe entre lo que dices valorar y lo que haces diariamente?", "¿Qué aspecto de ti te cuesta aceptar?", "¿Qué descubriría alguien sobre ti después de convivir contigo durante un mes?", "¿Quién merece más tiempo de tu parte?", "¿A quién deberías agradecer algo que nunca le has agradecido?", "¿Con quién puedes compartir un silencio sin sentirte incómodo?", "¿Escuchas para comprender o para responder?", "¿Qué conversación importante llevas demasiado tiempo posponiendo?", "¿Qué personas sacan la mejor versión de ti?", "¿Estás cuidando tus relaciones o simplemente confiando en que seguirán ahí?", "¿Qué necesitas de los demás que nunca te atreves a pedir?", "¿Cuándo fue la última vez que hiciste sentir especial a alguien?", "¿Qué persona te gustaría tener más presente en tu vida?", "Si alguien analizara tu calendario, ¿qué pensaría que es lo más importante para ti?", "¿A qué le dedicas demasiado tiempo para lo poco que te aporta?", "¿Qué harías más a menudo si dejaras de decir que no tienes tiempo?", "¿Qué momento cotidiano echarás de menos dentro de veinte años?", "¿Qué estás dejando para cuando tengas una vida más tranquila?", "¿Qué actividad eliminarías de tu rutina si no sintieras ninguna obligación?", "¿Cuántas cosas haces por elección y cuántas por inercia?", "¿Qué merece más atención y menos prisa en tu vida?", "¿Estás utilizando la tecnología como herramienta o como refugio?", "Si pudieras repetir un día de tu vida, ¿cuál elegirías?", "¿Estás construyendo una vida que te gusta vivir o una vida que te gusta contar?", "¿Cómo sabrás cuándo tienes suficiente?", "¿Qué objetivo persigues que quizá ya no deseas realmente?", "¿Qué harías si no necesitaras ser bueno en ello?", "¿Qué problema te gustaría contribuir a resolver durante tu vida?", "¿Qué logro te hizo menos feliz de lo que esperabas?", "¿Qué precio no estás dispuesto a pagar por tener éxito?", "¿Qué significa para ti progresar más allá del dinero y el rendimiento?", "¿Qué harías diferente si dejaras de compararte con los demás?", "¿Qué objetivo abandonarías si supieras que nadie te juzgará por hacerlo?", "¿Cuándo fue la última vez que cambiaste de opinión sobre algo importante?", "¿Qué consejo das habitualmente, pero te cuesta aplicar?", "¿Qué error sigues repitiendo a pesar de conocer sus consecuencias?", "¿Qué habilidad mejoraría considerablemente tu vida si empezaras a desarrollarla hoy?", "¿Qué experiencia difícil te enseñó algo que ahora agradeces?", "¿Qué harías si aceptaras ser principiante durante un año?", "¿Qué creencia te está limitando sin que apenas seas consciente de ello?", "¿Qué persona te ha enseñado más sin proponérselo?", "¿Qué estás intentando solucionar con más esfuerzo cuando quizá necesitas otra estrategia?", "¿En qué aspecto de tu vida has mejorado sin darte cuenta?", "¿Qué emoción te cuesta más expresar?", "¿Qué haces para evitar estar a solas con tus pensamientos?", "¿Cuándo fue la última vez que sentiste verdadera tranquilidad?", "¿Qué te está agotando más de lo que reconoces?", "¿Qué necesitas perdonarte?", "¿Qué preocupación ocupa mucho espacio en tu cabeza, pero poco en la realidad?", "¿Te hablas con la misma comprensión con la que hablarías a tu mejor amigo?", "¿Qué señales te da tu cuerpo que sueles ignorar?", "¿Qué situación te cuesta aceptar porque no puedes cambiarla?", "¿Qué necesitas en este momento: descansar, actuar, hablar o cambiar algo?", "¿Qué pequeñas cosas hacen que un día normal sea un buen día?", "¿Qué disfrutabas haciendo de pequeño y has dejado de hacer?", "¿Cuándo fue la última vez que te reíste hasta que te dolió la barriga?", "¿Qué tienes actualmente que hace unos años deseabas tener?", "¿Qué experiencia te gustaría vivir aunque no pudieras fotografiarla ni compartirla?", "¿Qué cosas gratuitas te hacen genuinamente feliz?", "¿Qué momento del día disfrutas más y por qué?", "¿Qué cambiarías de tu vida si tu prioridad fuera disfrutarla más?", "¿Qué persona, lugar o actividad te hace olvidarte del reloj?", "¿Qué día de tu vida parecía ordinario, pero ahora recuerdas con cariño?", "Si pudieras hablar cinco minutos con tu yo de diez años, ¿qué le contarías?", "¿Qué te gustaría que las personas recordaran de cómo las hiciste sentir?", "¿Qué decisión tomarías hoy si no tuvieras miedo a equivocarte?", "¿Qué problema actual probablemente te parecerá insignificante dentro de cinco años?", "¿Qué parte de tu vida no cambiarías por ninguna cantidad de dinero?", "¿Qué estás esperando que ocurra para permitirte ser feliz?", "¿Qué decisión aparentemente pequeña cambió tu vida?", "¿Qué pregunta te da miedo responder con sinceridad?", "Si pudieras mejorar una sola cosa de tu vida durante el próximo año, ¿cuál sería?", "Si hoy fuera un día representativo de cómo vas a vivir los próximos diez años, ¿estarías satisfecho?"];
function questionOfDay() { const n = Math.floor(parseDay(iso(new Date())).getTime() / 864e5); return QUESTIONS[((n * 37) % 100 + 100) % 100]; }
function showQuestion() {
  if (!S.me) return; const key = 'ema-q-' + S.me.id, today = iso(new Date());
  try { if (localStorage.getItem(key) === today) return; } catch {}
  if (document.querySelector('.qd')) return;
  const el = document.createElement('div'); el.className = 'qd';
  el.innerHTML = `<div class="qd-c"><div class="qd-k">Un instante para ti</div><div class="qd-s">Para. Respira. Piensa.</div>
    <div class="qd-q">${esc(questionOfDay())}</div>
    <div class="qd-f">No todas las preguntas necesitan una respuesta inmediata. Algunas solo necesitan acompañarte durante el día.</div>
    <button class="btn block big qd-ok">Ya la he contestado</button></div>`;
  document.body.appendChild(el); requestAnimationFrame(() => el.classList.add('in'));
  el.querySelector('.qd-ok').onclick = () => { try { localStorage.setItem(key, today); } catch {} if (navigator.vibrate) navigator.vibrate(10); el.classList.remove('in'); setTimeout(() => el.remove(), 250); };
}

// ---------- Próximos retos ----------
function retoGroups() {
  const m = new Map();
  (S.retos || []).filter((r) => r.day >= iso(new Date())).forEach((r) => { const k = `${r.day}|${r.title.trim().toLowerCase()}`; if (!m.has(k)) m.set(k, { k, day: r.day, list: [] }); m.get(k).list.push(r); });
  return [...m.values()].sort((a, b) => a.day.localeCompare(b.day));
}
const RETO_C = { Running: ['#a9bde2', '#2a3a63', li('run')], Hyrox: ['#f5c76b', '#d9893a', li('kettle')], DEKA: ['#ff9c8a', '#c2412d', li('bolt')], 'Hybrid Day': ['#d3b4ff', '#7c5cd6', li('hybrid')], Otros: ['#9fe3c0', '#2f9e74', li('star')] };
function retoCat(r) { const t = `${r.title} ${r.note || ''}`; return /hybrid|champions/i.test(t) ? 'Hybrid Day' : /hyrox/i.test(t) ? 'Hyrox' : /deka/i.test(t) ? 'DEKA' : /\d\s*k\b|km|marat|media|carrera|run|trail|san silvestre|cursa|volta/i.test(t) ? 'Running' : 'Otros'; }
// ---------- Resultados de un reto: la marca de cada participante ese día ----------
function retoResults(g) {
  const ALL = [...(S.sessions || []), ...(S.fses || [])], seen = new Set();
  return g.list.map((r) => { if (seen.has(r.user_id)) return null; seen.add(r.user_id);
    const L = ALL.filter((x) => x.user_id === r.user_id && x.day === g.day && RUN_TYPES.includes(x.type) && x.data?.km > 0 && x.data?.secs > 0);
    const x = L.find((z) => z.data.race) || L.find((z) => z.note && /\d\s*k|carrera|silvestre|\bmedia\b|marat/i.test(z.note)) || L.sort((a, b) => b.data.km - a.data.km)[0];
    return x ? { uid: r.user_id, x, secs: x.data.secs, km: x.data.km } : null; }).filter(Boolean).sort((a, b) => a.secs / a.km - b.secs / b.km);
}
function retoGroupsPast(days = 30) {
  const m = new Map(), today = iso(new Date()), from = addDays(today, -days);
  (S.retos || []).filter((r) => r.day >= from && r.day <= today).forEach((r) => { const k = `${r.day}|${r.title.trim().toLowerCase()}`; if (!m.has(k)) m.set(k, { k, day: r.day, list: [] }); m.get(k).list.push(r); });
  return [...m.values()].filter((g) => g.list.some((r) => r.user_id === S.me?.id) && (g.day < today || retoHecho(g))).sort((a, b) => b.day.localeCompare(a.day));
}
function retoResHtml(g, big) {
  const R = retoResults(g), r0 = g.list[0], d = parseDay(g.day), [c1, c2, ic] = RETO_C[retoCat(r0)] || RETO_C.Otros;
  return `<div class="rres ${big ? 'big' : ''}" style="--c1:${c1};--c2:${c2}">
    <div class="rres-h"><span class="rres-ic">${ic}</span><div class="grow"><em>${esc(retoCat(r0))} · completado</em><b>${esc(r0.title)}</b><small class="cap1">${esc(d.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' }))}</small></div><span class="rres-ok">${li('star')}</span></div>
    ${R.length ? `<div class="rres-l">${R.map((o, i) => `<button class="rres-r" data-act="open-session" data-id="${o.x.id}"><span class="rres-n">${i + 1}</span><span class="rres-av">${avatarOf(o.uid)}</span><span class="rres-nm">${o.uid === S.me?.id ? 'Tú' : esc(nameOf(o.uid))}</span><span class="rres-t"><b>${fmtVal(o.secs, 'time')}</b><small>${fmtVal(o.secs / o.km, 'time')}/km · ${o.km.toLocaleString('es-ES', { maximumFractionDigits: 2 })} km</small></span></button>`).join('')}</div>` : `<div class="rres-e">Aún no hay marcas registradas de este reto.</div>`}
  </div>`;
}
function viewRetos() {
  const seg = `<div class="seg rt-seg"><button class="${S.retoSeg !== 'car' ? 'on' : ''}" data-act="reto-seg" data-k="mis">Mis retos</button><button class="${S.retoSeg === 'car' ? 'on' : ''}" data-act="reto-seg" data-k="car">Próximas carreras</button></div>`;
  if (S.retoSeg === 'car') return seg + viewCarreras();
  const G2 = retoGroups(), today = iso(new Date());
  const days = (d) => Math.round((parseDay(d) - parseDay(today)) / 864e5);
  const cd = (d) => { const n = days(d); return n === 0 ? '¡Hoy!' : n === 1 ? 'Mañana' : `En ${n} días`; };
  const mine = G2.filter((g) => g.list.some((r) => r.user_id === S.me.id) && !retoHecho(g)), others = G2.filter((g) => !g.list.some((r) => r.user_id === S.me.id) && g.day > today), done = retoGroupsPast();
  if (!S.retoFocusUser || !mine.find((g) => g.k === S.retoFocus)) S.retoFocus = mine[0]?.k;
  const hero = mine.find((g) => g.k === S.retoFocus), restMine = mine.filter((g) => g !== hero);
  const at = (g) => `${g.day}T${g.list[0].hora || '09:00'}:00`;
  const people = (g) => `<div class="rt-p">${g.list.map((r) => `<span class="rt-av">${avatarOf(r.user_id)}</span>`).join('')}<span class="small">${g.list.map((r) => (r.user_id === S.me.id ? 'Tú' : esc(nameOf(r.user_id)))).join(', ')}</span></div>`;
  const colors = (g) => { const [c1, c2, e] = RETO_C[retoCat(g.list[0])]; return { st: `--c1:${c1};--c2:${c2}`, e, cat: retoCat(g.list[0]) }; };
  const heroH = hero ? (() => { const r0 = hero.list[0], me = hero.list.find((r) => r.user_id === S.me.id), d = parseDay(hero.day), c = colors(hero);
    return `<div class="rth" style="${c.st}" data-tilt><div class="rth-glow"></div>
      <div class="rth-top"><span class="rth-cat">${c.e} ${c.cat}</span><button class="rth-x" data-act="reto-del" data-id="${me.id}" aria-label="Quitarme">${G.x}</button></div>
      <div class="rth-t">${esc(r0.title)}</div>${r0.note ? `<div class="rth-n">${esc(r0.note)}</div>` : ''}
      <div class="rth-d">${d.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })}${r0.hora ? ` · ${esc(r0.hora)}` : ''}</div>
      <div class="rt-cnt big" data-cd="${at(hero)}">${cdText(at(hero))}</div>
      ${people(hero)}${retoLast(r0)}<button class="rt-out" data-act="reto-del" data-id="${me.id}">Desapuntarme de este reto</button></div>`; })() : done.length ? '' : `<div class="emp-il"><img src="icons/ema/sin-retos.webp" alt=""><b>Sin retos a la vista</b><span>Apunta tu próxima carrera o competición y verás la cuenta atrás.</span></div>`;
  const mini = (g, join) => { const r0 = g.list[0], d = parseDay(g.day), c = colors(g), n = days(g.day);
    return `<div class="rtc" style="${c.st}" ${join ? '' : `data-act="reto-focus" data-k="${esc(g.k)}"`}>
      <div class="rtc-d"><b>${d.getDate()}</b><span>${MONTHS_S[d.getMonth()]}</span></div>
      <div class="rtc-b"><b>${c.e} ${esc(r0.title)}</b><span>${r0.note ? esc(r0.note) + ' · ' : ''}${g.list.map((r) => (r.user_id === S.me.id ? 'Tú' : esc(nameOf(r.user_id)))).join(', ')}</span></div>
      ${join ? `<button class="rt-j" data-act="reto-join" data-k="${esc(g.k)}">Me apunto</button>` : `<div class="rtc-n"><b>${n}</b><span>${n === 1 ? 'día' : 'días'}</span></div>`}</div>`; };
  return `${seg}${done.length && done[0].day === today ? retoResHtml(done[0], true) : ''}${heroH}
    ${done.filter((g, i) => !(i === 0 && g.day === today)).length ? `<div class="hx-dl" style="margin:16px 2px 8px">Completados</div>${done.filter((g, i) => !(i === 0 && g.day === today)).map((g) => retoResHtml(g)).join('')}` : ''}
    ${restMine.length ? `<div class="hx-dl" style="margin:16px 2px 8px">Después</div><div class="rtc-l">${restMine.map((g) => mini(g)).join('')}</div>` : ''}
    ${others.length ? `<div class="hx-dl" style="margin:16px 2px 8px">Del grupo</div><div class="rtc-l">${others.map((g) => mini(g, true)).join('')}</div>` : ''}
    <button class="btn block big" data-act="reto-new" style="margin-top:16px">+ Añadir reto</button>`;
}
// inclinación 3D al tocar la tarjeta principal
document.addEventListener('pointermove', (e) => { const el = e.target.closest?.('[data-tilt]'); if (!el) return; const b = el.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5;
  const k = el.dataset.tilt === 's' ? 0.35 : 1; el.style.transform = `perspective(900px) rotateX(${(-y * 8 * k).toFixed(2)}deg) rotateY(${(x * 10 * k).toFixed(2)}deg) translateZ(0)`; el.style.setProperty('--gx', `${(x + 0.5) * 100}%`); el.style.setProperty('--tx', (x * 2).toFixed(3)); el.style.setProperty('--ty', (y * 2).toFixed(3)); el.style.setProperty('--gy', `${(y + 0.5) * 100}%`); }, { passive: true });
['pointerleave', 'pointerup', 'pointercancel'].forEach((ev) => document.addEventListener(ev, (e) => { const el = e.target.closest?.('[data-tilt]'); if (el) { el.style.transform = ''; el.style.setProperty('--tx', 0); el.style.setProperty('--ty', 0); } }, { passive: true }));
function openRetoForm() {
  const bg = sheet(`<h3>Nuevo reto</h3>
    <label>Nombre</label><input id="rt-t" maxlength="80" placeholder="HYROX Madrid, 10K Roma…">
    <div class="row2"><div><label>Fecha</label><input id="rt-d" type="date" min="${iso(new Date())}"></div><div><label>Hora (opcional)</label><input id="rt-h" type="time"></div></div>
    <label>Nota (opcional)</label><input id="rt-n" maxlength="100" placeholder="Doubles Mixed con Esther, objetivo sub 40…">
    <div id="rt-err" class="err"></div><button class="btn block big" id="rt-save" style="margin-top:12px">Guardar reto</button>`);
  setTimeout(() => bg.querySelector('#rt-t')?.focus(), 250);
  bg.querySelector('#rt-save').onclick = async () => {
    const title = bg.querySelector('#rt-t').value.trim(), day = bg.querySelector('#rt-d').value, hora = bg.querySelector('#rt-h').value || null, note = bg.querySelector('#rt-n').value.trim() || null, err = bg.querySelector('#rt-err');
    if (!title) return (err.textContent = 'Ponle un nombre.'); if (!day) return (err.textContent = 'Elige la fecha.'); if (day < iso(new Date())) return (err.textContent = 'Esa fecha ya ha pasado.');
    const { data, error } = await sb.from('retos').insert({ user_id: S.me.id, day, hora, title, note }).select().single();
    if (error) return (err.textContent = 'No se pudo guardar.');
    (S.retos = S.retos || []).push(data); S.retos.sort((a, b) => a.day.localeCompare(b.day)); bg.remove(); if (navigator.vibrate) navigator.vibrate(12); toast('Reto guardado'); S.retoFocusUser = false; render();
  };
}

function cdText(at) {
  let ms = new Date(at) - Date.now(); if (ms <= 0) return '<b>¡Es hoy! A por ello</b>';
  const d = Math.floor(ms / 864e5); ms -= d * 864e5; const h = Math.floor(ms / 36e5); ms -= h * 36e5; const m = Math.floor(ms / 6e4); const sc = Math.floor((ms - m * 6e4) / 1000);
  const u = (n, l) => `<span><b>${String(n).padStart(2, '0')}</b><i>${l}</i></span>`;
  return d > 0 ? u(d, d === 1 ? 'día' : 'días') + u(h, 'h') + u(m, 'min') + u(sc, 's') : u(h, 'h') + u(m, 'min') + u(sc, 's');
}
setInterval(() => { document.querySelectorAll('[data-cd]').forEach((el) => { el.innerHTML = cdText(el.dataset.cd); }); }, 1000);

// ---------- Comparar carreras por parciales ----------
const HX_ST = [['SkiErg', 'SkiErg'], ['Sled Push', 'Sled Push'], ['Sled Pull', 'Sled Pull'], ['Burpee Broad Jump', 'Burpees'], ['Row', 'Remo'], ['Farmers Carry', 'Farmer'], ['Sandbag Lunges', 'Lunges'], ['Wall Balls', 'Wall Balls']];
function splitRecs() {
  return S.records.filter((r) => r.splits && (r.splits.runs?.length || r.splits.segs?.length)).sort((a, b) => b.day.localeCompare(a.day));
}
function recLabel(r) { const t = testById(r.test_id); const ev = r.splits?.event || (r.note || '').split(' · ')[0] || t?.name || '';
  return `${r.user_id === S.me.id ? 'Yo' : nameOf(r.user_id)} · ${ev} · ${t ? t.name.replace(/^Hyrox /i, '') : ''} · ${fmtVal(r.value, 'time')}`; }
function cmpRows(a, b) {
  const sa = a.splits, sb = b.splits, rows = [];
  if (sa.runs && sb.runs) {
    const sum = (x) => x.reduce((p, c) => p + c, 0), stS = (x) => Object.values(x.st || {}).reduce((p, c) => p + c, 0);
    rows.push({ g: 'Resumen', n: 'Total', a: a.value, b: b.value, big: 1 }, { g: 'Resumen', n: 'Carrera', a: sum(sa.runs), b: sum(sb.runs) }, { g: 'Resumen', n: 'Estaciones', a: stS(sa), b: stS(sb) }, { g: 'Resumen', n: 'Roxzone', a: sa.rox || 0, b: sb.rox || 0 });
    HX_ST.forEach(([k, n], i) => rows.push({ g: 'Estaciones', n: `${i + 1}. ${n}`, a: sa.st?.[k] || 0, b: sb.st?.[k] || 0 }));
    sa.runs.forEach((v, i) => rows.push({ g: 'Carrera por km', n: `Km ${i + 1}`, a: v, b: sb.runs[i] || 0 }));
  } else if (sa.segs && sb.segs) {
    rows.push({ g: 'Resumen', n: 'Total', a: a.value, b: b.value, big: 1 });
    sa.segs.forEach((v, i) => rows.push({ g: 'Parciales', n: `Parcial ${i + 1}`, a: v, b: sb.segs[i] || 0 }));
  }
  return rows;
}
function viewCompare() {
  const L = splitRecs();
  if (L.length < 2) return `<div class="card empty" style="margin-top:16px">Necesitas al menos dos carreras con parciales para comparar.</div>${addSplitBtn()}`;
  const mine = L.filter((r) => r.user_id === S.me.id);
  if (!L.find((r) => r.id === S.cmpA)) S.cmpA = (mine[0] || L[0]).id;
  if (!L.find((r) => r.id === S.cmpB) || S.cmpB === S.cmpA) { const a = L.find((r) => r.id === S.cmpA); const same = mine.filter((r) => r.id !== a.id && r.test_id === a.test_id); S.cmpB = (same[0] || mine.find((r) => r.id !== a.id) || L.find((r) => r.id !== a.id)).id; }
  const A = L.find((r) => r.id === S.cmpA), B = L.find((r) => r.id === S.cmpB);
  const opt = (sel) => L.map((r) => `<option value="${r.id}" ${r.id === sel ? 'selected' : ''}>${esc(recLabel(r))}</option>`).join('');
  const rows = cmpRows(A, B);
  const fmtD = (d) => (d === 0 ? '=' : `${d < 0 ? '−' : '+'}${fmtVal(Math.abs(d), 'time')}`);
  const detail = rows.filter((r) => r.g !== 'Resumen' && r.a && r.b);
  const st = detail.filter((r) => r.g === 'Estaciones' || r.g === 'Parciales');
  const gains = [...st].sort((x, y) => (x.a - x.b) - (y.a - y.b)).filter((r) => r.a < r.b).slice(0, 2), loss = [...st].sort((x, y) => (y.a - y.b) - (x.a - x.b)).filter((r) => r.a > r.b).slice(0, 2);
  const groups = [...new Set(rows.map((r) => r.g))];
  const body = groups.map((g) => { const gr = rows.filter((r) => r.g === g); const mx = Math.max(...gr.map((r) => Math.max(r.a, r.b)), 1);
    return `<div class="hx-dl" style="margin:16px 2px 8px">${g}</div><div class="cp">${gr.map((r) => { const d = r.a - r.b, cls = !r.a || !r.b ? '' : d < 0 ? 'up' : d > 0 ? 'dn' : '';
      return `<div class="cp-r ${r.big ? 'big' : ''}"><div class="cp-n">${esc(r.n)}</div>
        <div class="cp-bars"><div class="cp-b cpa" style="width:${(r.a / mx) * 100}%"></div><div class="cp-b cpb" style="width:${(r.b / mx) * 100}%"></div></div>
        <div class="cp-v"><b>${r.a ? fmtVal(r.a, 'time') : '—'}</b><span>${r.b ? fmtVal(r.b, 'time') : '—'}</span></div><div class="cp-d ${cls}">${r.a && r.b ? fmtD(d) : ''}</div></div>`; }).join('')}</div>`; }).join('');
  const tot = A.value - B.value;
  return `<div class="cp-sel"><label><i class="cp-dot cpa"></i>A</label><select data-cmp="A">${opt(A.id)}</select><label><i class="cp-dot cpb"></i>B</label><select data-cmp="B">${opt(B.id)}</select></div>
    <div class="cp-vw"><button data-act="sp-view" data-id="${A.id}">Ver parciales A ›</button><button data-act="sp-view" data-id="${B.id}">Ver parciales B ›</button></div>
    <div class="cp-hero ${tot < 0 ? 'up' : tot > 0 ? 'dn' : ''}"><b>${fmtD(tot)}</b><span>${tot < 0 ? 'A es más rápida que B' : tot > 0 ? 'A es más lenta que B' : 'Mismo tiempo'}</span></div>
    ${gains.length || loss.length ? `<div class="cp-sum">${gains.length ? `<div><span class="up">Dónde gana A</span>${gains.map((r) => `${esc(r.n.replace(/^\d+\. /, ''))} ${fmtD(r.a - r.b)}`).join(' · ')}</div>` : ''}${loss.length ? `<div><span class="dn">Dónde pierde A</span>${loss.map((r) => `${esc(r.n.replace(/^\d+\. /, ''))} ${fmtD(r.a - r.b)}`).join(' · ')}</div>` : ''}</div>` : ''}
    ${body}${addSplitBtn()}`;
}
function addSplitBtn() { return `<button class="btn block ghost" data-act="split-add" style="margin-top:16px">+ Añadir parciales a una carrera</button>`; }
function openSplitForm() {
  const mine = S.records.filter((r) => r.user_id === S.me.id && testById(r.test_id)?.kind === 'time').sort((a, b) => b.day.localeCompare(a.day));
  if (!mine.length) return toast('Primero registra alguna marca');
  const bg = sheet(`<h3>Añadir parciales</h3>
    <label>Carrera</label><select id="sp-r">${mine.map((r) => `<option value="${r.id}">${esc(testById(r.test_id).name)} · ${fmtVal(r.value, 'time')} · ${shortDate(r.day)}${r.splits ? ' ✓' : ''}</option>`).join('')}</select>
    <div id="sp-f"></div><div id="sp-err" class="err"></div><button class="btn block big" id="sp-save" style="margin-top:12px">Guardar parciales</button>`);
  const paint = () => { const r = mine.find((x) => x.id === Number(bg.querySelector('#sp-r').value)), t = testById(r.test_id), hx = /hyrox/i.test(t.name), sp = r.splits || {};
    bg.querySelector('#sp-f').innerHTML = hx ? `<div class="muted small" style="margin:8px 0">Tiempos en mm:ss. Lo que no sepas, déjalo vacío.</div>
      <div class="sp-g">${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<div><label>Km ${i + 1}</label><input data-run="${i}" inputmode="numeric" placeholder="4:10" value="${sp.runs?.[i] ? fmtVal(sp.runs[i], 'time') : ''}"></div><div><label>${HX_ST[i][1]}</label><input data-st="${HX_ST[i][0]}" inputmode="numeric" placeholder="3:50" value="${sp.st?.[HX_ST[i][0]] ? fmtVal(sp.st[HX_ST[i][0]], 'time') : ''}"></div>`).join('')}</div>
      <label>Roxzone total</label><input id="sp-rox" inputmode="numeric" placeholder="4:30" value="${sp.rox ? fmtVal(sp.rox, 'time') : ''}">`
      : `<label>Parciales (uno por línea, el tiempo de cada tramo)</label><textarea id="sp-segs" rows="6" placeholder="3:52\n3:49\n3:55…">${(sp.segs || []).map((v) => fmtVal(v, 'time')).join('\n')}</textarea>`; };
  bg.querySelector('#sp-r').onchange = paint; paint();
  bg.querySelector('#sp-save').onclick = async () => {
    const r = mine.find((x) => x.id === Number(bg.querySelector('#sp-r').value)), err = bg.querySelector('#sp-err'); let sp;
    if (bg.querySelector('[data-run]')) { const runs = [...bg.querySelectorAll('[data-run]')].map((i) => parseVal(i.value, 'time') || 0), st = {};
      bg.querySelectorAll('[data-st]').forEach((i) => { const v = parseVal(i.value, 'time'); if (v > 0) st[i.dataset.st] = v; });
      if (!runs.some(Boolean) && !Object.keys(st).length) return (err.textContent = 'Añade al menos un parcial.');
      sp = { ...(r.splits || {}), src: 'manual', event: r.splits?.event || (r.note || '').split(' · ')[0] || null, runs, st, rox: parseVal(bg.querySelector('#sp-rox').value, 'time') || 0 };
    } else { const segs = bg.querySelector('#sp-segs').value.split(/[\n,;]+/).map((x) => parseVal(x.trim(), 'time')).filter((v) => v > 0);
      if (segs.length < 2) return (err.textContent = 'Pon al menos dos parciales.'); sp = { src: 'manual', event: (r.note || '').split(' · ')[0] || null, segs }; }
    const { error } = await sb.from('records').update({ splits: sp }).eq('id', r.id);
    if (error) return (err.textContent = 'No se pudo guardar.');
    r.splits = sp; bg.remove(); toast('Parciales guardados'); S.cmpA = r.id; render();
  };
}
document.addEventListener('change', (e) => { const sel = e.target.closest('[data-cmp]'); if (!sel) return; S['cmp' + sel.dataset.cmp] = Number(sel.value); render(); });

// ---------- Ver parciales + objetivo ----------
function openSplits(r) {
  if (!r?.splits) return; const sp = r.splits, t = testById(r.test_id), mine = r.user_id === S.me.id;
  const hx = !!sp.runs;
  let seq = [], cum = 0;
  if (hx) sp.runs.forEach((v, i) => { cum += v; seq.push({ k: `run${i}`, n: `Carrera ${i + 1}`, v, c: cum, run: 1 }); const st = HX_ST[i]; if (st && sp.st?.[st[0]] != null) { cum += sp.st[st[0]]; seq.push({ k: st[0], n: st[1], v: sp.st[st[0]], c: cum }); } });
  else (sp.segs || []).forEach((v, i) => { cum += v; seq.push({ k: `seg${i}`, n: `Parcial ${i + 1}`, v, c: cum, run: 1 }); });
  const runT = seq.filter((x) => x.run).reduce((a, x) => a + x.v, 0), stT = seq.filter((x) => !x.run).reduce((a, x) => a + x.v, 0);
  const bg = sheet(`<h3>${esc(sp.event || t?.name || 'Parciales')}</h3>
    <div class="muted small">${esc(nameOf(r.user_id))} · ${esc(t?.name || '')} · ${niceDate(r.day)}</div>
    <div class="spv-tot"><b>${fmtVal(r.value, 'time')}</b></div>
    ${hx ? `<div class="spv-k"><div><span>Carreras</span><b>${fmtVal(runT, 'time')}</b></div><div><span>Ejercicios</span><b>${fmtVal(stT, 'time')}</b></div><div><span>Roxzone</span><b>${fmtVal(sp.rox || 0, 'time')}</b></div></div>` : ''}
    <div class="spv">${seq.map((x) => `<div class="spv-r ${x.run ? 'run' : 'st'}" data-k="${x.k}"><i></i><span class="spv-n">${esc(x.n)}</span><b class="spv-v">${fmtVal(x.v, 'time')}</b><span class="spv-o"></span><span class="spv-c">${fmtVal(x.c, 'time')}</span></div>`).join('')}</div>
    ${mine && hx ? `<div class="spv-goal"><div class="hx-dl" style="margin:0 0 8px">Mi objetivo</div>
      <div class="spv-gi"><input id="sp-goal" inputmode="numeric" placeholder="Ej. ${fmtVal(Math.round((r.value - 120) / 30) * 30, 'time')}"><button class="btn" id="sp-calc">Calcular</button></div>
      <div id="sp-plan" class="muted small" style="margin-top:8px">Pon el tiempo que quieres hacer y te digo cuánto bajar en cada parte, empezando por donde más margen tienes.</div></div>` : ''}`);
  const calc = () => {
    const goal = parseVal(bg.querySelector('#sp-goal').value, 'time'), out = bg.querySelector('#sp-plan');
    if (!(goal > 0)) return (out.textContent = 'Escribe un tiempo como 58:30 o 1:00:00.');
    const need = r.value - goal; if (need <= 0) return (out.innerHTML = `<b style="color:#6ee7a8">Ya estás por debajo de ese tiempo.</b>`);
    const plan = goalPlan(r, need);
    bg.querySelectorAll('.spv-r').forEach((el) => { const p = plan.cut[el.dataset.k] || 0; el.querySelector('.spv-o').innerHTML = p >= 1 ? `−${fmtVal(Math.round(p), 'time')}` : ''; el.classList.toggle('cut', p >= 1); });
    const B = plan.B, nowP = runT / 8, newP = (runT - B.run) / 8;
    const stTop = HX_ST.filter(([k]) => (plan.cut[k] || 0) >= 1).sort((x, y) => plan.cut[y[0]] - plan.cut[x[0]]).slice(0, 4).map(([k, n]) => `${n} −${fmtVal(Math.round(plan.cut[k]), 'time')}`);
    out.innerHTML = `<div class="spv-pl"><b>Tienes que bajar ${fmtVal(need, 'time')}${need > r.value * 0.08 ? ' · objetivo muy ambicioso' : ''}</b>
      <div class="spv-bk"><span>${li('run')}Carrera</span><b>−${fmtVal(Math.round(B.run), 'time')}</b><div>Ritmo medio <b>${fmtVal(Math.round(newP), 'time')}/km</b> (ahora ${fmtVal(Math.round(nowP), 'time')}/km) · ~${Math.round(B.run / 8)} s más rápido cada km${plan.bestAvg && newP < plan.bestAvg ? ' · más rápido que tu mejor Hyrox' : plan.bestAvg ? ` · tu mejor Hyrox: ${fmtVal(Math.round(plan.bestAvg), 'time')}/km` : ''}</div></div>
      <div class="spv-bk"><span>${li('kettle')}Estaciones</span><b>−${fmtVal(Math.round(B.st), 'time')}</b><div>${stTop.join(' · ') || '—'}</div></div>
      <div class="spv-bk"><span>${li('loop')}Roxzone</span><b>−${fmtVal(Math.round(B.rox), 'time')}</b><div>De ${fmtVal(sp.rox || 0, 'time')} a ${fmtVal(Math.round((sp.rox || 0) - B.rox), 'time')}: transiciones sin pararte, entra y sal de cada estación andando rápido o trotando</div></div>
      <div class="muted">${plan.ref ? `Repartido según dónde tienes más margen comparando con ${plan.ref === 1 ? 'tu otra carrera' : `tus ${plan.ref} carreras`} del mismo tipo, con un mínimo realista en carrera.` : 'Repartido entre carrera, estaciones y Roxzone con un mínimo realista en carrera.'} En cada km verás cuánto bajar.</div></div>`;
    if (navigator.vibrate) navigator.vibrate(8);
  };
  bg.querySelector('#sp-calc')?.addEventListener('click', calc);
  bg.querySelector('#sp-goal')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') calc(); });
}
function goalPlan(r, need) {
  const sp = r.splits, ST = HX_ST.map(([k]) => k).filter((k) => sp.st?.[k] != null);
  const runT = sp.runs.reduce((a, b) => a + b, 0), stT = ST.reduce((a, k) => a + sp.st[k], 0), rox = sp.rox || 0;
  // tus mejores parciales en carreras del mismo tipo
  const same = S.records.filter((x) => x.user_id === r.user_id && x.test_id === r.test_id && x.id !== r.id && x.splits?.runs);
  const best = {}; let bestAvg = 1e9;
  same.forEach((x) => { const rr = x.splits.runs.filter((v) => v > 0); if (rr.length === 8) bestAvg = Math.min(bestAvg, rr.reduce((a, b) => a + b, 0) / 8);
    ST.forEach((k) => { const v = x.splits.st?.[k]; if (v > 0) best[k] = Math.min(best[k] ?? 1e9, v); }); if (x.splits.rox > 0) best.rox = Math.min(best.rox ?? 1e9, x.splits.rox); });
  const gRun = bestAvg < 1e9 ? Math.max(0, runT - bestAvg * 8) : 0, gSt = ST.reduce((a, k) => a + (best[k] != null ? Math.max(0, sp.st[k] - best[k]) : 0), 0), gRox = best.rox != null ? Math.max(0, rox - best.rox) : 0, gS = gRun + gSt + gRox;
  // reparto entre carrera, estaciones y Roxzone: base 45/40/15, ajustado a dónde has demostrado más margen
  let sh = { run: 0.45, st: 0.4, rox: 0.15 }; if (gS > 0) sh = { run: (sh.run + gRun / gS) / 2, st: (sh.st + gSt / gS) / 2, rox: (sh.rox + gRox / gS) / 2 };
  if (sh.run < 0.4) { const k = 0.6 / (sh.st + sh.rox); sh = { run: 0.4, st: sh.st * k, rox: sh.rox * k }; } // siempre un buen trozo en carrera
  const cap = { run: runT * 0.15, st: stT * 0.25, rox: rox * 0.4 }; const B = { run: 0, st: 0, rox: 0 };
  let left = need; for (let it = 0; it < 4 && left > 0.5; it++) { const open = Object.keys(B).filter((k) => B[k] < cap[k] - 0.5), ssum = open.reduce((a, k) => a + sh[k], 0) || 1; let used = 0;
    open.forEach((k) => { const add = Math.min(cap[k] - B[k], left * sh[k] / ssum); B[k] += add; used += add; }); left -= used; if (!used) break; }
  if (left > 0.5) { B.run += left; left = 0; } // si sigue faltando, que sea en carrera
  const cut = {};
  sp.runs.forEach((v, i) => (cut[`run${i}`] = B.run * v / runT)); // mismo % en cada km: ritmo uniforme
  const gaps = Object.fromEntries(ST.map((k) => [k, best[k] != null ? Math.max(0, sp.st[k] - best[k]) : 0])), gs = Object.values(gaps).reduce((a, b) => a + b, 0);
  let stLeft = B.st; if (gs > 0) { const f = Math.min(1, stLeft / gs); ST.forEach((k) => (cut[k] = gaps[k] * f)); stLeft -= Math.min(stLeft, gs); }
  if (stLeft > 0) ST.forEach((k) => (cut[k] = (cut[k] || 0) + stLeft * (sp.st[k] - (cut[k] || 0)) / (stT - (B.st - stLeft))));
  cut.rox = B.rox;
  return { cut, B, ref: same.length || 0, bestAvg: bestAvg < 1e9 ? bestAvg : 0 };
}

function retoTest(r) {
  const txt = `${r.title} ${r.note || ''}`, T = (n) => S.tests.find((t) => t.name.toLowerCase() === n.toLowerCase());
  let t = null, mix = false;
  if (/hyrox|hybrid/i.test(txt)) { const dbl = /doubles|dobles|parejas/i.test(txt), pro = /\bpro\b/i.test(txt); mix = /mix/i.test(txt);
    t = T(pro ? (dbl ? 'Hyrox Pro Dobles' : 'Hyrox Pro Individual') : dbl ? 'Hyrox Dobles' : 'Hyrox Individual'); }
  else if (/deka/i.test(txt)) t = S.tests.find((x) => /deka/i.test(x.name));
  else if (/marat[oó]n/i.test(txt)) t = S.tests.find((x) => (/media/i.test(txt) ? /media/i : /^marat/i).test(x.name));
  else { const m = txt.match(/(\d+(?:[.,]\d+)?)\s*k(m)?\b/i); if (m) t = T(`${m[1].replace('.', ',')}K`); }
  return { t, mix };
}
function retoLast(r0) {
  const { t, mix } = retoTest(r0); if (!t) return '';
  let L = S.records.filter((x) => x.user_id === S.me.id && x.test_id === t.id);
  const hyb = /hybrid|champions/i, isH = hyb.test(`${r0.title} ${r0.note || ''}`), tagOf = (x) => `${x.note || ''} ${x.splits?.event || ''}`;
  if (/hyrox|hybrid/i.test(r0.title)) L = L.filter((x) => hyb.test(tagOf(x)) === isH);
  if (mix) { const M = L.filter((x) => /mixt|esther/i.test(`${x.note || ''} ${x.splits?.event || ''}`)); if (M.length) L = M; }
  if (!L.length) return '';
  const last = [...L].sort((a, b) => b.day.localeCompare(a.day))[0], best = L.reduce((a, b) => (b.value < a.value ? b : a));
  const lbl = mix ? `${t.name.replace(/^Hyrox /i, 'Hyrox ')} mixto` : t.name;
  return `<button class="rt-last" data-act="${last.splits ? 'rec-sp' : 'open-test'}" data-id="${last.splits ? last.id : t.id}">
    <span>¿Qué hiciste en tu último ${esc(lbl)}?</span><b>${fmtVal(last.value, 'time')} · ${shortDate(last.day)}${best.id !== last.id ? ` <i>· mejor ${fmtVal(best.value, 'time')}</i>` : ' <i>· tu mejor</i>'}</b>${last.splits ? '<em>⏱ Ver parciales ›</em>' : '<em>Ver historial ›</em>'}</button>`;
}

function nextRetoDays() { const g = retoGroups().find((x) => x.list.some((r) => r.user_id === S.me?.id) && !retoHecho(x)); if (!g) return null; return Math.max(0, Math.round((parseDay(g.day) - parseDay(iso(new Date()))) / 864e5)); }

function amrapLadder(x) {
  const d = x.data || {}; let start = d.start, inc = d.inc, end = d.end;
  if (!inc && d.work) { const m = d.work.split(/;|\.\s*(?=cada ronda|\+)|,\s*(?=cada ronda)|\s+cada ronda se sube\s*/i); if (m.length > 1 && /\+\s*\d|sube|cada ronda/i.test(d.work)) { start = m[0].trim(); inc = m.slice(1).join(' ').replace(/cada ronda|se sube|se añade/gi, '').replace(/\s+y\s+/g, ' · ').replace(/,\s*/g, ' · ').trim(); } }
  if (!inc) return null;
  if (!end) { const n = `${x.note || ''}`; const m = n.match(/\+\s*([^·]+)$/) || n.match(/hasta\s+(.+)/i); if (m) end = `hasta ${m[1].trim()}`; }
  inc = inc.replace(/^[,;·\s]+|[,;·\s]+$/g, '');
  inc = inc.split('·').map((q) => q.trim()).filter(Boolean).map((q) => (/^\+/.test(q) ? q : '+' + q)).join(' · '); if (end) end = end.replace(/\s+de\s+remo/i, ' remo');
  return { start: start || d.work, inc, end, endShort: end ? end.replace(/^hasta\s+/i, '').replace(/\s*(de\s+)?remo$/i, ' remo') : '' };
}

// ---------- Celebraciones: confeti, mejor marca y tarjeta para compartir ----------
const reduceMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
function confetti({ count = 140, power = 1, colors = XMAS ? ['#f8d58a', '#f2c46d', '#e2483d', '#b8242f', '#2fa36b', '#ffffff', '#fff3d6'] : ['#f8d58a', '#f2c46d', '#d9963f', '#fff3d6', '#ffffff', '#b9c6e4', '#8a5a22'], y = 0.35 } = {}) {
  if (reduceMotion()) return;
  const cv = document.createElement('canvas'); cv.className = 'cfx'; const dpr = Math.min(2, window.devicePixelRatio || 1);
  const W = innerWidth, H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; document.body.appendChild(cv);
  const ctx = cv.getContext('2d'); ctx.scale(dpr, dpr);
  const P = Array.from({ length: count }, (_, i) => { const side = i % 2 ? 1 : -1, a = (-90 + side * (20 + Math.random() * 45)) * Math.PI / 180, v = (9 + Math.random() * 9) * power;
    return { x: W / 2 + side * W * 0.18, y: H * y + 40, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: Math.random() * Math.PI, vr: (Math.random() - .5) * .4, w: 6 + Math.random() * 7, h: 9 + Math.random() * 9, c: colors[i % colors.length], s: Math.random() < .25 }; });
  const t0 = performance.now();
  const tick = (t) => { const k = (t - t0) / 1000; ctx.clearRect(0, 0, W, H);
    P.forEach((p) => { p.vy += 0.32; p.vx *= 0.985; p.vy *= 0.985; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      ctx.save(); ctx.globalAlpha = Math.max(0, 1 - Math.max(0, k - 1.8) / 0.8); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c;
      if (p.s) { ctx.beginPath(); ctx.arc(0, 0, p.w / 2, 0, 7); ctx.fill(); } else { ctx.scale(1, Math.cos(k * 8 + p.r)); ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); } ctx.restore(); });
    if (k < 2.6) requestAnimationFrame(tick); else cv.remove(); };
  requestAnimationFrame(tick);
}
function haptic(ms = 12) { try { navigator.vibrate?.(ms); } catch {} }

function celebratePB({ test, value, prev }) {
  const diff = prev != null ? Math.abs(value - prev) : null;
  const ov = document.createElement('div'); ov.className = 'pbx';
  ov.innerHTML = `<div class="pbx-card"><div class="pbx-rays"></div><div class="pbx-medal"><img src="icons/ema/i20.webp" alt=""></div>
    <div class="pbx-k">Nueva mejor marca</div><div class="pbx-t">${esc(test.name)}</div><div class="pbx-v">${esc(fmtVal(value, test.kind))}</div>
    ${diff ? `<div class="pbx-d">${test.lower_is_better ? '−' : '+'}${esc(fmtVal(diff, test.kind))} respecto a tu anterior</div>` : '<div class="pbx-d">Tu primera marca. A partir de aquí, a bajarla.</div>'}
    <div class="pbx-b"><button class="btn ghost" id="pbx-share">Compartir</button><button class="btn pbx-go" id="pbx-ok">¡Vamos!</button></div></div>`;
  document.body.appendChild(ov); requestAnimationFrame(() => ov.classList.add('in')); haptic(30);
  setTimeout(() => confetti({ count: 180, power: 1.15 }), 220); setTimeout(() => confetti({ count: 90, power: .8, y: .5 }), 900);
  const close = () => { ov.classList.remove('in'); setTimeout(() => ov.remove(), 250); };
  ov.querySelector('#pbx-ok').onclick = close; ov.addEventListener('click', (e) => { if (e.target === ov) close(); });
  ov.querySelector('#pbx-share').onclick = () => shareCard({ kind: 'pb', color: '#f5c76b', label: 'Nueva mejor marca', title: test.name, big: fmtVal(value, test.kind), sub: diff ? `${test.lower_is_better ? '−' : '+'}${fmtVal(diff, test.kind)} vs anterior` : 'Primera marca', kpis: [], lines: [], day: iso(new Date()) });
}

const BRAND_PATHS = ['M9 40 A46 46 0 0 0 9 60','M92 50 A36 36 0 1 1 20 50 A36 36 0 1 1 92 50','M56 14 V86','M56 31 A19 19 0 0 0 56 69','M70.5 39 L82 29.5','M70.5 61 L82 70.5'];
const brandMarkSvg = (cls = 'bm') => `<svg class="${cls}" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">${BRAND_PATHS.map((d) => `<path d="${d}"/>`).join('')}</svg>`;
function drawBrandMark(c, x, y, size, color = '#fff') { c.save(); c.translate(x, y); c.scale(size / 100, size / 100); c.strokeStyle = color; c.lineWidth = 7; c.lineCap = 'round'; c.lineJoin = 'round'; BRAND_PATHS.forEach((d) => c.stroke(new Path2D(d))); c.restore(); }
let brandImg = null;
function loadImg(src) { return new Promise((res) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; }); }
async function brandLogo() { if (brandImg !== null) return brandImg; brandImg = (await loadImg('/icons/brand.png')) || (await loadImg('/icons/icon-512.png')) || false; return brandImg; }

async function shareCard({ kind, color = '#f5c76b', label, title, big, sub, kpis = [], lines = [], day }) {
  const W = 1080, H = 1920, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c = cv.getContext('2d');
  const F = (w, s) => `${w} ${s}px -apple-system, "SF Pro Display", "Helvetica Neue", Inter, Arial, sans-serif`;
  // Fondo
  c.fillStyle = '#07080d'; c.fillRect(0, 0, W, H);
  { const bgi = await loadImg(`icons/ema/${kind === 'pb' ? 'story-obsidiana' : /running|rodaje|series|fartlek|tirada|carrera/i.test(label || '') ? 'story-pista' : 'story-malla'}.jpg`); if (bgi) { c.drawImage(bgi, 0, 0, W, H); c.fillStyle = 'rgba(7,8,12,.35)'; c.fillRect(0, 0, W, H); } }
  let g = c.createRadialGradient(W * .8, 260, 40, W * .8, 260, 1100); g.addColorStop(0, color + '66'); g.addColorStop(1, 'transparent'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  g = c.createRadialGradient(W * .1, H * .85, 40, W * .1, H * .85, 900); g.addColorStop(0, '#5b8cff33'); g.addColorStop(1, 'transparent'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  // Cabecera
  const name = S.me?.nick || S.me?.name || '';
  c.fillStyle = color; c.font = F(800, 40); c.letterSpacing = '6px'; c.fillText(String(label || '').toUpperCase(), 90, 330); c.letterSpacing = '0px';
  c.fillStyle = 'rgba(255,255,255,.6)'; c.font = F(600, 38); c.fillText(`${name}${name ? ' · ' : ''}${niceDate(day || iso(new Date()))}`, 90, 395);
  // Título y cifra
  c.fillStyle = '#fff'; c.font = F(900, title && title.length > 16 ? 96 : 124);
  wrap(c, title || '', 90, 540, W - 180, title && title.length > 16 ? 106 : 132, 2);
  let y = big ? 780 : 680;
  if (big) { c.font = F(900, 250); const gg = c.createLinearGradient(0, y - 220, 0, y + 20); gg.addColorStop(0, '#fff'); gg.addColorStop(1, color); c.fillStyle = gg; c.fillText(big, 80, y + 120); y += 210; }
  if (sub) { c.fillStyle = color; c.font = F(800, 52); c.fillText(sub, 90, y + 40); y += 110; }
  // KPIs
  if (kpis.length) { const w = (W - 180) / kpis.length; kpis.slice(0, 3).forEach(([v, l], i) => { const x = 90 + i * w;
    c.fillStyle = '#fff'; c.font = F(900, 92); c.fillText(String(v), x, y + 110); c.fillStyle = 'rgba(255,255,255,.5)'; c.font = F(800, 30); c.letterSpacing = '4px'; c.fillText(String(l).toUpperCase(), x, y + 160); c.letterSpacing = '0px'; });
    y += 250; }
  // Líneas (ejercicios)
  if (lines.length) { rr(c, 70, y, W - 140, Math.min(lines.length, 7) * 92 + 60, 44); c.fillStyle = 'rgba(255,255,255,.05)'; c.fill(); c.strokeStyle = 'rgba(255,255,255,.1)'; c.stroke();
    lines.slice(0, 7).forEach((l, i) => { const ly = y + 100 + i * 92; c.fillStyle = '#fff'; c.font = F(900, 52); c.fillText(l.q || '', 120, ly);
      c.font = F(600, 46); c.fillStyle = 'rgba(255,255,255,.88)'; c.fillText(clip(c, l.n || '', 560), 300, ly);
      if (l.w) { c.fillStyle = color; c.font = F(800, 38); c.textAlign = 'right'; c.fillText(l.w, W - 120, ly); c.textAlign = 'left'; } }); }
  // Sello
  const sy = H - 400;
  c.fillStyle = 'rgba(255,255,255,.08)'; c.fillRect(90, sy - 70, W - 180, 2);
  drawBrandMark(c, 84, sy - 6, 132, '#fff');
  c.fillStyle = '#fff'; c.font = F(700, 64).replace('-apple-system', 'ui-rounded, "SF Pro Rounded", "Nunito", -apple-system'); c.fillText('enmovimientoaprendo', 234, sy + 62);
  
  const blob = await new Promise((r) => cv.toBlob(r, 'image/png'));
  const file = new File([blob], `enmovimientoaprendo-${kind}-${Date.now()}.png`, { type: 'image/png' });
  try { if (navigator.canShare?.({ files: [file] })) { await navigator.share({ files: [file], title: 'EnMovimientoAprendo' }); return; } } catch (e) { if (e?.name === 'AbortError') return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); toast('Imagen descargada');
}
function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
function clip(c, t, max) { if (c.measureText(t).width <= max) return t; while (t.length > 1 && c.measureText(t + '…').width > max) t = t.slice(0, -1); return t + '…'; }
function wrap(c, t, x, y, max, lh, maxLines) { const words = String(t).split(' '); let line = '', n = 0; for (const w of words) { const test = line ? line + ' ' + w : w; if (c.measureText(test).width > max && line) { c.fillText(line, x, y + n * lh); line = w; n++; if (n >= maxLines - 1) { line = words.slice(words.indexOf(w)).join(' '); break; } } else line = test; } c.fillText(clip(c, line, max), x, y + n * lh); }
// ---------- Tarjeta para compartir (historia 1080×1920), pensada para Instagram y WhatsApp ----------
async function shareSession(bg, x) { const nf = (n, dec = 1) => Number(n).toLocaleString("es-ES", { maximumFractionDigits: dec });
  const t = stOf(x), d = x.data || {}, run = ['rodaje', 'larga', 'fartlek'].includes(x.type) && d.km > 0;
  const color = d.race || sesPB(x) ? '#f5c76b' : t.color && t.color !== '#94a3b8' ? t.color : '#f5c76b';
  const W = 1080, H = 1920, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c = cv.getContext('2d');
  const SANS = '-apple-system, "SF Pro Display", "Helvetica Neue", Inter, Arial, sans-serif', F = (w, sz) => `${w} ${sz}px ${SANS}`;
  const fit = (txt, w, max, min, maxW) => { let sz = max; c.font = F(w, sz); while (sz > min && c.measureText(txt).width > maxW) { sz -= 4; c.font = F(w, sz); } return sz; };
  const track = (px) => { try { c.letterSpacing = px; } catch {} };
  // Fondo: foto oscura + viñeta + brillo de color
  c.fillStyle = '#06070b'; c.fillRect(0, 0, W, H);
  const bgi = await loadImg(`icons/ema/${d.race || sesPB(x) ? 'story-obsidiana' : run ? 'story-pista' : 'story-malla'}.jpg`);
  if (bgi) { c.globalAlpha = .55; c.drawImage(bgi, 0, 0, W, H); c.globalAlpha = 1; }
  let g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(6,7,11,.55)'); g.addColorStop(.45, 'rgba(6,7,11,.35)'); g.addColorStop(1, 'rgba(6,7,11,.92)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  g = c.createRadialGradient(W * .82, 300, 30, W * .82, 300, 900); g.addColorStop(0, color + '55'); g.addColorStop(1, 'transparent'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const M = 84; let y = 150;
  // Cabecera: marca + fecha
  drawBrandMark(c, M - 4, y - 46, 64, '#fff');
  c.fillStyle = '#fff'; c.font = F(700, 34); c.fillText('enmovimientoaprendo', M + 76, y);
  c.fillStyle = 'rgba(255,255,255,.55)'; c.font = F(600, 32); c.textAlign = 'right'; c.fillText(parseDay(x.day).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' }).replace('.', ''), W - M, y); c.textAlign = 'left';
  // Atleta
  y = 290; const p = S.profiles.find((z) => z.id === x.user_id), nm = (p?.nick || shortName(x.user_id) || '').trim();
  const av = p?.avatar ? await loadImg(p.avatar) : null;
  c.save(); c.beginPath(); c.arc(M + 40, y, 40, 0, Math.PI * 2); c.clip(); if (av) c.drawImage(av, M, y - 40, 80, 80); else { c.fillStyle = '#2a2a33'; c.fillRect(M, y - 40, 80, 80); c.fillStyle = color; c.font = F(800, 34); c.textAlign = 'center'; c.fillText((nm[0] || '?').toUpperCase(), M + 40, y + 12); c.textAlign = 'left'; } c.restore();
  c.strokeStyle = color; c.lineWidth = 4; c.beginPath(); c.arc(M + 40, y, 42, 0, Math.PI * 2); c.stroke();
  c.fillStyle = '#fff'; c.font = F(700, 38); c.fillText(nm, M + 104, y - 4);
  c.fillStyle = color; c.font = F(800, 26); track('5px'); c.fillText(typeLabel(x, t).toUpperCase(), M + 104, y + 38); track('0px');
  // Cifra protagonista
  const pb = sesPB(x), hero = run ? (d.race || pb ? fmtVal(d.secs, 'time') : `${nf(d.km, 2)}`) : '', heroU = run ? (d.race || pb ? '' : 'km') : '';
  y = 420;
  if (pb) { c.font = F(900, 30); track('4px'); const tx = `RÉCORD ${String(pb).toUpperCase()}`, tw = c.measureText(tx).width; rr(c, M, y, tw + 96, 64, 32); c.fillStyle = color; c.fill(); const tr = await loadImg('icons/ema/i36.webp'); if (tr) c.drawImage(tr, M + 14, y + 6, 52, 52); c.fillStyle = '#1a1207'; c.fillText(tx, M + 74, y + 43); track('0px'); y += 100; }
  if (hero) { const sz = fit(hero, 900, d.race || pb ? 220 : 260, 150, W - 2 * M - (heroU ? 170 : 0)); const gg = c.createLinearGradient(0, y, 0, y + sz); gg.addColorStop(0, '#ffffff'); gg.addColorStop(1, color); c.fillStyle = gg; c.font = F(900, sz); c.fillText(hero, M - 8, y + sz * .86); if (heroU) { const hw = c.measureText(hero).width; c.fillStyle = 'rgba(255,255,255,.7)'; c.font = F(800, 80); c.fillText(heroU, M + hw + 14, y + sz * .86); } y += sz + 30; }
  // Título y lugar
  const title = bg?.querySelector('.sx-title')?.textContent || sessionTitle(x);
  if (!run || d.race || d.name) { const tsz = fit(title, 900, hero ? 76 : 120, 56, W - 2 * M); c.fillStyle = '#fff'; c.font = F(900, tsz); wrap(c, title, M, y + tsz, W - 2 * M, tsz * 1.08, 2); y += tsz * (c.measureText(title).width > W - 2 * M ? 2.2 : 1.25); }
  if (d.place) { y += 10; c.fillStyle = color; c.beginPath(); const px = M + 14, py = y + 6; c.arc(px, py, 13, Math.PI, 0); c.lineTo(px, py + 30); c.closePath(); c.fill(); c.fillStyle = '#06070b'; c.beginPath(); c.arc(px, py, 5, 0, Math.PI * 2); c.fill();
    c.fillStyle = 'rgba(255,255,255,.8)'; c.font = F(600, 38); c.fillText(d.place, M + 44, y + 28); y += 76; }
  y += 20;
  // Panel de datos
  let K = [];
  if (run) { K = [[nf(d.km, 2), 'km', 'Distancia'], [fmtVal(d.secs / d.km, 'time'), '/km', 'Ritmo'], [fmtVal(d.secs, 'time'), '', 'Tiempo']];
    const sp = (d.km / (d.secs / 3600)); if (d.elev) K.push([String(d.elev), 'm', 'Desnivel +']); else K.push([nf(sp, 1), 'km/h', 'Velocidad']); if (d.hr) K.push([String(d.hr), 'ppm', 'FC media']); if (x.rpe) K.push([String(x.rpe), '/10', 'Esfuerzo']); }
  else { K = [...(bg?.querySelectorAll('.sx-kpis > div') || [])].map((e) => [e.querySelector('b')?.dataset.v || e.querySelector('b')?.textContent || '', '', e.querySelector('span')?.textContent || '']).filter((k) => k[0] && !/^[—–-]$/.test(k[0].trim())); if (x.rpe) K.push([String(x.rpe), '/10', 'Esfuerzo']); }
  K = K.slice(0, 6);
  if (K.length) { const cols = K.length <= 4 && K.length !== 3 ? 2 : 3, rows = Math.ceil(K.length / cols), cw = (W - 2 * M) / cols, rh = 150;
    rr(c, M - 24, y, W - 2 * M + 48, rows * rh + 40, 40); c.fillStyle = 'rgba(255,255,255,.06)'; c.fill(); c.strokeStyle = 'rgba(255,255,255,.12)'; c.lineWidth = 2; c.stroke();
    K.forEach(([v, u, l], i) => { const cx = M + (i % cols) * cw + 10, cy = y + 40 + Math.floor(i / cols) * rh;
      c.fillStyle = 'rgba(255,255,255,.5)'; c.font = F(700, 26); track('3px'); c.fillText(String(l).toUpperCase(), cx, cy + 30); track('0px');
      const vs = fit(String(v), 900, 76, 40, cw - 30 - (u ? c.measureText(u).width + 20 : 0)); c.fillStyle = '#fff'; c.font = F(900, vs); c.fillText(String(v), cx, cy + 104); const vw = c.measureText(String(v)).width;
      if (u) { c.fillStyle = 'rgba(255,255,255,.6)'; c.font = F(700, 32); c.fillText(u, cx + vw + 8, cy + 104); } });
    y += rows * rh + 80; }
  // Parciales por km
  const LP = run ? runLaps(x) : null;
  if (LP && y < H - 380) { const L = LP.slice(0, 21), P = L.map((l) => l.secs / l.km), lo = Math.min(...P), hi = Math.max(...P), bw = (W - 2 * M) / L.length, ch = Math.min(320, H - 200 - y - 30);
    c.fillStyle = 'rgba(255,255,255,.5)'; c.font = F(700, 26); track('3px'); c.fillText('PARCIALES', M, y); track('0px'); y += 30;
    L.forEach((l, i) => { const pv = P[i], hgt = 40 + (hi > lo ? (hi - pv) / (hi - lo) : 1) * (ch - 90), bx = M + i * bw + 8, by = y + ch - 40 - hgt;
      rr(c, bx, by, Math.max(6, bw - 16), hgt, Math.min(14, (bw - 16) / 2)); c.fillStyle = pv === lo ? color : 'rgba(255,255,255,.22)'; c.fill();
      c.textAlign = 'center'; if (L.length <= 10 || pv === lo || pv === hi) { c.fillStyle = pv === lo ? color : 'rgba(255,255,255,.85)'; c.font = F(800, L.length > 10 ? 24 : 28); c.fillText(paceTxt(pv), bx + (bw - 16) / 2, by - 12); }
      if (L.length <= 12 || i % 2 === 0 || i === L.length - 1) { c.fillStyle = 'rgba(255,255,255,.45)'; c.font = F(700, 24); c.fillText(`${i + 1}`, bx + (bw - 16) / 2, y + ch - 4); } c.textAlign = 'left'; });
    y += ch + 30; }
  // Ejercicios (fuerza, híbrido…)
  if (!run) { const lines = [...(bg?.querySelectorAll('.rg2-h, .ssx-r, .st, .sx-b') || [])].map((r) => r.classList.contains('rg2-h') ? { h: ((r.querySelector('.rg2-t b, b')?.textContent || '') + ' · ' + (r.querySelector('.rg2-t span')?.textContent.replace(/\s*de$/, '') || r.querySelector('.rg2-x')?.textContent || '')).replace(/ · $/, ''), n: 'h' } : ({ q: (r.querySelector('.st-q, .sx-bq b, .ssx-q')?.textContent || '').trim(), n: ((r.querySelector('.st-n > span') || r.querySelector('.st-n, .sx-bn, .ssx-n'))?.textContent || r.textContent || '').trim(), w: (r.querySelector('.st-w, .sx-bw, .ssx-w')?.textContent || '').trim() })).filter((l) => l.n);
    const room = Math.floor((H - 420 - y) / 84);
    if (lines.length && room > 0) { const L = lines.slice(0, room); L.forEach((l, i) => { const ly = y + 54 + i * 84; if (l.h) { c.fillStyle = color; c.font = F(800, 28); track('4px'); c.fillText(l.h.toUpperCase(), M, ly + 4); track('0px'); return; } c.fillStyle = color; c.font = F(900, 44); c.fillText(clip(c, l.q, 170), M, ly); c.fillStyle = '#fff'; c.font = F(600, 40); c.fillText(clip(c, l.n, l.w ? 560 : 720), M + 190, ly); if (l.w) { c.fillStyle = 'rgba(255,255,255,.6)'; c.font = F(700, 34); c.textAlign = 'right'; c.fillText(l.w, W - M, ly); c.textAlign = 'left'; } c.fillStyle = 'rgba(255,255,255,.08)'; c.fillRect(M, ly + 26, W - 2 * M, 2); });
      if (lines.length > L.length) { c.fillStyle = 'rgba(255,255,255,.5)'; c.font = F(600, 32); c.fillText(`+${lines.length - L.length} más`, M, y + 54 + L.length * 84); } } }
  // Pie
  const blob = await new Promise((r) => cv.toBlob(r, 'image/png'));
  const file = new File([blob], `enmovimientoaprendo-${x.day}.png`, { type: 'image/png' });
  try { if (navigator.canShare?.({ files: [file] })) { await navigator.share({ files: [file], title: 'EnMovimientoAprendo' }); return; } } catch (e) { if (e?.name === 'AbortError') return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); toast('Imagen descargada');
}
function shareFromSummary(bg, x) { return shareSession(bg, x);
  const t = stOf(x);
  const kpis = [...bg.querySelectorAll('.sx-kpis > div')].map((d) => [d.querySelector('b')?.textContent || '', d.querySelector('span')?.textContent || '']);
  const lines = [...bg.querySelectorAll('.ssx-r, .sx-b')].map((r) => { const k = r.closest('.ssx-g')?.querySelector('.ssx-k')?.textContent.replace('×', ''); const o = r.classList.contains('sx-b') ? { q: r.querySelector('.sx-bq b')?.textContent || '', n: r.querySelector('.sx-bn')?.textContent || '', w: r.querySelector('.sx-bw')?.textContent || '' } : { q: r.querySelector('b')?.textContent || '', n: r.querySelector('span')?.textContent || '', w: r.querySelector('em')?.textContent || '' }; if (k) o.q = `${k}×${o.q}`; return o; });
  shareCard({ kind: 'entreno', color: t.color && t.color !== '#94a3b8' ? t.color : '#f5c76b', label: typeLabel(x, t), title: bg.querySelector('.sx-title')?.textContent || '', kpis, lines, day: x.day });
}

// ---------- Borrados con deshacer ----------
function deleteSession(id) {
  const keep = S.sessions; S.sessions = S.sessions.filter((z) => z.id !== id); render();
  let undone = false;
  toastAction('Sesión borrada', 'Deshacer', () => { undone = true; S.sessions = keep; render(); });
  setTimeout(async () => { if (undone) return; const { error } = await sb.from('sessions').delete().eq('id', id); if (error) { S.sessions = keep; render(); toast('No se pudo borrar'); } }, 5000);
}
function deleteTodo(id) {
  const keep = S.todos; S.todos = S.todos.filter((z) => z.id !== id); render();
  let undone = false;
  toastAction('Tarea borrada', 'Deshacer', () => { undone = true; S.todos = keep; render(); });
  setTimeout(async () => { if (undone) return; const { error } = await sb.from('todos').delete().eq('id', id); if (error) { S.todos = keep; render(); toast('No se pudo borrar'); } }, 5000);
}

// ---------- Deslizar filas (borrar / hecha) y mantener pulsado (menú rápido) ----------
(() => {
  let row = null, sx = 0, sy = 0, dx = 0, mode = null, pressT = null, fired = false;
  const reset = (r) => { r.style.transition = 'transform .25s cubic-bezier(.2,.9,.3,1)'; r.style.transform = ''; r.classList.remove('sw-del', 'sw-ok'); setTimeout(() => { r.style.transition = ''; }, 260); };
  document.addEventListener('touchstart', (e) => {
    const r = e.target.closest('[data-sw]'); if (!r || e.touches.length !== 1 || e.target.closest('input, button.td-c')) { row = null; return; }
    row = r; sx = e.touches[0].clientX; sy = e.touches[0].clientY; dx = 0; mode = null; fired = false;
    clearTimeout(pressT);
    if (r.dataset.sw === 'ses') pressT = setTimeout(() => { fired = true; r.classList.add('lp'); haptic(25); setTimeout(() => r.classList.remove('lp'), 300); openQuick(Number(r.dataset.id)); }, 460);
    r.classList.add('pressing');
  }, { passive: true });
  document.addEventListener('touchmove', (e) => {
    if (!row) return; const t = e.touches[0]; dx = t.clientX - sx; const dy = t.clientY - sy;
    if (Math.abs(dx) > 8 || Math.abs(dy) > 8) { clearTimeout(pressT); row.classList.remove('pressing'); }
    if (!mode) { if (Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.5) mode = 'h'; else if (Math.abs(dy) > 10) { mode = 'v'; } }
    if (mode === 'h') { const v = row.dataset.sw === 'todo' ? dx : Math.min(0, dx); row.style.transition = 'none'; row.style.transform = `translateX(${v}px)`;
      const del = v < -80, ok = v > 80; if (del !== row.classList.contains('sw-del') || ok !== row.classList.contains('sw-ok')) { if (del || ok) haptic(8); }
      row.classList.toggle('sw-del', del); row.classList.toggle('sw-ok', ok); }
  }, { passive: true });
  document.addEventListener('touchend', () => {
    clearTimeout(pressT); if (!row) return; const r = row; row = null; r.classList.remove('pressing');
    if (fired) { r._sup = true; return; }
    if (mode !== 'h') return; r._sup = true;
    if (dx < -80 && r.dataset.sw === 'ses') { reset(r); haptic(10); const id = Number(r.dataset.id), x = S.sessions.find((z) => z.id === id); toastAction(`¿Borrar ${x ? sessionTitle(x) : 'este entreno'}?`, 'Borrar', () => deleteSession(id)); }
    else if (dx < -80) { haptic(15); r.style.transition = 'transform .2s ease-in, opacity .2s'; r.style.transform = 'translateX(-110%)'; r.style.opacity = '0';
      setTimeout(() => { const id = Number(r.dataset.id); r.dataset.sw === 'ses' ? deleteSession(id) : deleteTodo(id); }, 190); }
    else if (dx > 80 && r.dataset.sw === 'todo') { reset(r); r.querySelector('[data-act="todo-t"]')?.click(); if (!r.querySelector('[data-act="todo-t"]')) { const t = S.todos.find((z) => z.id === Number(r.dataset.id)); if (t) { t.day = iso(new Date()); t.done = true; sb.from('todos').update({ done: true, day: t.day }).eq('id', t.id); render(); toast('Hecha ✓'); } } }
    else reset(r);
  }, { passive: true });
  document.addEventListener('click', (e) => { const r = e.target.closest('[data-sw]'); if (r && r._sup) { r._sup = false; e.preventDefault(); e.stopPropagation(); } }, true);
  document.addEventListener('contextmenu', (e) => { if (e.target.closest('[data-sw="ses"]')) e.preventDefault(); });
})();

function openQuick(id) {
  const x = S.sessions.find((z) => z.id === id); if (!x) return;
  const t = stOf(x);
  const bg = sheet(`<div class="qm"><div class="qm-h"><span class="s3d-ic">${t.icon}</span><div class="grow"><div class="qm-k">${esc(typeLabel(x, t))} · ${esc(niceDate(x.day))}</div><div class="qm-t">${esc(sessionTitle(x))}</div></div></div>
    <button class="qm-b" data-q="again">${G.timer || ''}<span>Repetir hoy</span><small>Lo añade a hoy tal cual</small></button>
    <button class="qm-b" data-q="share">${G.share}<span>Compartir</span><small>Imagen para Instagram o WhatsApp</small></button>
    <button class="qm-b" data-q="open">${G.spark || ''}<span>Ver detalle</span></button>
    <button class="qm-b red" data-q="del">${G.x}<span>Borrar</span></button></div>`);
  bg.querySelector('.sheet').classList.add('qm-sheet');
  bg.querySelectorAll('[data-q]').forEach((b) => b.onclick = async () => {
    const q = b.dataset.q; bg.remove();
    if (q === 'open') openSummary(x);
    if (q === 'share') { const s2 = openSummary(x); setTimeout(() => shareFromSummary(s2, x), 120); }
    if (q === 'del') deleteSession(x.id);
    if (q === 'again') { const { data, error } = await sb.from('sessions').insert({ user_id: S.me.id, type: x.type, day: iso(new Date()), data: x.data, note: x.note || null }).select().single();
      if (error) return toast('No se pudo añadir'); S.sessions.unshift(data); render(); haptic(20); confetti({ count: 70, power: .8 }); toast('Añadido a hoy'); }
  });
}

// ---------- Números que cuentan ----------
function countUpEls(root = document) {
  if (reduceMotion()) return;
  root.querySelectorAll('.sx-kpis b, .pbx-v, [data-cu]').forEach((el) => {
    if (el._cu) return; el._cu = 1; const txt = el.textContent.trim();
    let m = txt.match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/), fmt, to;
    if (m) { to = m[3] != null ? (+m[1]) * 3600 + (+m[2]) * 60 + (+m[3]) : (+m[1]) * 60 + (+m[2]); fmt = (v) => fmtVal(Math.round(v), 'time'); }
    else if ((m = txt.match(/^([+−-]?)(\d+(?:[.,]\d+)?)(.*)$/))) { const n = Number(m[2].replace(',', '.')); if (!(n > 0)) return; const dec = /[.,]/.test(m[2]) ? m[2].split(/[.,]/)[1].length : 0; to = n; fmt = (v) => m[1] + v.toLocaleString('es-ES', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + m[3]; }
    else return;
    const t0 = performance.now(), dur = 750;
    const step = (t) => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = k < 1 ? fmt(to * e) : txt; if (k < 1) requestAnimationFrame(step); };
    el.textContent = fmt(0); requestAnimationFrame(step);
  });
}
new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach((n) => { if (n.nodeType === 1 && (n.classList.contains('sheet-bg') || n.classList.contains('pbx'))) setTimeout(() => countUpEls(n), 30); }))).observe(document.body, { childList: true });

// ---------- Hoy: racha y próximo reto ----------
function streakDays() {
  const days = new Set((S.sessions || []).map((x) => x.day)); let d = iso(new Date()); if (!days.has(d)) d = addDays(d, -1); let n = 0;
  while (days.has(d)) { n++; d = addDays(d, -1); } return n;
}
// Un reto ya está hecho si es hoy (o antes) y ya has registrado una carrera ese día, o si empezó hace más de 4 h
function retoHecho(g) { const r = g.list[0], at = new Date(`${g.day}T${(r.hora || '09:00').slice(0, 5)}:00`);
  return (g.day <= iso(new Date()) && S.sessions.some((x) => x.user_id === S.me?.id && x.day === g.day && (x.data?.race || RUN_TYPES.includes(x.type)))) || Date.now() - at > 4 * 36e5; }
function hoyChips() {
  const out = [];
  { const fc = friendChip(); if (fc) out.push(fc); }
  const g = retoGroups().find((x) => x.list.some((r) => r.user_id === S.me?.id) && !retoHecho(x));
  if (g) { const r = g.list[0]; const at = `${g.day}T${(r.hora || '09:00').slice(0, 5)}:00`; out.push(`<button class="hc hc-reto" data-tab="retos">${li('target')}${esc(r.title)} · <b class="cd-live" data-cds="${at}">${cdShort(at)}</b></button>`); }
  return out.length ? `<div class="hcs">${out.join('')}</div>` : '';
}
function cdShort(at) { let ms = new Date(at) - Date.now(); if (ms <= 0) return '¡hoy!'; const d = Math.floor(ms / 864e5); ms -= d * 864e5; const h = Math.floor(ms / 36e5); ms -= h * 36e5; const m = Math.floor(ms / 6e4); ms -= m * 6e4; const sec = Math.floor(ms / 1000), p = (n) => String(n).padStart(2, '0'); return d > 0 ? `${d}d ${p(h)}h ${p(m)}m` : `${p(h)}:${p(m)}:${p(sec)}`; }
setInterval(() => document.querySelectorAll('[data-cds]').forEach((el) => { el.textContent = cdShort(el.dataset.cds); }), 1000);

// ---------- Logros (insignias) ----------
const BADGES = [
  { id: 'r3', img: 'b01', name: 'Racha de 3 días', desc: 'Entrena 3 días seguidos' },
  { id: 'r7', img: 'b02', name: 'Racha de 7 días', desc: 'Entrena 7 días seguidos' },
  { id: 'r30', img: 'b03', name: 'Racha de 30 días', desc: 'Entrena 30 días seguidos' },
  { id: 'pb1', img: 'b04', name: 'Primera mejor marca', desc: 'Registra tu primera marca' },
  { id: 'hx1', img: 'b05', name: 'Primer HYROX', desc: 'Completa tu primer HYROX' },
  { id: 's40', img: 'b06', name: 'Sub-40 en 10K', desc: 'Corre un 10K en menos de 40 minutos' },
  { id: 'k100', img: 'b07', name: '100 km en un mes', desc: 'Suma 100 km corriendo en un mes' },
  { id: 'reto', img: 'b08', name: 'Reto conseguido', desc: 'Registra una marca el día de uno de tus retos' },
];
function maxStreak() {
  const days = [...new Set((S.sessions || []).map((x) => x.day))].sort(); let best = 0, cur = 0, prev = null;
  for (const d of days) { cur = prev && addDays(prev, 1) === d ? cur + 1 : 1; best = Math.max(best, cur); prev = d; } return best;
}
function badges() {
  const me = S.me?.id; const mine = (S.records || []).filter((r) => r.user_id === me);
  const tn = (r) => (testById(r.test_id)?.name || '');
  const first = (arr) => arr.length ? arr.map((r) => r.day).sort()[0] : null;
  const ms = maxStreak(), cur = streakDays();
  const hx = mine.filter((r) => /hyrox/i.test(tn(r)));
  const t10 = mine.filter((r) => /^10\s?k$/i.test(tn(r).trim()) && Number(r.value) < 2400);
  const byMonth = {}; (S.sessions || []).forEach((x) => { const k = (x.day || '').slice(0, 7); byMonth[k] = (byMonth[k] || 0) + (sesKm(x) || 0); });
  const kmBest = Math.max(0, ...Object.values(byMonth)), kmNow = byMonth[iso(new Date()).slice(0, 7)] || 0;
  const retoDays = new Set((S.retosPast || []).filter((r) => r.user_id === me).map((r) => r.day));
  const retoOk = mine.filter((r) => retoDays.has(r.day));
  const fmt = (v) => v.toLocaleString('es-ES', { maximumFractionDigits: 1 });
  const res = {
    r3: [ms >= 3, `Racha actual: ${cur} ${cur === 1 ? 'día' : 'días'}`, Math.min(1, Math.max(ms, cur) / 3)],
    r7: [ms >= 7, `Mejor racha: ${ms} ${ms === 1 ? 'día' : 'días'}`, Math.min(1, ms / 7)],
    r30: [ms >= 30, `Mejor racha: ${ms} ${ms === 1 ? 'día' : 'días'}`, Math.min(1, ms / 30)],
    pb1: [mine.length > 0, first(mine), mine.length ? 1 : 0],
    hx1: [hx.length > 0, first(hx), hx.length ? 1 : 0],
    s40: [t10.length > 0, first(t10), t10.length ? 1 : 0],
    k100: [kmBest >= 100, `Este mes: ${fmt(kmNow)} km`, Math.min(1, kmBest / 100)],
    reto: [retoOk.length > 0, first(retoOk), retoOk.length ? 1 : 0],
  };
  return BADGES.map((b) => { const [ok, info, p] = res[b.id]; return { ...b, ok, info: ok && /^\d{4}-/.test(info || '') ? `Desde el ${shortDate(info)}` : ok ? 'Conseguido' : info || b.desc, p }; });
}
function viewBadges() {
  const L = badges(); const n = L.filter((b) => b.ok).length;
  return `<p class="muted" style="margin:-2px 0 16px">${n} de ${L.length} conseguidos. Se desbloquean solos con lo que registras.</p>
    <div class="bdg-g">${L.map((b) => `<button class="bdg ${b.ok ? 'ok' : ''}" data-act="badge" data-b="${b.id}"><span class="bdg-i"><img src="icons/ema/${b.img}.webp" alt="" loading="lazy"></span><b>${esc(b.name)}</b><small>${esc(b.ok ? b.info : b.info)}</small>${!b.ok && b.p > 0 && b.p < 1 ? `<i class="bdg-p"><i style="width:${Math.round(b.p * 100)}%"></i></i>` : ''}</button>`).join('')}</div>`;
}
function showBadge(b, fresh) {
  const ov = document.createElement('div'); ov.className = 'pbx';
  ov.innerHTML = `<div class="pbx-card"><div class="pbx-rays"></div><div class="bdg-big ${b.ok ? '' : 'off'}"><img src="icons/ema/${b.img}.webp" alt=""></div>
    <div class="pbx-k">${fresh ? 'Nuevo logro' : b.ok ? 'Logro conseguido' : 'Por conseguir'}</div><div class="pbx-t">${esc(b.name)}</div><div class="pbx-d" style="margin-top:8px">${esc(b.ok ? b.info : b.desc + ' · ' + b.info)}</div>
    <div class="pbx-b"><button class="btn pbx-go" id="pbx-ok">${fresh ? '¡Vamos!' : 'Cerrar'}</button></div></div>`;
  document.body.appendChild(ov); requestAnimationFrame(() => ov.classList.add('in'));
  if (b.ok) { haptic(25); if (fresh) { setTimeout(() => confetti({ count: 170, power: 1.1 }), 220); say?.(`Nuevo logro: ${b.name}`); } }
  const close = () => { ov.classList.remove('in'); setTimeout(() => ov.remove(), 250); };
  ov.querySelector('#pbx-ok').onclick = close; ov.addEventListener('click', (e) => { if (e.target === ov) close(); });
}
function checkNewBadges() {
  if (!S.me?.id) return; const key = 'ema-bdg-' + S.me.id; let seen = null; try { seen = JSON.parse(localStorage.getItem(key) || 'null'); } catch {}
  const ok = badges().filter((b) => b.ok).map((b) => b.id);
  if (seen === null) { try { localStorage.setItem(key, JSON.stringify(ok)); } catch {} return; }   // primera vez: no celebrar lo antiguo
  const nw = badges().filter((b) => b.ok && !seen.includes(b.id));
  if (nw.length && !document.querySelector('.pbx, .qd, .tm')) { showBadge(nw[0], true); try { localStorage.setItem(key, JSON.stringify([...seen, nw[0].id])); } catch {} }
}


// ---------- Calidez: saludo por la hora y frase según tu día ----------
function greetWord() { const xg = xmasGreet(); if (xg) return xg; const h = new Date().getHours(); return h < 6 ? 'Buenas noches' : h < 13 ? 'Buenos días' : h < 21 ? 'Buenas tardes' : 'Buenas noches'; }
function warmLine() {
  const today = iso(new Date()), done = (S.sessions || []).some((x) => x.day === today), st = streakDays();
  const plan = (S.plan || []).filter((i) => i.day === today && !i.done && i.kind !== 'descanso');
  const rest = (S.plan || []).some((i) => i.day === today && i.kind === 'descanso');
  const pend = (S.todos || []).filter((t) => (t.day === today || (t.day < today && !t.done)) && !t.done).length;
  if (done && st >= 3) return `Llevas <b>${st} días seguidos</b>. Esto ya es costumbre.`;
  if (done) return 'Entreno de hoy hecho. Ahora toca recuperar bien.';
  if (plan.length) return `Hoy te toca <b>${esc(plan[0].title)}</b>. Vamos a por ello.`;
  if (rest) return 'Hoy toca descanso. También es parte del plan.';
  if (st >= 2) return `Vas <b>${st} días seguidos</b>. ¿Sumamos otro?`;
  if (pend) return `Tienes <b>${pend} ${pend === 1 ? 'tarea' : 'tareas'}</b> para hoy. Una a una.`;
  const h = new Date().getHours(); return h < 13 ? 'Buen momento para moverse.' : h < 21 ? 'Aún estás a tiempo de sumar algo hoy.' : 'Descansa bien, mañana más.';
}
// Onda dorada al tocar (sutil)
document.addEventListener('pointerdown', (e) => {
  const el = e.target.closest('.btn, .duo-b, .hx-acts button, .qm-b, .ios-r, .rtc, .chip, nav button'); if (!el || reduceMotion()) return;
  const r = el.getBoundingClientRect(), d = Math.max(r.width, r.height) * 1.4, w = document.createElement('span');
  w.className = 'rip'; w.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
  if (getComputedStyle(el).position === 'static') el.style.position = 'relative'; el.style.overflow = el.style.overflow || 'hidden';
  el.appendChild(w); setTimeout(() => w.remove(), 600);
}, { passive: true });

// ---------- Pasos del iPhone (Atajos → base de datos) ----------
document.addEventListener('click', (e) => { if (e.target.closest('#st-steps')) { document.querySelectorAll('.sheet-bg').forEach((b) => b.remove()); openStepsSetup(); } });
const gnum = (n) => String(Math.round(Number(n) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
function stepsLast(uid = S.me?.id) { const L = (S.steps || []).filter((x) => x.user_id === uid).sort((a, b) => b.day.localeCompare(a.day)); return L[0] || null; }
function stepsOf(uid, day) { return (S.steps || []).find((x) => x.user_id === uid && x.day === day)?.steps ?? null; }
async function openStepsSetup() {
  const bg = sheet(`<h3>Pasos del iPhone</h3><p class="muted" style="margin-top:-4px">Un atajo del iPhone envía tus pasos a la app varias veces al día. Se configura una vez (5 minutos) y luego va solo.</p><div id="stp-body"><div class="muted small">Preparando tu código…</div></div>`);
  let token = null; try { const r = await sb.rpc('my_step_token'); token = r.data; if (r.error) throw r.error; } catch { bg.querySelector('#stp-body').innerHTML = '<div class="err">No se pudo preparar tu código. Inténtalo de nuevo.</div>'; return; }
  const url = `${SUPABASE_URL}/rest/v1/rpc/log_steps`, last = stepsLast();
  const cp = (v, l) => `<button class="stp-cp" data-cp="${esc(v)}"><span>${esc(l)}</span><b>${esc(v.length > 34 ? v.slice(0, 31) + '…' : v)}</b><i>Copiar</i></button>`;
  bg.querySelector('#stp-body').innerHTML = `
    ${last ? `<div class="stp-ok">${li('pulse')}<div><b>Conectado</b><span>Último dato: ${gnum(last.steps)} pasos · ${esc(niceDate(last.day))}</span></div></div>` : ''}
    <div class="stp-h">1 · Crea el atajo</div>
    <ol class="stp-l">
      <li>Abre <b>Atajos</b> → pestaña <b>Atajos</b> → <b>+</b>. Llámalo <b>Pasos EMA</b>.</li>
      <li>Añade <b>Buscar muestras de salud</b>: Tipo <b>Pasos</b>, filtro <b>Fecha de inicio · es hoy</b>.</li>
      <li>Añade <b>Calcular estadísticas</b> → <b>Suma</b> (de las muestras de salud).</li>
      <li>Añade <b>Formatear fecha</b>: <b>Fecha actual</b>, formato <b>Personalizado</b> → <b>yyyy-MM-dd</b>.</li>
      <li>Añade <b>Obtener contenido de URL</b> y pega la URL. Despliega y pon <b>Método: POST</b>.</li>
      <li><b>Cabeceras</b>: añade <b>apikey</b> con la clave de abajo y <b>Content-Type</b> = <b>application/json</b>.</li>
      <li><b>Cuerpo de la solicitud: JSON</b> con 3 campos:<br><b>p_token</b> (Texto) = tu código · <b>p_steps</b> (Número) = <i>Estadísticas</i> · <b>p_day</b> (Texto) = <i>Fecha formateada</i>.</li>
      <li>Dale a ▶︎ para probarlo. Debe responder <b>"ok"</b> y aquí verás «Conectado».</li>
    </ol>
    <div class="stp-cps">${cp(url, 'URL')}${cp(SUPABASE_KEY, 'apikey')}${cp('application/json', 'Content-Type')}${cp(token, 'p_token (tu código)')}${cp('yyyy-MM-dd', 'Formato de fecha')}</div>
    <div class="stp-h">2 · Que vaya solo</div>
    <ol class="stp-l">
      <li>En Atajos → <b>Automatización</b> → <b>+</b> → <b>App</b> → elige las que más abres (WhatsApp, Instagram…) → <b>Se abre</b>.</li>
      <li>Marca <b>Ejecutar inmediatamente</b>, <b>desactiva «Notificar al ejecutarse»</b> (así no molesta nada) y elige el atajo <b>Pasos EMA</b>.</li>
    </ol>
    <p class="muted small">Así se actualiza cada vez que abres esas apps con el móvil desbloqueado (con el iPhone bloqueado, Salud no deja leer los pasos). Tu código es personal: no lo compartas.</p>
    <button class="btn block ghost" id="stp-ref" style="margin-top:8px">Comprobar conexión</button>`;
  bg.querySelectorAll('[data-cp]').forEach((b) => b.onclick = async () => { try { await navigator.clipboard.writeText(b.dataset.cp); b.classList.add('ok'); b.querySelector('i').textContent = 'Copiado'; haptic(10); setTimeout(() => { b.classList.remove('ok'); b.querySelector('i').textContent = 'Copiar'; }, 1600); } catch { toast('No se pudo copiar'); } });
  bg.querySelector('#stp-ref').onclick = async () => { await loadSteps(); const l = stepsLast(); toast(l ? `Conectado · ${gnum(l.steps)} pasos (${shortDate(l.day)})` : 'Aún no ha llegado ningún dato'); if (l) { bg.remove(); render(); openStepsSetup(); } };
}
async function loadSteps() { try { const t = iso(new Date()), from = [t.slice(0, 4) + '-01-01', addDays(t, -35)].sort()[0]; const r = await sb.from('steps').select('user_id,day,steps').gte('day', from); if (!r.error) S.steps = r.data || []; } catch {} }
function stepsAvg(uid, from, to) { const L = (S.steps || []).filter((x) => x.user_id === uid && x.day >= from && x.day <= to && x.steps > 0); return L.length ? Math.round(L.reduce((q, x) => q + x.steps, 0) / L.length) : null; }
const kfmt = (n) => (n == null ? '—' : n >= 1000 ? (n / 1000).toLocaleString('es-ES', { maximumFractionDigits: 1 }) + 'k' : String(n));
function stepsCard() {
  const me = S.me?.id; if (!me || !(S.steps || []).some((x) => x.user_id === me)) return '';
  const today = iso(new Date()), d = parseDay(today), mon = addDays(today, -((d.getDay() + 6) % 7));
  const t = stepsOf(me, today) || 0, pct = Math.min(100, Math.round(t / 100));
  const w = stepsAvg(me, mon, today), m = stepsAvg(me, today.slice(0, 7) + '-01', today), y = stepsAvg(me, today.slice(0, 4) + '-01-01', today);
  return `<button class="stp-row" id="stp-open"><span class="stp-i">${li('pulse')}</span><span class="stp-m"><b>${gnum(t)}</b><small>pasos hoy</small><i class="stp-pb"><i style="width:${pct}%"></i></i></span>
    <span class="stp-av"><span><b>${kfmt(w)}</b><small>sem</small></span><span><b>${kfmt(m)}</b><small>mes</small></span><span><b>${kfmt(y)}</b><small>año</small></span></span></button>`;
}
function openSteps() {
  const me = S.me.id, today = iso(new Date()), days = Array.from({ length: 14 }, (_, i) => addDays(today, i - 13)), vals = days.map((x) => stepsOf(me, x) || 0), mx = Math.max(8000, ...vals);
  const d = parseDay(today), mon = addDays(today, -((d.getDay() + 6) % 7));
  const st = [['Esta semana', stepsAvg(me, mon, today)], ['Este mes', stepsAvg(me, today.slice(0, 7) + '-01', today)], ['Este año', stepsAvg(me, today.slice(0, 4) + '-01-01', today)]];
  const best = (S.steps || []).filter((x) => x.user_id === me).sort((a, b) => b.steps - a.steps)[0];
  const grp = [...new Set((S.steps || []).filter((x) => x.day === today).map((x) => x.user_id))].map((u) => ({ u, v: stepsOf(u, today) })).sort((a, b) => b.v - a.v);
  sheet(`<h3>Pasos</h3>
    <div class="stp-avs">${st.map(([l, v]) => `<div><b>${v == null ? '—' : gnum(v)}</b><span>${l}</span><small>media diaria</small></div>`).join('')}</div>
    <div class="stp-bars">${vals.map((v, i) => `<div class="${i === 13 ? 'on' : ''}"><i style="height:${Math.max(3, Math.round(v / mx * 100))}%"></i><span>${i % 2 ? '' : parseDay(days[i]).getDate()}</span></div>`).join('')}</div>
    ${best ? `<p class="muted small" style="margin:8px 0 0">Tu mejor día: <b style="color:var(--gold)">${gnum(best.steps)}</b> pasos · ${esc(shortDate(best.day))}</p>` : ''}
    ${grp.length > 1 ? `<div class="stp-h" style="margin-top:16px">Hoy en el grupo</div>${grp.map((g, i) => `<div class="stp-gr ${g.u === me ? 'me' : ''}"><span>${i + 1}</span><b>${esc(nameOf(g.u))}</b><em>${gnum(g.v)}</em></div>`).join('')}` : ''}
    <button class="btn block ghost" id="st-steps" style="margin-top:16px">Ajustes del atajo</button>`);
}
document.addEventListener('click', (e) => { if (e.target.closest('#stp-open')) openSteps(); });

// ---------- Próximas carreras (catálogo) ----------
const MES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const CK = { Hyrox: ['HX', 'HYROX', '#f5c76b', '#d9893a'], 'Hybrid Day': ['HD', 'Hybrid Day', '#d3b4ff', '#7c5cd6'], DEKA: ['DK', 'DEKA', '#ffd36b', '#b8860b'], 'Hybrid Race': ['HR', 'Hybrid Race', '#ffb08a', '#c2552d'], ATHX: ['AX', 'ATHX', '#c9a8ff', '#6a3fc2'], Spartan: ['SP', 'Spartan Race', '#ff8a8a', '#a3262b'], OCR: ['OCR', 'Obstáculos (OCR)', '#b8c99a', '#56662f'], CrossFit: ['CF', 'CrossFit y funcional', '#9fd8e0', '#2a6f78'], Popular: ['RUN', 'Carrera popular', '#a9bde2', '#2a3a63'], '5K': ['5K', '5K', '#9fe3c0', '#2f9e74'], '10K': ['10K', '10K', '#8fd3ff', '#2a6fa8'], '15K': ['15K', '15K', '#c3cdea', '#46557a'], 'Media maratón': ['21K', 'Media maratón', '#f2c46d', '#8a6a2a'], 'Maratón': ['42K', 'Maratón', '#ffd27a', '#a0661c'], Trail: ['TR', 'Trail', '#c9d99a', '#5d7330'], 'Triatlón': ['TRI', 'Triatlón y duatlón', '#7fe0e0', '#1f7f86'], 'San Silvestre': ['SS', 'San Silvestre', '#ff9aa8', '#b23a4a'], Ultrafondo: ['ULT', 'Ultrafondo', '#ffb08a', '#a8471f'], Ciclismo: ['CIC', 'Ciclismo', '#9fe0b8', '#2a7a4f'], Otros: ['+', 'Otras', '#9fe3c0', '#2f9e74'] };
const ck = (k) => CK[k] || CK.Otros;
const MARCAS = [['favorito', ms('star'), 'Favorita'], ['interesado', ms('bookmark'), 'Me interesa'], ['inscrito', ms('ticket'), 'Inscrito'], ['completado', ms('flag'), 'Completada'], ['descartado', ms('x'), 'Descartada']];
const mk = (e) => MARCAS.find((m) => m[0] === e);
async function loadCarreras() {
  try {
    const [r, m] = await Promise.all([sb.from('carreras').select('*').or(`day.gte.${iso(new Date())},day.is.null`).order('day', { nullsFirst: false }).order('id'), sb.from('carrera_marcas').select('*')]);
    S.carreras = r.data || []; S.marcas = m.data || [];
  } catch { S.carreras = S.carreras || []; S.marcas = S.marcas || []; }
}
const carOf = (id) => (S.carreras || []).find((z) => z.id === id);
const myMark = (c) => (S.marcas || []).find((m) => m.carrera_id === c.id && m.user_id === S.me?.id)?.estado;
const norm = (t) => (t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+20\d\d$/, '').trim();
function carRetos(c) { if (!c.day) return []; const e = c.end_day || c.day, t = norm(c.title); return (S.retos || []).filter((r) => { const u = norm(r.title); return r.day >= c.day && r.day <= e && (u === t || u.includes(t) || t.includes(u)); }); }
function carJoined(c) { return carRetos(c).some((r) => r.user_id === S.me?.id) || myMark(c) === 'inscrito'; }
function distB(c) {
  const t = `${c.distance || ''} ${c.title}`, B = new Set();
  if (c.kind === '5K' || /(^|[^\d,.])5K/.test(t)) B.add('5K'); if (c.kind === '10K' || /(^|[^\d,.])10K/.test(t)) B.add('10K'); if (c.kind === '15K' || /(^|[^\d,.])15K/.test(t)) B.add('15K');
  if (c.kind === 'Media maratón' || /21(,097)?K/.test(t)) B.add('Media maratón'); if (c.kind === 'Maratón' || /42(,195)?K/.test(t)) B.add('Maratón');
  if (c.kind === 'Ultrafondo' || /\b(5\d|6\d|1\d\d)K/.test(t)) B.add('Ultra (+42K)'); return B;
}
const SH = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
function carRange(c, long) {
  if (!c.day) return c.mes ? `${long ? 'Mes orientativo: ' : ''}${MES[c.mes - 1]}` : 'Fecha pendiente';
  const a = parseDay(c.day), b = c.end_day ? parseDay(c.end_day) : null;
  if (!long) return b ? (b.getMonth() === a.getMonth() ? `${a.getDate()}–${b.getDate()}` : `${a.getDate()} ${SH[a.getMonth()]} – ${b.getDate()} ${SH[b.getMonth()]}`) : `${a.getDate()}`;
  if (!b) return `${a.getDate()} de ${MES[a.getMonth()]} de ${a.getFullYear()}`;
  return b.getMonth() === a.getMonth() ? `Del ${a.getDate()} al ${b.getDate()} de ${MES[a.getMonth()]} de ${a.getFullYear()}` : `Del ${a.getDate()} de ${MES[a.getMonth()]} al ${b.getDate()} de ${MES[b.getMonth()]} de ${b.getFullYear()}`;
}
function carFilter(L) {
  const F = S.cf = S.cf || { k: '', pais: 'ES+AD', ciudad: '', mes: '', dist: '', marca: '' };
  return L.filter((c) => { const m = myMark(c);
    if (F.marca ? (F.marca === 'retos' ? !carJoined(c) : m !== F.marca) : m === 'descartado') return false;
    if (F.k && c.kind !== F.k) return false; if (F.pais && (F.pais === 'ES+AD' ? !['España', 'Andorra'].includes(c.country) : c.country !== F.pais)) return false; if (F.ciudad && c.city !== F.ciudad) return false;
    if (F.mes && (c.day ? parseDay(c.day).getMonth() + 1 : c.mes) !== Number(F.mes)) return false;
    if (F.dist && !distB(c).has(F.dist)) return false; return true; });
}
function cfSel(key, label, opts, all) {
  const v = S.cf[key], cur = opts.find((o) => o[0] === v);
  return `<label class="cf-p ${v ? 'on' : ''}"><span>${esc(cur ? cur[1] : label)}</span><i>▾</i><select data-cf="${key}" aria-label="${esc(label)}"><option value="">${esc(all)}</option>${opts.map((o) => `<option value="${esc(o[0])}" ${o[0] === v ? 'selected' : ''}>${esc(o[1])}</option>`).join('')}</select></label>`;
}
function carWho(c) {
  const ids = new Set([...(S.marcas || []).filter((m) => m.carrera_id === c.id && ['inscrito', 'interesado', 'favorito'].includes(m.estado)).map((m) => m.user_id), ...carRetos(c).map((r) => r.user_id)]);
  ids.delete(S.me?.id); return [...ids].map((id) => S.profiles.find((p) => p.id === id)).filter(Boolean);
}
function carCard(c) {
  const [em, lab, c1, c2] = ck(c.kind), m = myMark(c), joined = carJoined(c), who = carWho(c), pend = !c.day;
  const n = c.day ? Math.round((parseDay(c.day) - parseDay(iso(new Date()))) / 864e5) : null;
  const meta = [c.country !== 'España' ? `${c.city}, ${c.country}` : c.city, c.hora, n == null ? null : n <= 0 ? 'en curso' : n === 1 ? 'mañana' : `en ${n} días`].filter(Boolean).map(esc).join(' · ');
  const d = c.day ? parseDay(c.day) : null;
  return `<div class="car ${pend ? 'pend' : ''} ${m === 'descartado' ? 'off' : ''}" style="--c1:${c1};--c2:${c2}" data-car="${c.id}">
    <div class="car-d" ${c.day ? `data-act="car-day" data-d="${c.day}"` : ''}>${pend ? `<b class="sm">${c.mes ? SH[c.mes - 1] : '—'}</b><span>${c.mes ? 'aprox.' : 'sin fecha'}</span>` : `<b>${carRange(c)}</b><span>${SH[d.getMonth()]}</span>`}</div>
    <div class="car-b"><div class="car-k"><em class="ck-m" style="--a:${c1};--b:${c2}">${em}</em>${em === lab ? '' : esc(lab)}${c.distance && !['5K', '10K', '15K'].includes(c.distance) ? ` · ${esc(c.distance)}` : ''}${c.fecha_estado === 'provisional' ? '<u class="car-tag">Provisional</u>' : ''}${pend ? '<u class="car-tag pd">Pendiente</u>' : ''}</div>
      <b>${esc(c.title)}</b><span>${meta}</span>
      ${who.length || joined ? `<div class="car-who">${joined ? '<i class="car-in">En tus retos</i>' : ''}${who.slice(0, 4).map((p) => `<i class="car-av" title="${esc(p.name)}">${esc((p.name || '?')[0])}</i>`).join('')}${who.length ? `<small>${esc(who.map((p) => p.name.split(' ')[0]).slice(0, 2).join(' y '))}${who.length > 2 ? ` +${who.length - 2}` : ''}</small>` : ''}</div>` : ''}</div>
    <button class="car-m ${m ? 'on' : ''}" data-act="car-mark" data-id="${c.id}" aria-label="Marcar">${m ? mk(m)[1] : ms('star')}</button></div>`;
}
function viewCarreras() {
  if (!S.carreras) { loadCarreras().then(() => { if (S.retoSeg === 'car') render(); }); return '<div class="muted" style="padding:32px 0;text-align:center">Cargando carreras…</div>'; }
  const ALL = S.carreras; S.cf = S.cf || { k: '', pais: 'ES+AD', ciudad: '', mes: '', dist: '', marca: '' };
  const kinds = Object.keys(CK).filter((k) => ALL.some((c) => c.kind === k));
  const paises = [...new Set(ALL.map((c) => c.country))].sort((a, b) => (a === 'España' ? -1 : b === 'España' ? 1 : a.localeCompare(b)));
  const ciudades = [...new Set(ALL.filter((c) => !S.cf.pais || (S.cf.pais === 'ES+AD' ? ['España', 'Andorra'].includes(c.country) : c.country === S.cf.pais)).map((c) => c.city).filter(Boolean))].sort((a, b) => a.localeCompare(b));
  const list = carFilter(ALL), dated = list.filter((c) => c.day), pend = list.filter((c) => !c.day);
  const byM = {}; dated.forEach((c) => { const k = c.day.slice(0, 7); (byM[k] = byM[k] || []).push(c); });
  const pm = {}; pend.forEach((c) => { const k = c.mes || 13; (pm[k] = pm[k] || []).push(c); });
  const any = Object.entries(S.cf).some(([k, v]) => (k === 'pais' ? v !== 'ES+AD' : v));
  return `<div class="chips car-f"><button class="chip ${!S.cf.k ? 'on' : ''}" data-act="car-k" data-k="">Todas</button>${kinds.map((k) => `<button class="chip ${S.cf.k === k ? 'on' : ''}" data-act="car-k" data-k="${esc(k)}">${esc(ck(k)[1])}</button>`).join('')}</div>
    <div class="cf-row">${cfSel('pais', 'País', [['ES+AD', 'España y Andorra'], ...paises.map((x) => [x, x])], 'Todos los países')}${cfSel('ciudad', 'Ciudad', ciudades.map((x) => [x, x]), 'Todas las ciudades')}${cfSel('mes', 'Mes', MES.map((x, i) => [String(i + 1), x[0].toUpperCase() + x.slice(1)]), 'Todos los meses')}${cfSel('dist', 'Distancia', ['5K', '10K', '15K', 'Media maratón', 'Maratón', 'Ultra (+42K)'].map((x) => [x, x]), 'Todas las distancias')}${cfSel('marca', 'Mis marcas', [...MARCAS.map((x) => [x[0], `${x[2]}s`.replace('Me interesas', 'Me interesan').replace('Inscritos', 'Inscritas')]), ['retos', 'En mis retos']], 'Sin filtro')}${any ? '<button class="cf-x" data-act="car-reset">Limpiar</button>' : ''}</div>
    <div class="car-cnt"><b>${dated.length}</b> con fecha${pend.length ? ` · <b>${pend.length}</b> pendientes` : ''}</div>
    ${!list.length ? '<div class="emp-il"><img src="icons/ema/sin-retos.webp" alt=""><b>Nada con estos filtros</b><span>Prueba a quitar alguno.</span></div>' : ''}
    ${Object.keys(byM).map((k) => `<div class="hx-dl car-mh">${MES[Number(k.slice(5, 7)) - 1]} ${k.slice(0, 4)}<span>${byM[k].length}</span></div>${byM[k].map(carCard).join('')}`).join('')}
    ${pend.length ? `<button class="car-pt ${S.carPend ? 'open' : ''}" data-act="car-pend"><span><b>Pendientes de fecha</b><small>Candidatas según ediciones anteriores. No tienen día publicado todavía.</small></span><i>${pend.length} ▾</i></button>
      ${S.carPend ? Object.keys(pm).sort((a, b) => a - b).map((k) => `<div class="hx-dl car-mh">${k == 13 ? 'Sin mes orientativo' : `${MES[k - 1]} · orientativo`}<span>${pm[k].length}</span></div>${pm[k].map(carCard).join('')}`).join('') : ''}` : ''}
    <p class="muted small" style="text-align:center;margin-top:16px">Horarios en hora local de cada competición. Se revisa cada semana: confirma siempre en la web oficial antes de inscribirte.</p>`;
}
function openCarrera(id) {
  const c = carOf(id); if (!c) return; const [em, lab, c1, c2] = ck(c.kind), m = myMark(c), joined = carJoined(c);
  const who = [...new Map([...(S.marcas || []).filter((x) => x.carrera_id === c.id && x.user_id !== S.me.id).map((x) => [x.user_id, mk(x.estado)[2]]), ...carRetos(c).filter((r) => r.user_id !== S.me.id).map((r) => [r.user_id, 'En sus retos'])])].map(([u, t]) => [S.profiles.find((p) => p.id === u)?.name, t]).filter((x) => x[0]);
  const H = Array.isArray(c.horarios) ? c.horarios : [];
  const est = { publicada: ['Fecha publicada', 'ok'], provisional: ['Fecha provisional', 'pv'], pendiente: ['Fecha pendiente', 'pd'] }[c.fecha_estado] || ['', ''];
  const row = (k, v) => (v ? `<div class="cd-r"><span>${k}</span><b>${esc(v)}</b></div>` : '');
  const bg = sheet(`<div class="cd" style="--c1:${c1};--c2:${c2}">
    <div class="cd-h"><div class="cd-ic ck-big" style="--a:${c1};--b:${c2}">${em}</div><div><div class="car-k" style="margin:0">${esc(lab)}</div><h2>${esc(c.title)}</h2><div class="cd-dt">${carRange(c, true)} <u class="cd-st ${est[1]}">${est[0]}</u></div></div></div>
    <div class="cd-g">${row('Lugar', [c.city, c.country].filter(Boolean).join(', '))}${row('Sede', c.info)}${row('Zona', c.zona)}${row(['DEKA', 'Spartan', 'OCR', 'Hybrid Race', 'ATHX'].includes(c.kind) ? 'Formato' : 'Distancia', c.distance)}${row('Hora (local)', c.hora)}</div>
    ${c.note ? `<p class="cd-n">${esc(c.note)}</p>` : ''}
    ${H.length && H[0].t ? `<div class="hx-dl" style="margin:16px 2px 8px">Horarios por modalidad · hora local</div><div class="cd-t">${H.map((h) => { const d = parseDay(h.d); return `<div class="cd-tr g2"><span>${['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'][d.getDay()]} ${d.getDate()}</span><span>${esc(h.t)}</span><span>${esc(h.h || 'Pendiente')}</span></div>`; }).join('')}</div><p class="muted small" style="margin:8px 2px 0">Sujetos a cambios. Se actualizan cuando salen las tandas.</p>` : ''}${H.length && !H[0].t ? `<div class="hx-dl" style="margin:16px 2px 8px">Franjas de salida · provisionales</div><div class="cd-t"><div class="cd-tr hd"><span>Día</span><span>Open Men</span><span>Doubles Mixed</span></div>${H.map((h) => { const d = parseDay(h.d); return `<div class="cd-tr"><span>${['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'][d.getDay()]} ${d.getDate()}</span><span>${esc(h.open || '—')}</span><span>${esc(h.mixed || '—')}</span></div>`; }).join('')}</div>` : ''}
    <div class="hx-dl" style="margin:16px 2px 8px">Tu marca</div>
    <div class="cd-mk">${MARCAS.map((x) => `<button class="${m === x[0] ? 'on' : ''}" data-mk="${x[0]}"><em>${x[1]}</em>${x[2]}</button>`).join('')}</div>
    ${who.length ? `<div class="hx-dl" style="margin:16px 2px 8px">Del grupo</div><div class="cd-g">${who.map(([n, t]) => row(n, t)).join('')}</div>` : ''}
    <div class="cd-a">${c.day ? (joined ? '<span class="car-in big">Ya está en tus retos</span>' : `<button class="btn block big" data-join>+ Añadir a mis retos</button>`) : ''}${c.url ? `<button class="btn block ghost" data-web>Web oficial ›</button>` : ''}${S.me?.is_admin ? '<button class="cd-ed" data-edit>Editar fechas e información</button>' : ''}</div></div>`);
  const sh = bg.querySelector('.sheet');
  sh.querySelectorAll('[data-mk]').forEach((b) => (b.onclick = async () => { await setMark(c, m === b.dataset.mk ? null : b.dataset.mk); bg.remove(); openCarrera(id); }));
  sh.querySelector('[data-join]')?.addEventListener('click', async (e) => { await joinCarrera(id, e.currentTarget); bg.remove(); openCarrera(id); });
  sh.querySelector('[data-web]')?.addEventListener('click', () => window.open(c.url, '_blank', 'noopener'));
  sh.querySelector('[data-edit]')?.addEventListener('click', () => { bg.remove(); editCarrera(id); });
  return bg;
}
function editCarrera(id) {
  const c = carOf(id); if (!c) return;
  const f = (k, l, t = 'text') => `<label class="fld"><span>${l}</span><input name="${k}" type="${t}" value="${esc(c[k] ?? '')}"></label>`;
  const bg = sheet(`<h2>Editar carrera</h2><p class="muted small">${esc(c.title)}</p><form class="cd-f">${f('day', 'Fecha de inicio', 'date')}${f('end_day', 'Fecha de fin', 'date')}${f('hora', 'Hora local')}${f('distance', 'Distancia')}${f('info', 'Sede')}${f('url', 'Web oficial', 'url')}
    <label class="fld"><span>Estado de la fecha</span><select name="fecha_estado">${['publicada', 'provisional', 'pendiente'].map((x) => `<option ${c.fecha_estado === x ? 'selected' : ''}>${x}</option>`).join('')}</select></label>
    <button class="btn block big" type="submit">Guardar</button></form>`);
  bg.querySelector('form').onsubmit = async (e) => { e.preventDefault(); const fd = Object.fromEntries(new FormData(e.target)); Object.keys(fd).forEach((k) => { if (fd[k] === '') fd[k] = null; });
    if (fd.day && fd.fecha_estado === 'pendiente') fd.fecha_estado = 'provisional'; fd.updated_at = new Date().toISOString();
    const { error } = await sb.from('carreras').update(fd).eq('id', id); if (error) return toast('No se pudo guardar'); Object.assign(c, fd); bg.remove(); toast('Guardado'); render(); };
}
async function setMark(c, estado) {
  const me = S.me.id, prev = myMark(c); S.marcas = (S.marcas || []).filter((x) => !(x.carrera_id === c.id && x.user_id === me));
  let r;
  if (estado) { S.marcas.push({ user_id: me, carrera_id: c.id, estado }); r = await sb.from('carrera_marcas').upsert({ user_id: me, carrera_id: c.id, estado, updated_at: new Date().toISOString() }); }
  else r = await sb.from('carrera_marcas').delete().eq('user_id', me).eq('carrera_id', c.id);
  if (r.error) { if (prev) S.marcas.push({ user_id: me, carrera_id: c.id, estado: prev }); else S.marcas = S.marcas.filter((x) => !(x.carrera_id === c.id && x.user_id === me)); toast('No se pudo guardar'); render(); return; }
  haptic(12);
  if (estado === 'inscrito' && c.day && !carRetos(c).some((x) => x.user_id === me)) { await joinCarrera(c.id, null, true); return; }
  if (estado === 'descartado') toastAction(`${c.title} descartada`, 'Deshacer', () => setMark(c, prev || null));
  else toast(estado ? `${mk(estado)[2]}` : 'Marca quitada');
  render();
}
function openMarkMenu(id, anchor) {
  const c = carOf(id); if (!c) return; const m = myMark(c);
  const bg = sheet(`<h2 style="margin-bottom:4px">${esc(c.title)}</h2><p class="muted small" style="margin:0 0 12px">${carRange(c, true)}</p><div class="cd-mk col">${MARCAS.map((x) => `<button class="${m === x[0] ? 'on' : ''}" data-mk="${x[0]}"><em>${x[1]}</em>${x[2]}${x[0] === 'inscrito' && c.day ? '<small>También se añade a tus retos</small>' : ''}</button>`).join('')}${m ? '<button data-mk=""><em>○</em>Quitar marca</button>' : ''}</div>`);
  bg.querySelectorAll('[data-mk]').forEach((b) => (b.onclick = () => { bg.remove(); setMark(c, b.dataset.mk || null); }));
}
async function joinCarrera(id, el, quiet) {
  const c = carOf(id); if (!c || !c.day) return; if (el) el.disabled = true;
  const { data, error } = await sb.from('retos').insert({ user_id: S.me.id, day: c.day, hora: /^\d\d:\d\d$/.test(c.hora || '') ? c.hora : null, title: c.title, note: [c.distance, c.city].filter(Boolean).join(' · ') || null }).select().single();
  if (error) { if (el) el.disabled = false; return toast('No se pudo añadir'); }
  S.retos.push(data); S.retos.sort((a, b) => a.day.localeCompare(b.day)); haptic(20); confetti({ count: 70, power: 0.8 }); toast(`${c.title} añadida a tus retos`); render();
}
document.addEventListener('click', (e) => {
  const t = e.target.closest('[data-act^="car-"], [data-car]'); if (!t || t.closest('.sheet')) return;
  const a = t.dataset.act;
  if (a === 'car-k') { S.cf.k = t.dataset.k; render(); return; }
  if (a === 'car-reset') { S.cf = { k: '', pais: 'ES+AD', ciudad: '', mes: '', dist: '', marca: '' }; render(); return; }
  if (a === 'car-pend') { S.carPend = !S.carPend; render(); return; }
  if (a === 'car-day') { e.stopPropagation(); openCarDay(t.dataset.d); return; }
  if (a === 'car-mark') { e.stopPropagation(); openMarkMenu(Number(t.dataset.id), t); return; }
  if (!a && t.dataset.car) openCarrera(Number(t.dataset.car));
});
document.addEventListener('change', (e) => { const s = e.target.closest('select[data-cf]'); if (!s) return; S.cf[s.dataset.cf] = s.value; if (s.dataset.cf === 'pais') S.cf.ciudad = ''; render(); });

// ---------- Ritmo por kilómetro (parciales de una sesión) ----------
// Si la IA pone en «km» el número del kilómetro o la distancia acumulada (1, 2, 3, 4, 5,01), lo pasamos a distancia de cada parcial
function fixLaps(L, total) { if (!Array.isArray(L) || L.length < 2) return L; const K = L.map((l) => Number(l.km) || 0); const inc = K.every((k, i) => i === 0 || k > K[i - 1]); const sum = K.reduce((a, k) => a + k, 0), last = K[K.length - 1];
  if (inc && K[0] <= 1.05 && sum > last * 1.3 && (!total || Math.abs(last - total) < 0.3 || sum > total * 1.3)) return L.map((l, i) => { const k = Math.round((K[i] - (i ? K[i - 1] : 0)) * 1000) / 1000; return { ...l, km: k > 1 && k <= 1.05 ? 1 : k }; }); return L; }
function mergeTail(L) { if (!Array.isArray(L) || L.length < 3) return L; const last = L[L.length - 1]; if (!(Number(last.km) > 0 && Number(last.km) < 0.15)) return L; const out = L.slice(0, -1).map((l) => ({ ...l })), p = out[out.length - 1]; p.km = Math.round((Number(p.km) + Number(last.km)) * 1000) / 1000; p.secs = (Number(p.secs) || 0) + (Number(last.secs) || 0); return out; }
function runLaps(x) { const L = mergeTail(fixLaps(x?.data?.laps, Number(x?.data?.km) || 0)); return Array.isArray(L) && L.filter((l) => l.km > 0 && l.secs > 0).length >= 2 ? L.filter((l) => l.km > 0 && l.secs > 0) : null; }
const paceTxt = (s) => fmtVal(Math.round(s), 'time');
function openLaps(x) {
  const L = runLaps(x); if (!L) return; const d = x.data || {};
  const P = L.map((l) => l.secs / l.km), full = L.map((l, i) => [l, P[i], i]).filter(([l]) => l.km >= 0.5);
  const ref = full.length ? full : L.map((l, i) => [l, P[i], i]);
  const best = ref.reduce((a, b) => (b[1] < a[1] ? b : a)), worst = ref.reduce((a, b) => (b[1] > a[1] ? b : a));
  const tot = L.reduce((a, l) => a + l.secs, 0), km = L.reduce((a, l) => a + l.km, 0), avg = tot / km;
  let acc = 0, h1 = 0, k1 = 0, h2 = 0, k2 = 0; L.forEach((l) => { const mid = acc + l.km / 2; if (mid <= km / 2) { h1 += l.secs; k1 += l.km; } else { h2 += l.secs; k2 += l.km; } acc += l.km; });
  const p1 = k1 ? h1 / k1 : 0, p2 = k2 ? h2 / k2 : 0, diff = p2 - p1;
  const sd = Math.sqrt(ref.reduce((a, [, p]) => a + (p - avg) ** 2, 0) / ref.length);
  const RP = ref.map((r) => r[1]), prog = RP.length >= 4 && RP.every((p, i) => i === 0 || p <= RP[i - 1] + 2) && RP[0] - RP[RP.length - 1] >= 15;
  const reg = prog ? ['Progresivo', 'ok'] : x.type === 'fartlek' && sd >= 9 ? ['Cambios de ritmo', 'mid'] : sd < 4 ? ['Muy regular', 'ok'] : sd < 9 ? ['Regular', 'mid'] : ['Irregular', 'bad'];
  const lo = Math.min(...ref.map((r) => r[1])), hi = Math.max(...ref.map((r) => r[1]));
  const hasHr = L.some((l) => l.hr);
  let cum = 0;
  sheet(`<div class="lp">
    <div class="lp-h"><div class="sx-type">Ritmo por kilómetro</div><h2 class="cdt">${(d.km || km).toLocaleString('es-ES', { maximumFractionDigits: 2 })} km · ${fmtVal(d.secs || tot, 'time')}</h2><div class="muted">${esc(niceDate(x.day))} · media ${paceTxt(avg)}/km</div></div>
    <div class="lp-k"><div><b>${paceTxt(best[1])}</b><span>Mejor · km ${best[2] + 1}</span></div><div><b>${paceTxt(worst[1])}</b><span>Más lento · km ${worst[2] + 1}</span></div><div><b class="${reg[1]}">${reg[0]}</b><span>${prog ? `−${Math.round(RP[0] - RP[RP.length - 1])} s/km de 1.º a último` : `±${Math.round(sd)} s/km`}</span></div></div>
    <div class="lp-l">${L.map((l, i) => { cum += l.km; const p = P[i], w = l.km >= 0.5 ? 30 + 70 * (1 - (p - lo) / ((hi - lo) || 1)) : 18; const cls = i === best[2] ? 'best' : i === worst[2] && ref.length > 2 ? 'slow' : '';
      return `<div class="lp-r ${cls}" style="--d:${i * 0.05}s"><span class="lp-n">${l.km >= 0.995 && l.km <= 1.005 ? Math.round(cum) : `${l.km.toLocaleString('es-ES', { maximumFractionDigits: 2 })} km`}</span><div class="lp-bar"><i style="width:${w.toFixed(0)}%"></i></div><b>${l.km >= 0.5 ? paceTxt(p) : fmtVal(l.secs, 'time')}</b>${hasHr ? `<em>${l.hr ? l.hr + ' ppm' : ''}</em>` : ''}</div>`; }).join('')}</div>
    <div class="lp-sp ${diff < -1 ? 'lp-neg' : diff > 1 ? 'lp-pos' : ''}"><div><span>1.ª mitad</span><b>${paceTxt(p1)}</b></div><div class="lp-arr">${diff < -1 ? '↘' : diff > 1 ? '↗' : '→'}</div><div><span>2.ª mitad</span><b>${paceTxt(p2)}</b></div>
      <p>${diff < -1 ? `Split negativo: la segunda mitad fue ${Math.round(-diff)} s/km más rápida.` : diff > 1 ? `La segunda mitad fue ${Math.round(diff)} s/km más lenta.` : 'Ritmo muy parejo en las dos mitades.'}</p></div>
    ${x.user_id === S.me.id ? '<button class="cd-ed" id="lp-ed">Cambiar parciales</button>' : ''}</div>`).querySelector('#lp-ed')?.addEventListener('click', (e) => { e.target.closest('.sheet-bg').remove(); openAddLaps(x); });
}
const LAPS_PROMPT = `Eres un lector de capturas de relojes deportivos y apps (Apple Fitness/Salud, Strava, Garmin Connect, Coros, Polar, Suunto, Nike Run Club).
Extrae los PARCIALES de la carrera: cada kilómetro (o cada vuelta/lap si son vueltas) en orden.
Devuelve SOLO un JSON válido, sin texto ni markdown: {"laps":[{"km":1,"secs":258,"hr":152}]}
- km: distancia de ese tramo en kilómetros (1 para un km completo; el último puede ser parcial, p. ej. 0.01 o 0.21).
- secs: duración de ese tramo en segundos (si pone 4:26.08, son 266). Copia TODAS las filas. Si la captura solo da el ritmo (min/km), calcula secs = ritmo en segundos × km.
- hr: pulsaciones medias del tramo si aparecen; si no, omítelo.
- No inventes tramos que no se vean. Si no hay parciales en la imagen, devuelve {"laps":[]}.`;
function parseLapsText(t) {
  const out = [];
  String(t).split(/\n|;/).map((z) => z.trim()).filter(Boolean).forEach((ln) => {
    const tok = ln.replace(/km\s*\d+\s*[:·-]?/i, '').match(/\d+(?:[.,]\d+)?(?::\d{1,2}){0,2}/g) || [];
    let km = 1, tm = null, hr = null;
    for (const k of tok) { if (k.includes(':')) { if (tm == null) tm = parseVal(k, 'time'); } else if (/[.,]/.test(k) && Number(k.replace(',', '.')) < 5 && tm == null) km = Number(k.replace(',', '.')); else if (tm != null && Number(k) >= 60 && Number(k) <= 230) hr = Number(k); }
    if (tm > 0) out.push(hr ? { km, secs: tm, hr } : { km, secs: tm });
  });
  return out;
}
function openAddLaps(x) {
  const d = x.data || {}, cur = (d.laps || []).map((l) => `${l.km !== 1 ? String(l.km).replace('.', ',') + ' ' : ''}${fmtVal(l.secs, 'time')}${l.hr ? ' ' + l.hr : ''}`).join('\n');
  let laps = null;
  const bg = sheet(`<h2 class="cdt" style="margin-bottom:4px">Ritmo por kilómetro</h2><p class="muted small" style="margin:0 0 16px">${(d.km || 0).toLocaleString('es-ES', { maximumFractionDigits: 2 })} km · ${d.secs ? fmtVal(d.secs, 'time') : ''}</p>
    <label class="lp-ph"><input type="file" accept="image/*" id="lp-file" hidden><span class="lp-phi">${G.camera || '📷'}</span><span><b>Subir captura de los parciales</b><small>Del reloj, Strava, Fitness o Garmin. La IA los lee.</small></span></label>
    <div id="lp-st" class="muted small" style="min-height:18px;margin:8px 2px"></div>
    <label>O escríbelos (uno por línea: tiempo de cada km; el último puede ser «0,01 0:04»)</label>
    <textarea id="lp-txt" rows="6" placeholder="4:21&#10;4:24&#10;4:19&#10;4:27&#10;4:22&#10;0,01 0:04">${esc(cur)}</textarea>
    <div id="lp-prev"></div><div id="lp-err" class="err"></div>
    <button class="btn block big" id="lp-save" style="margin-top:12px">Guardar parciales</button>`);
  const $t = bg.querySelector('#lp-txt'), $p = bg.querySelector('#lp-prev'), $e = bg.querySelector('#lp-err'), $st = bg.querySelector('#lp-st');
  const prev = () => { laps = parseLapsText($t.value); const km = laps.reduce((a, l) => a + l.km, 0), tot = laps.reduce((a, l) => a + l.secs, 0);
    $p.innerHTML = laps.length ? `<div class="lp-pv">${laps.length} tramos · ${km.toLocaleString('es-ES', { maximumFractionDigits: 2 })} km · ${fmtVal(tot, 'time')}${d.secs && Math.abs(tot - d.secs) > 20 ? ` <span>(la sesión dice ${fmtVal(d.secs, 'time')})</span>` : ''}</div>` : ''; };
  $t.addEventListener('input', prev); prev();
  bg.querySelector('#lp-file').onchange = async (e) => {
    const f = e.target.files[0]; if (!f) return; $e.textContent = ''; const t0 = Date.now(); const tick = setInterval(() => { $st.textContent = `Leyendo la captura… ${Math.round((Date.now() - t0) / 1000)} s`; }, 400);
    try {
      const img = await new Promise((ok, ko) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ko; i.src = URL.createObjectURL(f); });
      const sc = Math.min(1, 1600 / Math.max(img.width, img.height)), c = document.createElement('canvas'); c.width = img.width * sc; c.height = img.height * sc; c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      const media = c.toDataURL('image/jpeg', 0.85).split(',')[1];
      const r = await fetch('/api/ai', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${S.session.access_token}` }, body: JSON.stringify({ prompt: LAPS_PROMPT, media, mime: 'image/jpeg' }) });
      const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.error || 'No se pudo leer la captura');
      const m = String(j.result || '').match(/\{[\s\S]*\}/); const L = m ? JSON.parse(m[0]).laps || [] : [];
      if (!L.length) throw new Error('No he encontrado parciales en esa imagen. Prueba con la pantalla de «Parciales» o «Splits».');
      $t.value = L.map((l) => `${Number(l.km) !== 1 ? String(Number(l.km)).replace('.', ',') + ' ' : ''}${fmtVal(Math.round(Number(l.secs)), 'time')}${l.hr ? ' ' + Math.round(l.hr) : ''}`).join('\n'); prev();
      clearInterval(tick); $st.textContent = 'Listo: revisa los tiempos y guarda.';
    } catch (er) { clearInterval(tick); $st.textContent = ''; $e.textContent = er.message || 'No se pudo leer la captura'; }
    e.target.value = '';
  };
  bg.querySelector('#lp-save').onclick = async () => {
    prev(); if (laps.length < 2 && $t.value.trim()) return ($e.textContent = 'Pon al menos dos tramos.');
    const b = bg.querySelector('#lp-save'); b.disabled = true;
    const nd = { ...d }; if (laps.length) nd.laps = laps; else delete nd.laps;
    const { id, created_at, ...rest } = x;
    const ins = await sb.from('sessions').insert({ ...rest, data: nd }).select().single();
    if (ins.error) { b.disabled = false; return ($e.textContent = 'No se pudo guardar.'); }
    await sb.from('sessions').delete().eq('id', x.id);
    const i = S.sessions.findIndex((z) => z.id === x.id); if (i >= 0) S.sessions[i] = ins.data; else S.sessions.unshift(ins.data);
    bg.remove(); toast(laps.length ? 'Parciales guardados' : 'Parciales quitados'); render(); if (laps.length) setTimeout(() => openLaps(ins.data), 120);
  };
}

function openCarDay(day) {
  const L = (S.carreras || []).filter((c) => c.day && c.day <= day && (c.end_day || c.day) >= day);
  const d = parseDay(day);
  const bg = sheet(`<div class="sx-type">Ese día</div><h2 class="cdt" style="margin:2px 0 16px">${['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'][d.getDay()]} ${d.getDate()} de ${MES[d.getMonth()]}</h2>
    <p class="muted small" style="margin:-8px 2px 12px">${L.length} ${L.length === 1 ? 'evento' : 'eventos'} en todo el mundo ese día</p><div class="cdd">${L.map(carCard).join('')}</div>`);
  bg.querySelectorAll('.cdd [data-car]').forEach((el) => el.addEventListener('click', (e) => { const m = e.target.closest('[data-act="car-mark"]'); bg.remove(); if (m) openMarkMenu(Number(m.dataset.id)); else openCarrera(Number(el.dataset.car)); }));
}

// ---------- Navidad: nieve y ambiente hasta el 7 de enero ----------
function xmasGreet() {
  if (!XMAS) return null; const d = new Date(), m = d.getMonth() + 1, day = d.getDate(), h = d.getHours();
  if (m === 12 && day === 24 && h >= 17) return 'Feliz Nochebuena'; if (m === 12 && day === 25) return 'Feliz Navidad';
  if (m === 12 && day === 31 && h >= 17) return 'Feliz Nochevieja'; if (m === 1 && day === 1) return 'Feliz Año Nuevo';
  if (m === 1 && day === 5 && h >= 17) return 'Feliz noche de Reyes'; if (m === 1 && day === 6) return 'Feliz Día de Reyes'; return null;
}
function xmasCount() {
  const t = new Date(); t.setHours(0, 0, 0, 0); const y = t.getMonth() === 0 ? t.getFullYear() - 1 : t.getFullYear();
  const L = [[new Date(y, 11, 24), 'Nochebuena'], [new Date(y, 11, 25), 'Navidad'], [new Date(y, 11, 31), 'Nochevieja'], [new Date(y + 1, 0, 6), 'Reyes']];
  const n = L.find(([d]) => d >= t); if (!n) return null; const k = Math.round((n[0] - t) / 864e5);
  return k === 0 ? `🎄 Hoy es ${n[1]}` : k === 1 ? `🎄 Mañana, ${n[1]}` : `🎄 ${n[1]} en ${k} días`;
}
function xmasGarland() {
  if (document.querySelector('.xm-garland')) return; const g = document.createElement('div'); g.className = 'xm-garland'; g.setAttribute('aria-hidden', 'true');
  const N = 15, W = 400, cols = ['#ff5a4e', '#f2c46d', '#3fd18a', '#fff4d6', '#ff5a4e', '#7fb6ff'];
  const pts = Array.from({ length: N }, (_, i) => { const x = 6 + (i * (W - 12)) / (N - 1), seg = (i % 5) / 4, y = 6 + Math.sin(seg * Math.PI) * 14; return [x, y]; });
  let path = `M0 4`; for (let i = 0; i < 3; i++) { const x0 = i * W / 3, x1 = (i + 1) * W / 3; path += ` Q ${(x0 + x1) / 2} 34 ${x1} 4`; }
  g.innerHTML = `<svg viewBox="0 0 ${W} 40" preserveAspectRatio="none"><path d="${path}" fill="none" stroke="rgba(30,40,30,.9)" stroke-width="1.6"/></svg>${Array.from({ length: 18 }, (_, i) => { const x = (i + 0.5) / 18, seg = (x * 3) % 1, y = (4 + 60 * seg * (1 - seg)) * 0.75; return `<i style="left:${(x * 100).toFixed(2)}%;top:${y.toFixed(1)}px;--c:${cols[i % cols.length]};--dl:${(i * 0.37 % 2.4).toFixed(2)}s"></i>`; }).join('')}`;
  document.body.appendChild(g);
}
function startSnow() {
  if (!XMAS || !snowOn() || document.getElementById('xm-snow')) return;
  const c = document.createElement('canvas'); c.id = 'xm-snow'; c.setAttribute('aria-hidden', 'true'); document.body.appendChild(c);
  const ctx = c.getContext('2d'); let W = 0, H = 0, dpr = Math.min(2, devicePixelRatio || 1), sy = scrollY, px = 0, tpx = 0;
  const fit = () => { W = innerWidth; H = innerHeight; c.width = W * dpr; c.height = H * dpr; c.style.width = W + 'px'; c.style.height = H + 'px'; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
  fit(); addEventListener('resize', fit, { passive: true });
  // tres capas de profundidad: lejos (pequeña, lenta), media y cerca (grande, desenfocada, rápida)
  const slow = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0.55 : 1;
  const layers = [{ n: 26, r: [0.8, 1.4], v: [12, 20], a: 0.45, par: 0.05, blur: 0 }, { n: 14, r: [1.4, 2.2], v: [20, 32], a: 0.6, par: 0.15, blur: 0 }, { n: 5, r: [2.6, 3.4], v: [30, 44], a: 0.5, par: 0.3, blur: 1 }];
  const rnd = (a, b) => a + Math.random() * (b - a);
  const F = []; layers.forEach((L, li) => { for (let i = 0; i < L.n; i++) F.push({ li, x: Math.random() * W, y: Math.random() * H, r: rnd(...L.r), v: rnd(...L.v), ph: Math.random() * 6.28, sw: rnd(8, 22) }); });
  const crystal = (r) => { const s = document.createElement('canvas'), k = Math.ceil(r * 4); s.width = s.height = k * 2; const g = s.getContext('2d'); g.translate(k, k); g.shadowColor = 'rgba(255,255,255,.9)'; g.shadowBlur = k * 0.35; g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineCap = 'round'; g.lineWidth = Math.max(1, k * 0.09); const R = k * 0.62; for (let i = 0; i < 6; i++) { g.rotate(Math.PI / 3); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -R); g.moveTo(0, -R * 0.55); g.lineTo(R * 0.22, -R * 0.75); g.moveTo(0, -R * 0.55); g.lineTo(-R * 0.22, -R * 0.75); g.stroke(); } return s; };
  const sprite = (r, blur) => { const s = document.createElement('canvas'), k = Math.ceil(r * 4); s.width = s.height = k * 2; const g = s.getContext('2d'), gr = g.createRadialGradient(k, k, 0, k, k, k); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(blur ? 0.25 : 0.4, 'rgba(255,255,255,.85)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, k * 2, k * 2); return s; };
  const SP = [sprite(1.4, 0), sprite(2.2, 0), crystal(3.4)];
  addEventListener('pointermove', (e) => { tpx = (e.clientX / (W || 1) - 0.5) * 2; }, { passive: true });
  let last = performance.now(), on = true, t = 0;
  const loop = (now) => {
    if (!document.getElementById('xm-snow')) return; const dt = Math.min(0.05, (now - last) / 1000); last = now; t += dt;
    if (on && !document.hidden) {
      const dy = scrollY - sy; sy = scrollY; px += (tpx - px) * 0.04; ctx.clearRect(0, 0, W, H);
      for (const f of F) { const L = layers[f.li]; f.y += f.v * slow * dt - dy * L.par; if (f.li === 2) f.rot = (f.rot || 0) + dt * 0.6; f.x += Math.sin(t * 0.8 + f.ph) * f.sw * dt * 0.6 + 6 * dt;
        if (f.y > H + 10) { f.y = -10; f.x = Math.random() * W; } if (f.y < -12) f.y = H + 8; if (f.x > W + 10) f.x = -10;
        const s = SP[f.li], k = f.r * 4 * (s.width / 2) / (layers[f.li].r[1] * 4); ctx.globalAlpha = L.a; const X = f.x + px * 10 * (f.li + 1); if (f.li === 2) { ctx.save(); ctx.translate(X, f.y); ctx.rotate(f.rot); ctx.drawImage(s, -k, -k, k * 2, k * 2); ctx.restore(); } else ctx.drawImage(s, X - k, f.y - k, k * 2, k * 2); }
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
function stopSnow() { document.getElementById('xm-snow')?.remove(); }
if (XMAS) { document.body.classList.add('xmas'); xmasGarland(); startSnow(); }
document.addEventListener('click', (e) => { if (!e.target.closest('#st-snow')) return; const on = !snowOn(); try { localStorage.setItem('ema-snow', on ? '1' : '0'); } catch {} if (on) startSnow(); else stopSnow(); const m = e.target.closest('#st-snow').querySelector('.muted'); if (m) m.textContent = on ? 'Activada' : 'Desactivada'; toast(on ? 'Nieve activada ❄️' : 'Nieve desactivada'); });

function xmasCard() {
  if (!S.me) return ''; const t = new Date(), y = t.getMonth() === 0 ? t.getFullYear() - 1 : t.getFullYear(), from = `${y}-12-01`, to = `${y + 1}-01-07`;
  const L = (S.sessions || []).filter((x) => x.user_id === S.me.id && x.day >= from && x.day <= to);
  const km = L.reduce((a, x) => a + (sesKm(x) || 0), 0), n = L.length;
  const reyes = Math.max(0, Math.round((new Date(y + 1, 0, 6) - new Date(t.getFullYear(), t.getMonth(), t.getDate())) / 864e5));
  const balls = [['#e2483d', '#7d0f1c', 18, '-1.6s'], ['#f2c46d', '#8a5a12', 50, '-0.4s'], ['#2fa36b', '#0d4a2c', 82, '-2.3s']];
  return `<div class="xmc" data-tilt="s"><div class="xmc-bg"></div>
    ${balls.map(([c1, c2, l, dl], i) => `<span class="xmb" style="--c1:${c1};--c2:${c2};left:${l}%;--len:${[26, 40, 20][i]}px;animation-delay:${dl}"><i></i></span>`).join('')}
    <div class="xmc-in"><div class="xmc-k">✨ Reto de fiestas</div><div class="xmc-t">${km ? `<b data-cu>${km.toLocaleString('es-ES', { maximumFractionDigits: 1 })}</b> km` : 'Empieza tu reto'}</div>
      <div class="xmc-s">${n ? `${n} ${n === 1 ? 'entreno' : 'entrenos'} desde el 1 de diciembre` : 'Cada entreno de estas fiestas suma aquí'}${reyes ? ` · ${reyes} ${reyes === 1 ? 'día' : 'días'} para Reyes` : ' · ¡Hoy es Reyes!'}</div></div></div>`;
}

// ---------- Entrenos de hoy de los compañeros ----------
async function loadFriends() {
  try { const from = addDays(iso(new Date()), -1); const r = await sb.from('sessions').select('*').neq('user_id', S.session.user.id).gte('day', from).order('id', { ascending: false }).limit(200); S.fses = r.data || []; } catch { S.fses = []; }
}
function friendDots(today) {
  const L = (S.fses || []).filter((x) => x.day === today); if (!L.length) return '';
  const ids = [...new Set(L.map((x) => x.user_id))].filter((id) => S.profiles.some((p) => p.id === id)).slice(0, 4);
  return `<span class="fr-dots">${ids.map((id) => { const p = S.profiles.find((z) => z.id === id); return `<button class="fr-dot" data-act="friend-day" data-u="${id}" aria-label="Ver entreno de ${esc(p.name || '')}">${esc(((p.nick && !/^el |^la /i.test(p.nick) ? p.nick : p.name) || '?').trim()[0].toUpperCase())}</button>`; }).join('')}</span>`;
}
function openFriendDay(uid) {
  const today = iso(new Date()), p = S.profiles.find((z) => z.id === uid) || {}, L = (S.fses || []).filter((x) => x.user_id === uid && x.day === today);
  const km = L.reduce((a, x) => a + (sesKm(x) || 0), 0), min = L.reduce((a, x) => a + (sesMin(x) || 0), 0);
  const bg = sheet(`<div class="fd-h"><span class="fd-av">${avatarOf(uid)}</span><div><div class="sx-type">Hoy ha entrenado</div><h2 class="cdt" style="margin:2px 0 0">${esc(p.name || '')}</h2>
    <div class="muted small">${L.length} ${L.length === 1 ? 'entreno' : 'entrenos'}${km ? ` · ${km.toLocaleString('es-ES', { maximumFractionDigits: 1 })} km` : ''}${min ? ` · ${hm(min)}` : ''}</div></div></div>
    <div class="fd-l">${L.map((x) => sesMini(x).replace('data-sw="ses"', '')).join('')}</div><p class="muted small" style="text-align:center;margin-top:12px">Toca un entreno para ver el detalle</p>`);
  bg.querySelectorAll('.fd-l [data-act="open-session"]').forEach((el) => el.addEventListener('click', (e) => { e.stopPropagation(); const x = L.find((z) => z.id === Number(el.dataset.id)); if (x) openSummary(x); }));
}
document.addEventListener('click', (e) => { const b = e.target.closest('[data-act="friend-day"]'); if (!b) return; e.stopPropagation(); haptic(10); openFriendDay(b.dataset.u); }, true);

// ---------- Una sesión con varios bloques (fuerza + híbrido + AMRAP…) ----------
function partName(pp, first) {
  const d = pp.data || {}; if (d.label) return d.label;
  if (pp.type === 'fuerza' && d.sport) return CARDIO[d.sport] || 'Cardio';
  if (pp.type === 'hibrido') return /hyrox/i.test(d.name || '') ? 'HYROX' : d.name || 'Híbrido';
  if (['rodaje', 'larga'].includes(pp.type)) return first ? 'Rodaje' : 'Carrera';
  return typeLabel({ type: pp.type, data: d }, STYPES[pp.type] || STYPES.fuerza);
}
function joinName(parts) {
  const n = parts.map((pp, i) => { let t = partName(pp, i === 0); if (pp.type === 'fuerza' && pp.data?.sport === 'bici') t = 'bici'; return t; });
  return [...new Set(n)].map((t, i) => (i === 0 || /^[A-Z0-9]{3,}/.test(t) ? t : t.toLowerCase())).join(' + ');
}
function joinSessions(L) {
  const parts = L.flatMap((x) => (x.type === 'hibrido' && Array.isArray(x.data?.parts) ? x.data.parts : [{ type: x.type, data: x.data || {}, ...(x.note ? { note: x.note } : {}), ...(x.rpe ? { rpe: x.rpe } : {}) }]));
  parts.forEach((pp, i) => { if (!pp.data.label) pp.data = { ...pp.data, label: partName(pp, i === 0) }; });
  const secs = parts.reduce((a, pp) => a + (pp.data?.secs || (pp.data?.min ? pp.data.min * 60 : 0)), 0);
  const km = parts.reduce((a, pp) => a + (pp.type === 'fuerza' ? 0 : sesKm({ type: pp.type, data: pp.data }) || 0), 0), rpe = Math.max(0, ...L.map((x) => x.rpe || 0)) || null;
  const name = joinName(parts);
  return { user_id: L[0].user_id, day: L[0].day, type: 'hibrido', rpe, note: null, data: { name, title: name, rounds: 1, blocks: [], secs: secs || null, km: km ? Math.round(km * 100) / 100 : null, parts } };
}
function nf1(n) { return Number(n).toLocaleString('es-ES', { maximumFractionDigits: 1 }); }
function nf2(n) { return Number(n).toLocaleString('es-ES', { maximumFractionDigits: 2 }); }
function ladderRows(x) {
  const L = amrapLadder(x), d = x.data || {}; if (!L || !d.rounds) return null;
  const st = String(L.start).split(/\s*[·+]\s*/).filter(Boolean).map(parseBlock), inc = String(L.inc).split(/\s*·\s*/).map((q) => parseBlock(q.replace(/^\+/, '')));
  if (!st.length || st.some((b) => b.qty == null)) return null;
  const n = d.rounds, cols = st.map((b, j) => ({ name: b.name, unit: b.unit, weight: b.weight, q0: b.qty, dq: inc[j]?.qty || 0 }));
  const rows = Array.from({ length: n }, (_, r) => cols.map((c) => c.q0 + r * c.dq));
  return { cols, rows, tot: cols.map((c, j) => rows.reduce((a, rr) => a + rr[j], 0)) };
}
function ladderHtml(LR) {
  const u = (c) => (c.unit && c.unit !== 'x' ? `<small>${c.unit}</small>` : '');
  return `<div class="lt" style="--n:${LR.cols.length}"><div class="lt-r lt-h"><span></span>${LR.cols.map((c) => `<span>${esc(c.name)}${c.weight ? `<em>${esc(c.weight)}</em>` : ''}</span>`).join('')}</div>${LR.rows.map((r, i) => `<div class="lt-r"><span class="lt-n">R${i + 1}</span>${r.map((q, j) => `<b>${fmtQty(q, '')}${u(LR.cols[j])}</b>`).join('')}</div>`).join('')}<div class="lt-r lt-t"><span class="lt-n">Total</span>${LR.tot.map((q, j) => `<b>${q.toLocaleString('es-ES')}${u(LR.cols[j])}</b>`).join('')}</div></div>`;
}
function partTotals(parts) {
  const T = {};
  const add = (name, unit, q) => { const k = name.toLowerCase() + '|' + unit; T[k] = T[k] || { name, unit, q: 0 }; T[k].q += q; };
  (parts || []).forEach((pp) => { const x = { type: pp.type, data: pp.data || {} }, LR = pp.type === 'amrap' ? ladderRows(x) : null;
    if (LR) LR.cols.forEach((c, j) => add(c.name, c.unit, LR.tot[j]));
    else if (pp.type === 'hibrido') { const GG = groupsOf(x.data.blocks); if (GG) groupTotals(GG).forEach((o) => add(o.name, o.unit, o.q)); else (x.data.blocks || []).map(parseBlock).forEach((b) => b.qty != null && add(b.name, b.unit, b.qty * (x.data.rounds || 1))); } });
  return Object.values(T);
}
function partHtml(pp, i) {
  const x = { type: pp.type, data: pp.data || {} }, d = x.data, t = STYPES[pp.type] || STYPES.fuerza;
  let body = '', meta = '';
  const rows = (bl) => bl.map(parseBlock).map((b) => `<div class="ssx-r"><b>${b.qty != null ? fmtQty(b.qty, '') : ''}${b.unit && b.unit !== 'x' ? `<small> ${b.unit}</small>` : ''}</b><span>${esc(b.name)}${b.per ? `<small class="per">${esc(b.per)}</small>` : ''}${b.weight && b.weight.length > 14 ? `<small class="wt">${esc(b.weight)}</small>` : ''}</span>${b.weight && b.weight.length <= 14 ? `<em>${esc(b.weight)}</em>` : ''}</div>`).join('');
  const RG = pp.type === 'hibrido' ? groupsOf(d.blocks) : null;
  if (pp.type === 'fuerza' && supersets(d.title)) body = `<div class="ssx">${supersets(d.title).map((g) => `<div class="ssx-g"><div class="ssx-k">${g.sets}<small>×</small></div><div class="ssx-l">${g.items.map((b) => `<div class="ssx-r"><b>${b.qty ?? ''}</b><span>${esc(b.name)}</span>${b.weight ? `<em>${esc(b.weight)}</em>` : ''}</div>`).join('')}</div></div>`).join('')}</div>`;
  else if (pp.type === 'fuerza' && d.sport) { body = `<div class="pt-kv">${d.ckm ? `<div><b>${nf2(d.ckm)}<small> km</small></b><span>distancia</span></div>` : ''}${d.secs ? `<div><b>${fmtVal(d.secs, 'time')}</b><span>tiempo</span></div>` : ''}${d.hr ? `<div><b>${d.hr}<small> ppm</small></b><span>FC media</span></div>` : ''}</div>`; meta = 'no suma km de carrera'; }
  else if (pp.type === 'hibrido') { body = `${d.format ? `<div class="pt-f">${esc(d.format)}</div>` : ''}${RG ? roundsHtml(RG) : `${(d.rounds || 1) > 1 ? `<div class="lad-t">Cada ronda <span>× ${d.rounds}</span></div>` : ''}${rows(d.blocks || [])}`}`; meta = [RG ? (RG.some((g) => g.mult > 1) ? `${RG.map((g) => g.mult).join('-')} rondas` : `${RG.length} rondas`) : (d.rounds || 1) > 1 ? `${d.rounds} rondas` : '', d.secs ? fmtVal(d.secs, 'time') : '', d.hr ? `FC ${d.hr} ppm` : '', d.km ? `${nf1(d.km)} km carrera` : ''].filter(Boolean).join(' · '); }
  else if (pp.type === 'amrap' && ladderRows(x)) { body = ladderHtml(ladderRows(x)); meta = `${d.min || ''}' · ${d.rounds} rondas`; }
  else if (pp.type === 'amrap' || pp.type === 'emom') { const sb2 = splitBlocks(d.work || ''); body = rows(sb2.blocks.length ? sb2.blocks : [d.work || '']); meta = pp.type === 'amrap' ? `AMRAP ${d.min || ''}'${d.rounds ? ` · ${d.rounds} rondas` : ''}` : `EMOM ${d.min || ''}'`; }
  else if (['rodaje', 'larga', 'fartlek'].includes(pp.type) && d.km) { const LP = runLaps(x); body = `${LP ? (() => { const P = LP.map((l) => l.secs / l.km), lo = Math.min(...P), hi = Math.max(...P); return `<button class="sx-laps pt-laps" data-pl="${i}" type="button"><div class="sx-lstrip">${LP.map((l, k) => `<i class="${P[k] === lo ? 'best' : ''}" style="--h:${Math.round(35 + 65 * (1 - (P[k] - lo) / ((hi - lo) || 1)))}%;flex:${Math.max(l.km, 0.25)}"></i>`).join('')}</div><div class="sx-lcta">Ver ritmo por kilómetro <span>›</span></div></button>`; })() : ''}<div class="pt-kv"><div><b>${nf2(d.km)}<small> km</small></b><span>distancia</span></div>${d.secs ? `<div><b>${fmtVal(d.secs, 'time')}</b><span>tiempo</span></div><div><b>${fmtVal(d.secs / d.km, 'time')}</b><span>min/km</span></div>` : ''}${d.hr ? `<div><b>${d.hr}<small> ppm</small></b><span>FC media</span></div>` : ''}</div>`; }
  else if (['rodaje', 'larga', 'fartlek', 'series'].includes(pp.type)) body = `<div class="pt-s">${esc(sessionTitle(x))}</div>`;
  else { const fb = splitBlocks(d.title || ''); body = fb.blocks.length > 1 ? rows(fb.blocks) : `<div class="pt-s">${esc(d.title || '')}</div>`; meta = d.min ? `${d.min}'` : ''; }
  return `<div class="pt" style="--c:${t.color}"><div class="pt-h"><span class="pt-n">${i + 1}</span><div class="pt-hx"><span class="pt-t">${esc(d.label || (pp.type === 'amrap' && ladderRows(x) ? 'AMRAP escalera' : partName(pp, i === 0)))}</span>${meta ? `<span class="pt-chips">${meta.split(' · ').filter(Boolean).map((m) => `<i>${esc(m)}</i>`).join('')}</span>` : ''}</div></div><div class="pt-b">${body}${pp.note ? `<div class="pt-no">${esc(pp.note)}</div>` : ''}</div></div>`;
}

function friendChip() {
  const today = iso(new Date()), L = (S.fses || []).filter((x) => x.day === today); if (!L.length) return '';
  const ids = [...new Set(L.map((x) => x.user_id))].filter((id) => S.profiles.some((p) => p.id === id)).slice(0, 4);
  if (!ids.length) return ''; const names = ids.map((id) => shortName(id));
  const txt = names.length === 1 ? `${names[0]} ha entrenado` : names.length === 2 ? `${names[0]} y ${names[1]}` : `${names[0]} y ${names.length - 1} más`;
  return `<button class="hc frc" data-act="${ids.length === 1 ? 'friend-day' : 'friend-list'}" data-u="${ids[0]}"><span class="frc-av">${ids.map((id) => `<i>${avatarOf(id)}</i>`).join('')}</span>${esc(txt)}</button>`;
}
function openFriendList() {
  const today = iso(new Date()), L = (S.fses || []).filter((x) => x.day === today), ids = [...new Set(L.map((x) => x.user_id))];
  const bg = sheet(`<div class="sx-type">Hoy han entrenado</div><h2 class="cdt" style="margin:2px 0 16px">Tu grupo</h2><div class="frl">${ids.map((id) => { const p = S.profiles.find((z) => z.id === id) || {}, M = L.filter((x) => x.user_id === id), km = M.reduce((a, x) => a + (sesKm(x) || 0), 0);
    return `<button class="frl-r" data-u="${id}"><span class="fd-av sm">${avatarOf(id)}</span><span class="grow"><b>${esc(p.name || '')}</b><small>${M.length} ${M.length === 1 ? 'entreno' : 'entrenos'}${km ? ` · ${km.toLocaleString('es-ES', { maximumFractionDigits: 1 })} km` : ''}</small></span><em>›</em></button>`; }).join('')}</div>`);
  bg.querySelectorAll('.frl-r').forEach((b) => (b.onclick = () => { bg.remove(); openFriendDay(b.dataset.u); }));
}
document.addEventListener('click', (e) => { const b = e.target.closest('[data-act="friend-list"]'); if (!b) return; e.stopPropagation(); haptic(10); openFriendList(); }, true);

// ---------- Programas de entrenamiento (p. ej. Mountain Dog) ----------
// El contenido de cada programa vive solo en la base de datos de su dueño (tabla programs), nunca en el repositorio.
S.progs = S.progs || []; S.pitems = S.pitems || [];
async function loadProgs() {
  try {
    const uid = S.session.user.id;
    const [p, i] = await Promise.all([sb.from('programs').select('*').eq('user_id', uid).order('id'), sb.from('prog_items').select('*').eq('user_id', uid).order('day').order('seq')]);
    S.progs = p.data || []; S.pitems = i.data || [];
  } catch { S.progs = []; S.pitems = []; }
}
const PG_DOW = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const pgMoved = (it) => it.day !== it.orig_day;
const pgState = (it) => it.status === 'done' ? (pgMoved(it) ? 'mdone' : 'done') : it.status === 'failed' || pgMoved(it) ? 'bad' : 'pend';
const PG_LAB = { pend: 'To do', done: 'Done', mdone: 'Moved · done', bad: 'Missed' };
const pgLabel = (it) => it.status === 'pending' && pgMoved(it) ? 'Moved' : PG_LAB[pgState(it)];
const pgOf = (it) => S.progs.find((p) => p.id === it.program_id);
function pgW(it) { const p = pgOf(it), W = p?.data?.weeks?.[it.week - 1]; return { p, W, w: W?.workouts?.[it.wi] }; }
function pgList(p) { const L = []; (p.data.weeks || []).forEach((W, k) => W.workouts.forEach((w, j) => L.push({ week: k + 1, wi: j, title: w.title }))); return L; }
function pgLayout(counts, start, wd) {
  const out = [];
  counts.forEach((n, k) => {
    const win = [0, 1, 2, 3, 4, 5, 6].map((j) => addDays(start, 7 * k + j)), dw = (d) => (parseDay(d).getDay() + 6) % 7;
    const slots = win.filter((d) => wd.includes(dw(d))), free = win.filter((d) => !wd.includes(dw(d)));
    const last = slots[slots.length - 1] || win[0];
    const extra = [...free.filter((d) => d > last), ...free.filter((d) => d < last).reverse()];
    for (let i = 0; i < n; i++) out.push(slots[i] || extra[i - slots.length] || win[6]);
  });
  return out;
}
const pgCounts = (L) => { const m = new Map(); L.forEach((w) => m.set(w.week, (m.get(w.week) || 0) + 1)); return [...m.values()]; };
function pgDays(start, wd, n) { const out = []; let d = start; for (let g = 0; out.length < n && g < 3000; g++) { const dw = (parseDay(d).getDay() + 6) % 7; if (wd.includes(dw)) out.push(d); d = addDays(d, 1); } return out; }
const pgLink = (t) => esc(t).replace(/(https?:\/\/[^\s<]+[^\s<.,;:)])/g, '<a href="$1" target="_blank" rel="noopener">$1</a>').replace(/\b(www\.[^\s<]+[^\s<.,;:)])/g, (m, u, o, s) => s[o - 1] === '/' ? m : `<a href="https://${u}" target="_blank" rel="noopener">${u}</a>`);
const pgPs = (L) => (L || []).map((t) => `<p>${pgLink(t)}</p>`).join('');
const pgDate = (d) => parseDay(d).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
function pgExText(e) { const t = (e.text || []).slice(), n = e.name || ''; if (t[0] && t[0].startsWith(n)) { const r = t[0].slice(n.length).replace(/^\s*[-–:]\s*/, ''); if (r) t[0] = r; else t.shift(); } return t; }
const pgShort = (t) => String(t || '').replace(/\s*[-–]\s*\d+\s*sets?.*$/i, '').trim();

function pgCard(it) {
  const { p } = pgW(it), st = pgState(it);
  return `<div class="pg-card pg-${st}" data-act="pg-open" data-id="${it.id}" data-pgdrag="${it.id}">
    <span class="pg-bar"></span><div class="grow"><div class="pg-k">${esc(p?.data?.short || 'Program')} · Week ${it.week}</div>
    <div class="pg-t">${esc(it.title)}</div>${it.comment ? `<div class="pg-c">${esc(it.comment)}</div>` : ''}</div>
    <span class="pg-s">${pgLabel(it)}</span><span class="pg-h" aria-hidden="true">⋮⋮</span></div>`;
}
const pgDots = (d) => S.pitems.filter((i) => i.day === d).map((i) => `<span class="dot pgd pg-${pgState(i)}"></span>`).join('');
function pgDayHtml(d, home) {
  const L = S.pitems.filter((i) => i.day === d);
  const unstarted = S.progs.filter((p) => !p.start_day);
  return `${unstarted.map((p) => `<button class="pg-start" data-act="pg-start" data-p="${p.id}"><b>${esc(p.title)}</b><span>Pick your start date and training days ›</span></button>`).join('')}
    ${L.length ? `<div class="hx-dl" style="margin:${home ? '4px' : '16px'} 2px 6px">Program</div>${L.map(pgCard).join('')}${home ? '' : '<div class="pg-tip">Hold a workout and drag it onto another day to move it.</div>'}` : ''}
    ${!home && S.progs.some((p) => p.start_day) ? `<button class="btn block ghost pg-guide" data-act="pg-prog" data-p="${S.progs.find((p) => p.start_day).id}">Program guide &amp; schedule</button>` : ''}`;
}

async function pgSave(it, patch) {
  Object.assign(it, patch);
  const { error } = await sb.from('prog_items').update(patch).eq('id', it.id);
  if (error) toast('Could not save');
  return !error;
}
// Al marcar Hecho, el entreno cuenta también como sesión del grupo (resumen semanal, calendario y ranking). Pesos y nota no se comparten.
async function pgSync(it) {
  if (it.status === 'done' && !it.session_id) {
    const { w, W } = pgW(it), names = [...(w?.exercises || []).map((e) => e.name), ...(W?.extras || []).map((x) => pgShort(x.title))].map((n) => n.replace(/[,;+]/g, ' ').trim()).filter(Boolean);
    const row = { user_id: S.me.id, day: it.day, type: 'fuerza', rpe: null, note: null, data: { title: names.join('\n') || it.title, prog: { name: `Mountain Dog · Week ${it.week} · ${pgShort(it.title)}`, item: it.id } } };
    const { data, error } = await sb.from('sessions').insert(row).select().single();
    if (!error) { S.sessions.unshift(data); S.sessions.sort((a, b) => b.day.localeCompare(a.day) || b.id - a.id); await pgSave(it, { session_id: data.id }); }
  } else if (it.status !== 'done' && it.session_id) {
    const id = it.session_id; const { error } = await sb.from('sessions').delete().eq('id', id);
    if (!error) { S.sessions = S.sessions.filter((x) => x.id !== id); await pgSave(it, { session_id: null }); }
  } else if (it.status === 'done' && it.session_id) {
    const x = S.sessions.find((z) => z.id === it.session_id); if (x && x.day !== it.day) { x.day = it.day; await sb.from('sessions').update({ day: it.day }).eq('id', x.id); }
  }
}
async function pgMove(it, d) {
  if (!d || d === it.day) return; const old = it.day;
  await pgSave(it, { day: d }); await pgSync(it); S.pitems.sort((a, b) => a.day.localeCompare(b.day) || a.seq - b.seq); render();
  toastAction(`Moved to ${pgDate(d)}`, 'Undo', async () => { await pgSave(it, { day: old }); await pgSync(it); render(); });
}

function openPgStart(p) {
  const started = !!p.start_day, items = S.pitems.filter((i) => i.program_id === p.id);
  const left = started ? items.filter((i) => i.status === 'pending').length : pgList(p).length;
  let wd = p.weekdays?.length ? p.weekdays.slice() : [0, 1, 3, 5];
  const bg = sheet(`<div class="pg-sh"><div class="pg-k">${esc(p.title)}</div><h3>${started ? 'Reschedule' : 'Start program'}</h3>
    <p class="muted small">${started ? `Your ${left} workouts not done yet are laid out again from this date. Done and missed ones stay where they are.` : `${left} workouts, in the program's order, on the days you train.`}</p>
    <label>Start date</label><input id="pg-d" type="date" value="${iso(new Date())}">
    <label>Training days</label><div class="pg-wd">${PG_DOW.map((n, k) => `<button type="button" data-k="${k}" class="${wd.includes(k) ? 'on' : ''}">${n}</button>`).join('')}</div>
    <div class="pg-sum" id="pg-sum"></div>
    <button class="btn block" id="pg-go">${started ? 'Reschedule' : 'Start program'}</button></div>`);
  const sum = () => { const d = bg.querySelector('#pg-d').value; if (!d || !wd.length) return (bg.querySelector('#pg-sum').textContent = 'Pick at least one day.');
    const L = started ? pgLayout(pgCounts(items.filter((i) => i.status === 'pending').sort((a, b) => a.seq - b.seq)), d, wd) : pgLayout(pgCounts(pgList(p)), d, wd); bg.querySelector('#pg-sum').innerHTML = `${wd.length} days a week (extra workouts in a week go on a free day of that same week) · first workout <b>${esc(pgDate(L[0]))}</b> · last <b>${esc(pgDate(L[L.length - 1]))}</b>`; };
  bg.querySelector('.pg-wd').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; const k = Number(b.dataset.k); wd = wd.includes(k) ? wd.filter((x) => x !== k) : [...wd, k].sort(); b.classList.toggle('on'); sum(); });
  bg.querySelector('#pg-d').addEventListener('change', sum); sum();
  bg.querySelector('#pg-go').onclick = async () => {
    const d = bg.querySelector('#pg-d').value; if (!d || !wd.length) return; const btn = bg.querySelector('#pg-go'); btn.disabled = true; btn.textContent = 'Saving…';
    const uid = S.session.user.id;
    if (!started) {
      const L = pgList(p), days = pgLayout(pgCounts(L), d, wd);
      const rows = L.map((w, n) => ({ user_id: uid, program_id: p.id, seq: n + 1, week: w.week, wi: w.wi, title: w.title, day: days[n], orig_day: days[n] }));
      const { data, error } = await sb.from('prog_items').insert(rows).select();
      if (error) { btn.disabled = false; btn.textContent = 'Start program'; return toast('Could not save'); }
      S.pitems.push(...data);
    } else {
      const pend = items.filter((i) => i.status === 'pending').sort((a, b) => a.seq - b.seq), days = pgLayout(pgCounts(pend), d, wd);
      const res = await Promise.all(pend.map((i, n) => sb.from('prog_items').update({ day: days[n], orig_day: days[n] }).eq('id', i.id)));
      if (res.some((r) => r.error)) toast('Some workouts could not be moved');
      pend.forEach((i, n) => { if (!res[n].error) { i.day = days[n]; i.orig_day = days[n]; } });
    }
    await sb.from('programs').update({ start_day: p.start_day || d, weekdays: wd }).eq('id', p.id); p.start_day = p.start_day || d; p.weekdays = wd;
    S.pitems.sort((a, b) => a.day.localeCompare(b.day) || a.seq - b.seq);
    const first = S.pitems.find((i) => i.program_id === p.id && i.status === 'pending');
    bg.remove(); S.tab = 'cal'; if (first) { S.selDay = first.day; S.monthRef = first.day; } render(); toast(started ? 'Rescheduled' : 'Program added to your calendar');
  };
}

function openPgItem(it) {
  const { p, W, w } = pgW(it); if (!w) return toast('Workout not found');
  const all = S.pitems.filter((i) => i.program_id === it.program_id && i.week === it.week).length;
  const wt = it.weights || {};
  const ex = (w.exercises || []).map((e, k) => `<div class="pg-ex"><div class="pg-en"><span>${k + 1}</span>${esc(e.name)}</div>${pgPs(pgExText(e))}${pgPs(e.more)}${e.goal ? `<p class="pg-goal">${pgLink(e.goal)}</p>` : ''}
    <label class="pg-wl">Weight<input class="pg-wi" data-k="${k}" value="${esc(wt[k] || '')}" placeholder="e.g. 3×10 · 60 kg" maxlength="200" autocomplete="off"></label></div>`).join('');
  const bg = sheet(`<div class="pg-sh pg-${pgState(it)}" id="pg-it">
    <div class="pg-k">${esc(p.title)} · Week ${it.week} · Workout ${it.wi + 1} of ${all}</div>
    <h3>${esc(w.title)}</h3><div class="pg-meta"><span class="pg-s">${pgLabel(it)}</span><span>${esc(pgDate(it.day))}${pgMoved(it) ? ` · planned ${esc(pgDate(it.orig_day))}` : ''}</span></div>
    <div class="pg-acts"><button data-s="done" class="${it.status === 'done' ? 'on' : ''}">${G.check} Done</button><button data-s="failed" class="${it.status === 'failed' ? 'on' : ''}">${G.x} Missed</button><button data-s="move">Move…</button></div>
    <div class="pg-mv" id="pg-mv" hidden><input type="date" id="pg-md" value="${it.day}"><button class="btn" id="pg-mgo">Move</button></div>
    ${W.title || W.note?.length ? `<details class="pg-wk"${it.wi === 0 ? ' open' : ''}><summary>${esc(W.title || 'This week')}</summary>${pgPs(W.note)}</details>` : ''}
    <div class="pg-body">${pgPs(w.intro)}${ex}</div>
    ${W.extras?.length ? `<div class="pg-xb"><div class="pg-xh">Extra block · calves &amp; abs</div>${W.extras.map((x, j) => `<div class="pg-ex"><div class="pg-en"><span>+</span>${esc(x.title)}</div>${pgPs(x.text)}<label class="pg-wl">Weight<input class="pg-wi" data-k="x${j}" value="${esc(wt['x' + j] || '')}" placeholder="e.g. 3×15 · 40 kg" maxlength="200" autocomplete="off"></label></div>`).join('')}</div>` : ''}
    <label class="pg-cl">Note <small>only you can see it</small></label><textarea id="pg-cm" rows="3" maxlength="2000" placeholder="How did it go?">${esc(it.comment || '')}</textarea>
    ${it.status !== 'pending' ? '<button class="link small pg-reset" data-s="pending">Mark as not done yet</button>' : ''}</div>`);
  let tW = null, tC = null;
  bg.addEventListener('input', (e) => {
    if (e.target.matches('.pg-wi')) { clearTimeout(tW); tW = setTimeout(() => { const o = {}; bg.querySelectorAll('.pg-wi').forEach((x) => { if (x.value.trim()) o[x.dataset.k] = x.value.trim(); }); pgSave(it, { weights: o }); }, 600); }
    if (e.target.id === 'pg-cm') { clearTimeout(tC); tC = setTimeout(() => { pgSave(it, { comment: e.target.value.trim() || null }); }, 600); }
  });
  bg.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-s]'); if (b) {
      const s = b.dataset.s; if (s === 'move') { const m = bg.querySelector('#pg-mv'); m.hidden = !m.hidden; return; }
      const ns = it.status === s ? 'pending' : s; haptic(12);
      await pgSave(it, { status: ns, done_at: ns === 'done' ? new Date().toISOString() : null }); await pgSync(it); bg.remove(); render();
      if (ns === 'done') toast(pgMoved(it) ? 'Done · moved' : 'Done 💪'); return;
    }
    if (e.target.id === 'pg-mgo') { const d = bg.querySelector('#pg-md').value; bg.remove(); S.selDay = d; await pgMove(it, d); }
  });
  bg.addEventListener('focusout', (e) => { if (e.target.matches('.pg-wi')) { clearTimeout(tW); const o = {}; bg.querySelectorAll('.pg-wi').forEach((x) => { if (x.value.trim()) o[x.dataset.k] = x.value.trim(); }); pgSave(it, { weights: o }); } if (e.target.id === 'pg-cm') { clearTimeout(tC); pgSave(it, { comment: e.target.value.trim() || null }); } });
}

function openPgProg(p) {
  const L = S.pitems.filter((i) => i.program_id === p.id).sort((a, b) => a.seq - b.seq);
  const n = (s) => L.filter((i) => pgState(i) === s).length;
  const D = p.data;
  sheet(`<div class="pg-sh"><div class="pg-k">${esc(D.source || 'Program')}</div><h3>${esc(p.title)}</h3>
    <div class="pg-prog"><span class="pg-done">${n('done') + n('mdone')} done</span><span class="pg-bad">${n('bad')} missed</span><span>${L.length} total</span></div>
    <button class="btn block ghost" data-act="pg-start" data-p="${p.id}">Reschedule from a date…</button>
    <details class="pg-wk"><summary>How the program works</summary>${pgPs(D.intro)}</details>
    ${(D.weeks || []).map((W, k) => `<details class="pg-wk"><summary>${esc(W.title || 'Week ' + (k + 1))}</summary>${L.filter((i) => i.week === k + 1).map((i) => `<button class="pg-row pg-${pgState(i)}" data-act="pg-open" data-id="${i.id}"><i></i><span>${esc(pgShort(i.title))}</span><em>${esc(pgDate(i.day))}</em></button>`).join('')}</details>`).join('')}
    ${D.optional?.length ? `<details class="pg-wk"><summary>Optional / pump days</summary>${pgPs(D.optional)}</details>` : ''}</div>`);
}

document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-act^="pg-"]'); if (!b) return;
  if (pgDrag.justDropped) { pgDrag.justDropped = false; e.preventDefault(); e.stopPropagation(); return; }
  e.stopPropagation(); haptic(8);
  const a = b.dataset.act;
  if (a === 'pg-open') { const it = S.pitems.find((i) => i.id === Number(b.dataset.id)); if (it) { b.closest('.sheet-bg')?.remove(); openPgItem(it); } }
  if (a === 'pg-start' || a === 'pg-prog') { const p = S.progs.find((x) => x.id === Number(b.dataset.p)); if (!p) return; b.closest('.sheet-bg')?.remove(); (a === 'pg-start' ? openPgStart : openPgProg)(p); }
}, true);

// Mantener pulsado un entreno del programa y arrastrarlo a otro día del calendario
const pgDrag = { t: null, on: false, it: null, ghost: null, over: null, x0: 0, y0: 0, justDropped: false };
document.addEventListener('pointerdown', (e) => {
  const c = e.target.closest('[data-pgdrag]'); if (!c || !document.querySelector('.month, .week') || c.closest('.sheet-bg')) return;
  pgDrag.it = S.pitems.find((i) => i.id === Number(c.dataset.pgdrag)); pgDrag.x0 = e.clientX; pgDrag.y0 = e.clientY;
  clearTimeout(pgDrag.t); pgDrag.t = setTimeout(() => {
    pgDrag.on = true; haptic(18); const r = c.getBoundingClientRect();
    const g = c.cloneNode(true); g.className += ' pg-ghost'; document.body.appendChild(g);
    pgDrag.ghost = g; pgDrag.dx = 120; pgDrag.dy = g.offsetHeight + 18; pgAt(pgDrag.x0, pgDrag.y0); c.classList.add('pg-lift'); document.body.classList.add('pg-dragging');
  }, 380);
});
function pgAt(x, y) {
  pgDrag.ghost.style.left = x - pgDrag.dx + 'px'; pgDrag.ghost.style.top = y - pgDrag.dy + 'px';
  pgDrag.ghost.style.visibility = 'hidden'; const el = document.elementFromPoint(x, y)?.closest('[data-act="day"][data-d]'); pgDrag.ghost.style.visibility = '';
  if (pgDrag.over !== el) { pgDrag.over?.classList.remove('pg-over'); el?.classList.add('pg-over'); pgDrag.over = el; if (el) haptic(5); }
}
document.addEventListener('pointermove', (e) => {
  if (!pgDrag.on) { if (pgDrag.t && Math.hypot(e.clientX - pgDrag.x0, e.clientY - pgDrag.y0) > 8) { clearTimeout(pgDrag.t); pgDrag.t = null; } return; }
  if (e.pointerType !== 'touch') pgAt(e.clientX, e.clientY);
});
document.addEventListener('touchmove', (e) => { if (!pgDrag.on) return; if (e.cancelable) e.preventDefault(); const t = e.touches[0]; if (t) pgAt(t.clientX, t.clientY); }, { passive: false });
const pgEnd = (cancel) => {
  clearTimeout(pgDrag.t); pgDrag.t = null; if (!pgDrag.on) return;
  const d = !cancel && pgDrag.over?.dataset.d, it = pgDrag.it;
  pgDrag.ghost?.remove(); pgDrag.over?.classList.remove('pg-over'); document.querySelectorAll('.pg-lift').forEach((x) => x.classList.remove('pg-lift')); document.body.classList.remove('pg-dragging');
  pgDrag.on = false; pgDrag.over = null; pgDrag.ghost = null; pgDrag.justDropped = true; setTimeout(() => (pgDrag.justDropped = false), 400);
  if (d && it && d !== it.day) { S.selDay = d; pgMove(it, d); }
};
document.addEventListener('pointerup', (e) => { if (e.pointerType !== 'touch' || !pgDrag.on) pgEnd(false); });
document.addEventListener('touchend', () => { if (pgDrag.on) pgEnd(false); });
document.addEventListener('pointercancel', () => { if (!pgDrag.on) { clearTimeout(pgDrag.t); pgDrag.t = null; } });
document.addEventListener('contextmenu', (e) => { if (e.target.closest('[data-pgdrag]')) e.preventDefault(); });

// ======================================================================
// Idioma (castellano / inglés) por usuario
// ======================================================================
const LANG = (() => { try { const l = localStorage.getItem('ema-lang'); if (l) return l; } catch {} return 'es'; })();
const EN = {"Hoy": "Today", "Agenda": "Calendar", "Entrenos": "Workouts", "Rendimiento": "Performance", "Retos": "Challenges", "Todo": "All", "Ajustes": "Settings", "Ayer": "Yesterday", "Mañana": "Tomorrow", "hoy": "today", "ayer": "yesterday", "hace": "", "días": "days", "día": "day", "+ Añadir entreno este día": "+ Add workout on this day", "+ Añadir reto": "+ Add challenge", "+ Añadir ritmos por km": "+ Add pace per km", "+ Añadir ruta en el mapa": "+ Add route on the map", "Añadir ruta en el mapa": "Add route on the map", "+ Marca": "+ Result", "+ Otra prueba…": "+ Another test…", "+ Registrar sesión": "+ Log session", "+1 ronda": "+1 round", ". Esto ya es costumbre.": ". This is a habit now.", ". No se duplica lo que ya tengas.": ". Nothing you already have gets duplicated.", "1 suave · 10 al límite": "1 easy · 10 all-out", "15–45 min con IA": "15–45 min with AI", "Activada": "On", "Apodo en el ranking": "Nickname in the ranking", "Añadir": "Add", "Añadir tarea…": "Add a task…", "Benchmarks míticos": "Legendary benchmarks", "Bienvenido a EnMovimientoAprendo": "Welcome to EnMovimientoAprendo", "Borrar": "Delete", "Box completo": "Full box", "Box o gimnasio": "Box or gym", "Cada 4 minutos": "Every 4 minutes", "Cada ronda": "Each round", "Cargar planes": "Load plans", "Carrera": "Running", "Cerrar": "Close", "Ciudad": "City", "Comparar": "Compare", "Compartir": "Share", "Completadas": "Completed", "Conectar ›": "Connect ›", "Copiar instrucciones para la IA": "Copy instructions for the AI", "Corregir con IA": "Fix with AI", "Crear": "Create", "Crear entreno": "Create workout", "Crear mi entreno": "Create my workout", "Cronómetro": "Timer", "Del grupo": "From the group", "Desapuntarme de este reto": "Leave this challenge", "Descanso": "Rest", "Descartadas": "Dismissed", "Después": "Later", "Detalles (opcional)": "Details (optional)", "Distancia": "Distance", "Distancia (km)": "Distance (km)", "Editar": "Edit", "El grupo ve mis entrenos": "The group sees my workouts", "Elegir archivo CSV": "Choose CSV file", "Empezar": "Get started", "En mis retos": "In my challenges", "En total:": "In total:", "Encontrado en tus entrenos": "Found in your workouts", "Entendido": "Got it", "Entreno": "Workout", "Enviar": "Send", "Esfuerzo": "Effort", "Esta carrera no tiene parciales": "This race has no splits", "Esta semana": "This week", "Estaciones": "Stations", "Exportar mis datos": "Export my data", "Favoritas": "Favourites", "Fecha": "Date", "Fecha de nacimiento": "Date of birth", "Flexiones": "Push-ups", "Fuerza": "Strength", "Fuerza / Otro": "Strength / Other", "GIRAR": "SPIN", "Gimnasio básico": "Basic gym", "Graba un audio contando lo que has hecho o sube una captura (Strava, reloj, resultados, pizarra del box…).": "Record a voice note about what you did or upload a screenshot (Strava, watch, results, box whiteboard…).", "Grabar audio": "Record audio", "Grupo": "Group", "Guardar": "Save", "Guardar cambios": "Save changes", "Guardar reto": "Save challenge", "Guardar sesión": "Save session", "Género": "Gender", "Hacia dónde vas. Cada día cuenta.": "Where you're heading. Every day counts.", "Has ido al límite. Así se construye un atleta.": "You went all-out. That's how athletes are built.", "Hecha": "Done", "Hecho": "Done", "Historial": "History", "Hombre": "Man", "Mujer": "Woman", "Hora (opcional)": "Time (optional)", "Horarios en hora local de cada competición. Se revisa cada semana: confirma siempre en la web oficial antes de inscribirte.": "Times are local to each event. Checked every week: always confirm on the official website before signing up.", "Héroes": "Heroes", "Híbrido": "Hybrid", "IA": "AI", "Idioma": "Language", "Importar actividades": "Import activities", "Importar actividades (Strava o CSV)": "Import activities (Strava or CSV)", "Importar marcas (CSV)": "Import results (CSV)", "Inscritas": "Registered", "Juntar con otros entrenos de este día": "Merge with other workouts from this day", "Kilos (más es mejor)": "Kilos (more is better)", "Kilómetros de base. Así se construye la forma.": "Base kilometres. That's how fitness is built.", "La mejor marca de cada uno. Que empiece el pique.": "Everyone's best result. Let the rivalry begin.", "Listo": "Done", "Llevas": "You're on", "Maratón": "Marathon", "Media maratón": "Half marathon", "Marcas, ranking, retos y reacciones. Cada entreno suma a tu semana y a la del grupo.": "Results, ranking, challenges and reactions. Every workout adds to your week and the group's.", "Material": "Equipment", "Me apunto": "I'm in", "Me interesan": "Interested", "Medio Cooper": "Half Cooper", "Mejor marca:": "Best result:", "Mejores tiempos": "Best times", "Mes": "Month", "Semana": "Week", "Metros (más es mejor)": "Metres (more is better)", "Milla": "Mile", "Mis marcas": "My results", "Mis marcas salen en el ranking": "My results appear in the ranking", "Mis retos": "My challenges", "Mis tareas de hoy": "My tasks today", "Modo Run al abrir": "Open in Run mode", "Máx. dominadas": "Max pull-ups", "Nada con estos filtros": "Nothing with these filters", "Nada planificado este día.": "Nothing planned on this day.", "Nieve navideña": "Christmas snow", "Nombre": "Name", "Nombre de la prueba": "Test name", "Nota (opcional)": "Note (optional)", "Nueva marca": "New result", "Nueva mejor marca": "New personal best", "Nuevo entreno": "New workout", "Nuevo reto": "New challenge", "Nuevo logro": "New achievement", "O pegar respuesta de ChatGPT/Claude": "Or paste a ChatGPT/Claude answer", "Objetivo": "Goal", "Opcional": "Optional", "Otra ↻": "Another ↻", "Otros": "Others", "Para que cuenten como una sola sesión": "So they count as one session", "Parciales ›": "Splits ›", "Pasos del iPhone": "iPhone steps", "País": "Country", "Pica a tu grupo": "Challenge your group", "Por tiempo": "For time", "Predicción de marcas": "Result predictions", "Prueba": "Test", "Prueba a quitar alguno.": "Try removing one.", "Próximas carreras": "Upcoming races", "Próximas citas": "Coming up", "Pulsa «Registrar», cuenta lo que has hecho por voz o sube una captura del reloj o de Strava. La IA lo ordena por ti.": "Tap “Log”, say what you did or upload a screenshot from your watch or Strava. The AI sorts it out for you.", "Quitarme": "Remove me", "Qué toca": "What's on", "Racha": "Streak", "Recuperación 2 min": "2 min recovery", "Registra en segundos": "Log it in seconds", "Registrar": "Log", "Registrar con IA": "Log with AI", "Registrar sesión": "Log session", "Reiniciar": "Reset", "Remo": "Row", "Repeticiones (más es mejor)": "Reps (more is better)", "Responde a tu grupo…": "Reply to your group…", "Escribe un comentario…": "Write a comment…", "Resultado": "Result", "Revisar": "Review", "Rodaje": "Easy run", "Ruleta": "Roulette", "Ruleta de benchmarks": "Benchmark roulette", "Saltar": "Skip", "Se mide en": "Measured in", "Sentadillas": "Squats", "Serie a serie": "Rep by rep", "Series": "Intervals", "Series, ritmos, estaciones…": "Intervals, paces, stations…", "Sesiones": "Sessions", "Sesión exigente y bien resuelta.": "Tough session, well executed.", "Si es tu mejor marca, se destacará sola.": "If it's your best, it'll be highlighted automatically.", "Sigue así, va cogiendo forma.": "Keep going, it's taking shape.", "Siguiente": "Next", "Sin filtro": "No filter", "Sin material": "No equipment", "Sin sesiones este día.": "No sessions on this day.", "Sorpréndeme": "Surprise me", "Sube el": "Upload the", "Subir foto": "Upload photo", "Tarea": "Task", "Tareas": "Tasks", "Te toca hoy": "Today's plan", "Terminar": "Finish", "Test de récord": "Record test", "Tiempo": "Time", "Tiempo (menos es mejor)": "Time (less is better)", "Tiempo entrenando": "Time training", "Tipo": "Type", "Tirada larga": "Long run", "Todas": "All", "Todas las ciudades": "All cities", "Todas las distancias": "All distances", "Todos los meses": "All months", "Todos los países": "All countries", "Tu diario de entrenos y el de tu grupo: carreras, HYROX, fuerza y todo lo que hagas.": "Your training log and your group's: runs, HYROX, strength and everything you do.", "Tu mejor sesión": "Your best session", "Tu nombre": "Your name", "Tu semana": "Your week", "Mi semana": "My week", "en 5 pantallas": "in 5 screens", "Tú": "You", "Un día más sumando. Sigue así.": "One more day in the bank. Keep it up.", "Ver en Agenda": "See in Calendar", "Ver historial ›": "See history ›", "Volumen": "Volume", "Voz": "Voice", "WOD CrossFit": "CrossFit WOD", "Zancadas": "Lunges", "Esquí": "Ski", "archivo GPX de Strava, Garmin o Coros": "GPX file from Strava, Garmin or Coros", "cada": "every", "carrera": "race", "con fecha": "with a date", "de Strava o cualquier CSV de tu reloj o app con": "from Strava or any CSV from your watch or app with", "de antes": "overdue", "del primero": "behind first", "en series": "in intervals", "fecha, distancia y tiempo": "date, distance and time", "foto del reloj, Strava o a mano": "watch photo, Strava or by hand", "km carrera": "running km", "km de calidad": "quality km", "km semana": "km this week", "la semana pasada no registraste km": "you logged no km last week", "mejor serie": "best rep", "mm:ss o h:mm:ss (ej. 22:30)": "mm:ss or h:mm:ss (e.g. 22:30)", "rondas": "rounds", "sesiones": "sessions", "sesión": "session", "tiempo": "time", "¡Semana en marcha!": "Week under way!", "¡Vamos!": "Let's go!", "¿Cómo te has sentido?": "How did it feel?", "¿Cómo te sentiste?": "How did it feel?", "Último": "Latest", "🎄 Hoy es Navidad": "🎄 It's Christmas Day", "Ej.: Hyrox Valencia, con calor": "E.g. Hyrox Valencia, hot day", "Ej.: Rodaje suave 8 km": "E.g. Easy run 8 km", "Ej.: Workout Murph": "E.g. Murph workout", "Ej.: con viento, piernas cargadas…": "E.g. windy, heavy legs…", "O escríbelo: «hoy rodaje de 8 km en 40 min» o «EMOM 20 cada 2 min: 15 wall balls y 250 m remo»": "Or type it: “8 km easy run in 40 min today” or “EMOM 20 every 2 min: 15 wall balls and 250 m row”", "días activos": "active days", "día activo": "active day", "Esto ya es costumbre.": "This is a habit now.", "La próxima semana, a por más.": "Next week, go for more.", "El grupo": "The group", "Has ganado la semana 🏆": "You won the week 🏆", "Puesto": "Place", "de": "of", "vs la anterior": "vs last week", "antes": "before", "Tu carrera más larga": "Your longest run", "Tu ritmo más rápido en +5 km": "Your fastest pace over 5+ km", "Tu semana con más km": "Your biggest week in km", "sesiones registradas": "sessions logged", "Constancia de verdad.": "Real consistency.", "sobre tu anterior": "over your previous", "racha": "streak", "grupo": "group", "Sin conexión. Ves lo último guardado; lo nuevo no se guardará hasta que vuelva internet.": "You're offline. You're seeing the last saved data; new entries won't save until you're back online.", "Conexión recuperada": "Back online", "No se pudo conectar. Inténtalo de nuevo.": "Couldn't connect. Please try again.", "Visible para el grupo": "Visible to the group", "Solo lo ves tú": "Only you can see it", "Preparando tus datos…": "Preparing your data…", "Ruta añadida": "Route added", "No se pudo leer el archivo": "Couldn't read the file", "Este archivo no tiene una ruta GPS.": "This file has no GPS route.", "Actualizado": "Updated", "Añadido a hoy": "Added to today", "Cópialas del cuadro de texto": "Copy them from the text box", "Día redondo: todo hecho": "Perfect day: all done", "Entreno añadido": "Workout added", "Guardado": "Saved", "Guardado para mañana en tu Agenda": "Saved for tomorrow in your Calendar", "Hecha ✓": "Done ✓", "Imagen descargada": "Image downloaded", "Instrucciones copiadas": "Instructions copied", "Juntado en 1 sesión": "Merged into 1 session", "Marca guardada": "Result saved", "No se pudo añadir": "Couldn't add it", "No se pudo borrar": "Couldn't delete it", "No se pudo copiar": "Couldn't copy", "No se pudo guardar": "Couldn't save", "No se pudo guardar.": "Couldn't save.", "No se pudo guardar. Inténtalo de nuevo.": "Couldn't save. Please try again.", "Parciales guardados": "Splits saved", "Perfil guardado": "Profile saved", "Primero registra alguna marca": "Log a result first", "Resultado guardado": "Result saved", "Reto guardado": "Challenge saved", "Sesión actualizada": "Session updated", "¡Entreno hecho!": "Workout done!", "¡Te has apuntado!": "You're in!", "Añade al menos un bloque.": "Add at least one block.", "Añade al menos un parcial.": "Add at least one split.", "Elige la fecha.": "Pick the date.", "Esa fecha ya ha pasado.": "That date has passed.", "Escribe qué has hecho.": "Write what you did.", "Escribe qué toca.": "Write what's planned.", "No entiendo el texto. Pega la respuesta de la IA tal cual.": "I can't read that. Paste the AI's answer as it is.", "No he encontrado entrenos, marcas ni tareas.": "I didn't find workouts, results or tasks.", "No se pudo crear la prueba.": "Couldn't create the test.", "Pon al menos dos parciales.": "Enter at least two splits.", "Pon distancia o tiempo.": "Enter distance or time.", "Pon distancia y tiempo.": "Enter distance and time.", "Pon los minutos.": "Enter the minutes.", "Pon nº de series y distancia.": "Enter number of reps and distance.", "Pon tu resultado.": "Enter your result.", "Ponle nombre a la prueba.": "Give the test a name.", "Ponle un nombre.": "Give it a name.", "Revisa el resultado.": "Check the result.", "Revisa el correo y la contraseña (mínimo 6 caracteres).": "Check your email and password (at least 6 characters).", "Enero": "January", "Febrero": "February", "Marzo": "March", "Abril": "April", "Mayo": "May", "Junio": "June", "Julio": "July", "Agosto": "August", "Septiembre": "September", "Octubre": "October", "Noviembre": "November", "Diciembre": "December"};
const EN_RX = [[/^de distancia \((.+) corriendo\) ·$/, "distance ($1 running) ·"], [/^\+ Add a Máx\. dominadas result$/, "+ Add a max pull-ups result"], [/^(\d+) sesiones$/, "$1 sessions"],[/^(\d+) sesión$/, "$1 session"],[/^(\d+) días activos$/, "$1 active days"],[/^(\d+) días seguidos$/, "$1 days in a row"],[/^(\d+) días$/, "$1 days"],[/^(\d+) día$/, "$1 day"],[/^\+ Añadir marca de (.+)$/, "+ Add a $1 result"],[/^Esfuerzo (\d+) de 10$/, "Effort $1 of 10"],[/^· (\d+) registros?$/, "· $1 entries"],[/^(.+) · (\d+) registros?$/, "$1 · $2 entries"],[/^(.+) de mejora$/, "$1 improvement"],[/^(.+) respecto a tu anterior$/, "$1 vs your previous"],[/^¿Qué hiciste en tu último (.+)\?$/, "What did you do in your last $1?"],[/^(\d+) rondas$/, "$1 rounds"],[/^(\d+) rondas · (.+)$/, "$1 rounds · $2"],[/^Feliz Navidad, (.+)$/, "Merry Christmas, $1"],[/^Buenos días, (.+)$/, "Good morning, $1"],[/^Buenas tardes, (.+)$/, "Good afternoon, $1"],[/^Buenas noches, (.+)$/, "Good evening, $1"],[/^Hola, (.+)$/, "Hi, $1"],[/^Tienes (\d+) entrenos nuevos$/, "You have $1 new workouts"],[/^Tienes 1 entreno nuevo$/, "You have 1 new workout"],[/^Km totales (\d+)$/, "Total km $1"],[/^Total actividades (\d+)$/, "Total activities $1"],[/^(\d+) km total$/, "$1 km total"],[/^hace (\d+) días$/, "$1 days ago"],[/^Puesto (\d+) de (\d+)$/, "Place $1 of $2"],[/^(.+) ha entrenado$/, "$1 trained"],[/^(\d+) bloques$/, "$1 blocks"],[/^(\d+) registros$/, "$1 entries"],[/^Racha de (\d+) días$/, "$1-day streak"],[/^Entrena (\d+) días seguidos$/, "Train $1 days in a row"],[/^En (\d+) días$/, "In $1 days"],[/^versión (\d+)$/, "version $1"]];
const EN_WM = { rondas: 'rounds', ronda: 'round', bloques: 'blocks', bloque: 'block', 'tú': 'you', 'tu mejor': 'your best', ritmo: 'pace', sesiones: 'sessions', 'sesión': 'session', 'días': 'days', 'día': 'day', series: 'reps', 'superseries': 'supersets', 'superserie': 'superset', descanso: 'rest', 'rec': 'rest', 'sin distancia': 'no distance', 'por km': 'per km', 'carrera': 'run', 'cada': 'every', 'semanas': 'weeks', 'semana': 'week', 'hoy': 'today', 'ayer': 'yesterday', 'registros': 'entries', 'tu marca': 'your result', 'registro': 'entry', 'mejor': 'best', 'y': 'and' };
const EN_W = /(?<![\p{L}])(tu mejor|tu marca|sin distancia|por km|superseries|superserie|rondas|ronda|bloques|bloque|tú|ritmo|sesiones|sesión|días|día|descanso|semanas|semana|hoy|ayer|registros|registro)(?![\p{L}])/giu;
function t$(s) { if (LANG !== 'en') return s; return EN[s] ?? s; }
function trText(s) {
  const k = s.trim(); if (!k || !/[A-Za-zÁÉÍÓÚáéíóúñÑ]/.test(k)) return null;
  if (EN[k] != null) return s.replace(k, EN[k]);
  for (const [re, to] of EN_RX) if (re.test(k)) return s.replace(k, k.replace(re, to));
  if (EN_W.test(k)) return s.replace(EN_W, (m) => EN_WM[m.toLowerCase()] ? (m[0] === m[0].toUpperCase() ? EN_WM[m.toLowerCase()][0].toUpperCase() + EN_WM[m.toLowerCase()].slice(1) : EN_WM[m.toLowerCase()]) : m);
  return null;
}
function i18nApply(root) {
  if (LANG !== 'en' || !root) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.parentNode && /^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentNode.nodeName) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) });
  const L = []; while (w.nextNode()) L.push(w.currentNode);
  L.forEach((n) => { if (n.parentNode?.closest?.('.pg-sh .pg-body, .pg-wk, .sx-note, .sxs-c span, .fd-t, .hx-sn')) return; const r = trText(n.nodeValue); if (r != null) n.nodeValue = r; });
  root.querySelectorAll?.('[placeholder],[aria-label],[title]').forEach((el) => ['placeholder', 'aria-label', 'title'].forEach((a) => { const v = el.getAttribute(a); if (v) { const r = trText(v); if (r != null) el.setAttribute(a, r); } }));
}
if (LANG === 'en') {
  document.documentElement.lang = 'en';
  const _ld = Date.prototype.toLocaleDateString, _ls = Date.prototype.toLocaleString, _lt = Date.prototype.toLocaleTimeString;
  const loc = (l) => (l === 'es-ES' || l === 'es' ? 'en-GB' : l);
  Date.prototype.toLocaleDateString = function (l, o) { return _ld.call(this, loc(l), o); };
  Date.prototype.toLocaleString = function (l, o) { return _ls.call(this, loc(l), o); };
  Date.prototype.toLocaleTimeString = function (l, o) { return _lt.call(this, loc(l), o); };
  try { DOW.splice(0, 7, 'M', 'T', 'W', 'T', 'F', 'S', 'S'); MONTHS_S.splice(0, 12, 'jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'); } catch {}
  new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach((n) => { if (n.nodeType === 3) { const r = trText(n.nodeValue); if (r != null) n.nodeValue = r; } else if (n.nodeType === 1 && n.id !== 'app') i18nApply(n); }))).observe(document.body, { childList: true, subtree: true });
  const _toast = toast; toast = function (m) { return _toast(t$(m)); };
}

// ======================================================================
// Social, inmersión y ajustes profesionales
// ======================================================================
const RX = ['🔥', '💪', '👏', '😮'];
S.rx = S.rx || {}; S.cm = S.cm || {};
const myId = () => S.me?.id || S.session?.user?.id;
const allSes = () => [...(S.sessions || []), ...(S.fses || []), ...(S.feed || [])];
const sesById = (id) => allSes().find((z) => z.id === id);

// ---------- Muro del grupo: sesiones de los últimos 3 días de los demás ----------
async function loadFeed() {
  try {
    const from = addDays(iso(new Date()), -3);
    const r = await sb.from('sessions').select('*').neq('user_id', myId()).gte('day', from).order('day', { ascending: false }).order('id', { ascending: false }).limit(40);
    S.feed = r.data || [];
    await loadSocial([...S.feed.map((x) => x.id), ...(S.sessions || []).filter((x) => x.user_id === myId()).slice(0, 60).map((x) => x.id)]);
  } catch { S.feed = S.feed || []; }
}
async function loadSocial(ids) {
  ids = [...new Set(ids)].filter(Boolean); if (!ids.length) return;
  try {
    const [a, b] = await Promise.all([sb.from('reactions').select('session_id,user_id,emoji,created_at').in('session_id', ids), sb.from('comments').select('*').in('session_id', ids).order('id')]);
    ids.forEach((id) => { S.rx[id] = []; S.cm[id] = []; });
    (a.data || []).forEach((r) => (S.rx[r.session_id] = S.rx[r.session_id] || []).push(r));
    (b.data || []).forEach((c) => (S.cm[c.session_id] = S.cm[c.session_id] || []).push(c));
  } catch {}
}
function rxSummary(id) {
  const L = S.rx[id] || [], c = (S.cm[id] || []).length; if (!L.length && !c) return '';
  const by = RX.map((e) => [e, L.filter((r) => r.emoji === e).length]).filter(([, n]) => n);
  return `<span class="fd-rx">${by.map(([e, n]) => `${e}<b>${n}</b>`).join('')}${c ? `<i><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg><b>${c}</b></i>` : ''}</span>`;
}
function feedHtml() {
  const L = (S.feed || []).filter((x) => !S.run || RUN_TYPES.includes(x.type) || (x.type !== 'fuerza' && sesKm(x) > 0)).slice(0, 8); if (!L.length) return '';
  const when = (d) => { const n = Math.round((parseDay(iso(new Date())) - parseDay(d)) / 864e5); return n === 0 ? t$('hoy') : n === 1 ? t$('ayer') : LANG === 'en' ? n + ' days ago' : 'hace ' + n + ' días'; };
  return `<h2>${t$('Del grupo')}</h2><div class="fd">${L.map((x) => { const t = stOf(x), km = sesKm(x), mn = sesMin(x);
    return `<button class="fd-it rv-skip" data-act="feed-open" data-id="${x.id}" style="--c:${t.color}"><span class="fd-av">${avatarOf(x.user_id)}</span>
      <span class="fd-b"><span class="fd-w"><b>${esc(shortName(x.user_id))}</b> · ${esc(when(x.day))}</span><span class="fd-t">${esc(typeLabel(x, t))} · ${esc(runTitle?.(x) || sessionTitle(x))}</span>${rxSummary(x.id)}</span>
      <span class="fd-n">${km ? `<b>${nf1(km)}</b><small>km</small>` : mn ? `<b>${Math.round(mn)}</b><small>min</small>` : ''}</span></button>`; }).join('')}</div>`;
}

// ---------- Novedades: quién ha reaccionado o comentado en tus entrenos ----------
const seenKey = () => 'ema-rx-seen-' + myId();
function activity() {
  const me = myId(), mine = new Set((S.sessions || []).filter((x) => x.user_id === me).map((x) => x.id));
  let seen = 0; try { seen = Number(localStorage.getItem(seenKey()) || 0); } catch {}
  const ev = [];
  Object.values(S.rx || {}).flat().forEach((r) => { if (mine.has(r.session_id) && r.user_id !== me) ev.push({ k: 'rx', sid: r.session_id, u: r.user_id, e: r.emoji, t: Date.parse(r.created_at || 0) || 0 }); });
  Object.values(S.cm || {}).flat().forEach((c) => { if (mine.has(c.session_id) && c.user_id !== me) ev.push({ k: 'cm', sid: c.session_id, u: c.user_id, body: c.body, t: Date.parse(c.created_at || 0) || 0 }); });
  return ev.filter((x) => x.t > seen).sort((a, b) => b.t - a.t);
}
function activityHtml() {
  const ev = activity(); if (!ev.length) return '';
  const bySes = new Map(); ev.forEach((x) => { if (!bySes.has(x.sid)) bySes.set(x.sid, []); bySes.get(x.sid).push(x); });
  return `<div class="act"><div class="act-h"><span class="act-dot"></span>${t$('Novedades en tus entrenos')}<button class="act-ok" data-act="act-ok">${t$('Visto')}</button></div>${[...bySes.entries()].slice(0, 4).map(([sid, L]) => { const x = sesById(sid), who = [...new Set(L.map((e) => e.u))];
    const rx = L.filter((e) => e.k === 'rx').map((e) => e.e).join(''), cm = L.find((e) => e.k === 'cm');
    return `<button class="act-it" data-act="act-open" data-id="${sid}"><span class="fd-av">${avatarOf(who[0])}</span><span class="fd-b"><span class="fd-t">${esc(who.map(shortName).join(', '))} ${rx ? `<span class="act-e">${rx}</span>` : ''}</span><span class="fd-w">${cm ? '«' + esc(cm.body.slice(0, 70)) + '» · ' + t$('en') + ' ' : t$('ha reaccionado a tu') + ' '}${esc(x ? (runTitle?.(x) || sessionTitle(x)) : t$('entreno'))}</span></span><span class="act-go">›</span></button>`; }).join('')}</div>`;
}
function markSeen() { try { localStorage.setItem(seenKey(), String(Date.now())); } catch {} }
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-act="act-ok"], [data-act="act-open"]'); if (!b) return; e.stopPropagation(); haptic(8); markSeen();
  if (b.dataset.act === 'act-open') { const x = sesById(Number(b.dataset.id)); if (x) openSummary(x); }
  render();
}, true);
function badgeCards(root) {
  root?.querySelectorAll('[data-act="open-session"][data-id], [data-act="feed-open"][data-id]').forEach((el) => {
    if (el.querySelector('.fd-rx') || el.classList.contains('rres-r')) return; const h = rxSummary(Number(el.dataset.id)); if (!h) return;
    const host = el.querySelector('.s3d-title, .hx-sn, .fd-t')?.parentNode || el; host.insertAdjacentHTML('beforeend', h);
  });
}

// ---------- Reacciones y comentarios dentro de una sesión ----------
function socialInto(bg, x) {
  const host = bg.querySelector('.sx-actions') || bg.querySelector('.sheet > *:last-child'); if (!host) return;
  const box = document.createElement('div'); box.className = 'sx-social';
  const draw = () => {
    const L = S.rx[x.id] || [], C = S.cm[x.id] || [], me = myId();
    box.innerHTML = `<div class="sxs-rx">${RX.map((e) => { const who = L.filter((r) => r.emoji === e); const mine = who.some((r) => r.user_id === me);
      return `<button class="sxs-b ${mine ? 'on' : ''}" data-e="${e}" aria-label="${e}">${e}${who.length ? `<b>${who.length}</b>` : ''}</button>`; }).join('')}
      ${L.length ? `<span class="sxs-who">${[...new Set(L.map((r) => r.user_id))].map((u) => (u === me ? t$('Tú') : esc(shortName(u)))).join(', ')}</span>` : ''}</div>
      ${C.length ? `<div class="sxs-cm">${C.map((c) => `<div class="sxs-c"><span class="sxs-av">${avatarOf(c.user_id)}</span><div class="grow"><b>${c.user_id === me ? t$('Tú') : esc(shortName(c.user_id))}</b> <span>${esc(c.body)}</span></div>${c.user_id === me || x.user_id === me ? `<button class="sxs-del" data-c="${c.id}" aria-label="Borrar">×</button>` : ''}</div>`).join('')}</div>` : ''}
      <form class="sxs-f"><input maxlength="500" placeholder="${t$(x.user_id === me ? 'Responde a tu grupo…' : 'Escribe un comentario…')}" enterkeyhint="send"><button class="btn" aria-label="Enviar"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></form>`;
  };
  draw(); host.parentNode.insertBefore(box, host);
  if (!S.rx[x.id]) loadSocial([x.id]).then(draw);
  box.addEventListener('click', async (e) => {
    const b = e.target.closest('.sxs-b'); if (b) {
      haptic(10); const em = b.dataset.e, me = myId(), L = (S.rx[x.id] = S.rx[x.id] || []), had = L.find((r) => r.user_id === me && r.emoji === em);
      if (had) { S.rx[x.id] = L.filter((r) => r !== had); draw(); const { error } = await sb.from('reactions').delete().eq('session_id', x.id).eq('user_id', me).eq('emoji', em); if (error) { L.push(had); draw(); toast(t$('No se pudo guardar')); } }
      else { const r = { session_id: x.id, user_id: me, emoji: em }; L.push(r); draw(); b.classList.add('pop'); const { error } = await sb.from('reactions').insert(r); if (error) { S.rx[x.id] = L.filter((z) => z !== r); draw(); toast(t$('No se pudo guardar')); } }
      return;
    }
    const d = e.target.closest('.sxs-del'); if (d) { const id = Number(d.dataset.c); const { error } = await sb.from('comments').delete().eq('id', id); if (!error) { S.cm[x.id] = (S.cm[x.id] || []).filter((c) => c.id !== id); draw(); } }
  });
  box.addEventListener('submit', async (e) => {
    e.preventDefault(); const inp = box.querySelector('input'), body = inp.value.trim(); if (!body) return; inp.disabled = true;
    const { data, error } = await sb.from('comments').insert({ session_id: x.id, user_id: myId(), body }).select().single();
    inp.disabled = false; if (error) return toast(t$('No se pudo guardar'));
    (S.cm[x.id] = S.cm[x.id] || []).push(data); draw(); haptic(10); box.querySelector('input')?.focus();
  });
}

// ---------- Ruta en el mapa (GPX de Strava, Garmin, Coros…) ----------
function gpxParse(txt) {
  const pts = [...txt.matchAll(/<(?:trkpt|rtept)[^>]*\blat="([-\d.]+)"[^>]*\blon="([-\d.]+)"|<(?:trkpt|rtept)[^>]*\blon="([-\d.]+)"[^>]*\blat="([-\d.]+)"/g)].map((m) => m[1] ? [Number(m[1]), Number(m[2])] : [Number(m[4]), Number(m[3])]).filter(([a, b]) => isFinite(a) && isFinite(b));
  if (pts.length < 2) throw new Error(t$('Este archivo no tiene una ruta GPS.'));
  const step = Math.max(1, Math.ceil(pts.length / 400)), out = pts.filter((_, i) => i % step === 0); out.push(pts[pts.length - 1]);
  return out.map(([a, b]) => [Math.round(a * 1e5) / 1e5, Math.round(b * 1e5) / 1e5]);
}
function routeMap(route, W = 340, H = 210) {
  const lat = route.map((p) => p[0]), lon = route.map((p) => p[1]);
  const X = (lo, z) => ((lo + 180) / 360) * 256 * 2 ** z, Y = (la, z) => { const s = Math.sin((la * Math.PI) / 180); return (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * 256 * 2 ** z; };
  let z = 17; while (z > 3 && (X(Math.max(...lon), z) - X(Math.min(...lon), z) > W - 40 || Y(Math.min(...lat), z) - Y(Math.max(...lat), z) > H - 40)) z--;
  const cx = (X(Math.min(...lon), z) + X(Math.max(...lon), z)) / 2, cy = (Y(Math.min(...lat), z) + Y(Math.max(...lat), z)) / 2, ox = cx - W / 2, oy = cy - H / 2;
  const tiles = []; for (let tx = Math.floor(ox / 256); tx <= Math.floor((ox + W) / 256); tx++) for (let ty = Math.floor(oy / 256); ty <= Math.floor((oy + H) / 256); ty++) tiles.push(`<img src="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/${z}/${ty}/${tx}" style="left:${tx * 256 - ox}px;top:${ty * 256 - oy}px" alt="" loading="lazy" onerror="this.remove()">`);
  const pts = route.map(([la, lo]) => `${(X(lo, z) - ox).toFixed(1)},${(Y(la, z) - oy).toFixed(1)}`), [sx, sy] = pts[0].split(','), [ex, ey] = pts[pts.length - 1].split(',');
  return `<div class="rmap" style="width:${W}px;height:${H}px">${tiles.join('')}<svg viewBox="0 0 ${W} ${H}"><polyline points="${pts.join(' ')}" class="rm-g"/><polyline points="${pts.join(' ')}" class="rm-l"/><circle cx="${sx}" cy="${sy}" r="5" class="rm-s"/><circle cx="${ex}" cy="${ey}" r="5" class="rm-e"/></svg><span class="rm-at">© Esri · HERE · OpenStreetMap</span></div>`;
}
function routeInto(bg, x) {
  const d = x.data || {}, isRun = RUN_TYPES.includes(x.type) || (x.type !== 'fuerza' && sesKm(x) > 0);
  const host = bg.querySelector('.sx-social') || bg.querySelector('.sx-actions'); if (!host) return;
  if (d.route?.length > 1) { const w = document.createElement('div'); w.className = 'rm-wrap'; w.innerHTML = routeMap(d.route, Math.min(360, (bg.querySelector('.sheet')?.clientWidth || 380) - 44)); host.parentNode.insertBefore(w, host); return; }
  if (!isRun || x.user_id !== myId()) return;
  const b = document.createElement('label'); b.className = 'sx-addlaps rm-add'; b.innerHTML = `+ ${t$('Añadir ruta en el mapa')} <small>${t$('archivo GPX de Strava, Garmin o Coros')}</small><input type="file" accept=".gpx,application/gpx+xml,application/xml,text/xml" hidden>`;
  host.parentNode.insertBefore(b, host);
  b.querySelector('input').onchange = async (e) => {
    const f = e.target.files[0]; if (!f) return;
    try {
      const route = gpxParse(await f.text()), data = { ...(x.data || {}), route };
      const { error } = await sb.from('sessions').update({ data }).eq('id', x.id); if (error) throw new Error(t$('No se pudo guardar'));
      x.data = data; toast(t$('Ruta añadida')); bg.remove(); openSummary(x);
    } catch (err) { toast(err.message || t$('No se pudo leer el archivo')); }
  };
}

// ---------- La ficha de sesión: transición desde la tarjeta + social + mapa ----------
const _openSummary = openSummary;
openSummary = function (x, fresh) { const bg = _openSummary(x, fresh); if (x.user_id === myId() && activity().some((e) => e.sid === x.id)) { markSeen(); setTimeout(() => { if (!document.querySelector('.sheet-bg')) render(); }, 0); } try { socialInto(bg, x); routeInto(bg, x); } catch (e) { console.error(e); } return bg; };
function morphOpen(card, fn) {
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches || !card) return fn();
  card.style.viewTransitionName = 'ses-card';
  const vt = document.startViewTransition(() => { card.style.viewTransitionName = ''; fn(); const sh = [...document.querySelectorAll('.sheet-bg .sheet')].pop(); if (sh) sh.style.viewTransitionName = 'ses-card'; });
  vt.finished.finally(() => document.querySelectorAll('.sheet').forEach((s) => (s.style.viewTransitionName = '')));
}
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act="open-session"], [data-act="feed-open"]'); if (!el || el.closest('.sheet-bg')) return;
  const x = sesById(Number(el.dataset.id)); if (!x) return;
  e.stopPropagation(); e.preventDefault(); haptic(8); morphOpen(el, () => openSummary(x));
}, true);

// Corrige la carga del trineo guardada como «75 kg añadidos + peso del trineo» (sin desglose) en sesiones propias
async function fixRace() {
  const me = myId(); for (const x of (S.sessions || []).filter((z) => z.user_id === me && z.id === 966 && !z.data?.place)) {
    const data = { ...x.data, race: true, name: '5K San Silvestre', place: 'Alboraya, Valencia' };
    const { error } = await sb.from('sessions').update({ data }).eq('id', x.id).eq('user_id', me); if (!error) { x.data = data; try { render(); } catch {} }
  }
}
async function fixEsther5k() {
  const me = myId(); if (me !== '0a1dc99a-ea0c-4e98-9094-59ee20bf815a') return;
  const r = S.records.find((z) => z.id === 107 && z.user_id === me && Math.abs(Number(z.value) - 1160.4) < 0.5); if (!r) return;
  const { error } = await sb.from('records').update({ value: 1174, note: 'San Silvestre Alboraya' }).eq('id', 107).eq('user_id', me); if (!error) { r.value = 1174; try { render(); } catch {} }
}
async function addRemoParejas() {
  const me = myId(); if (me !== ERG_ME) return; const NAME = 'Remo por parejas 6K + 4K';
  if (S.sessions.some((x) => x.user_id === me && x.day === '2026-12-29' && x.data?.name === NAME)) return;
  try { if (localStorage.getItem('ema-add-remo-0b')) return; localStorage.setItem('ema-add-remo-0b', '1'); } catch {}
  const data = { name: NAME, title: NAME, blocks: [], rounds: 1, parts: [
    { type: 'hibrido', note: '10 rondas de 300 m remo; mientras uno rema, el otro hace sentadillas y zancadas, +1 repetición por ronda (de 11 a 20).', data: { label: 'For time · 6.000 m remo en pareja', blocks: ['3000 m remo', '155 sentadillas profundas con saco 20 kg', '155 zancadas con saco 20 kg'], rounds: 1 } },
    { type: 'hibrido', note: '4 rondas: yo 600 m remo mientras el otro hace 20 burpees; él 400 m mientras yo hago 20 burpees.', data: { label: 'For time · 4.000 m remo en pareja', blocks: ['2400 m remo', '80 burpees'], rounds: 1 } },
  ] };
  const note = 'Segunda sesión del día, en pareja. Bloque 1: 6.000 m de remo entre los dos; mientras uno rema 300 m, el otro hace sentadillas profundas con saco de 20 kg y zancadas, subiendo una repetición por ronda (yo de 11 a 20). Descanso. Bloque 2: 4.000 m de remo; yo remaba 600 m mientras el otro hacía 20 burpees, y él 400 m mientras yo hacía 20 burpees.';
  const { data: row, error } = await sb.from('sessions').insert({ user_id: me, day: '2026-12-29', type: 'hibrido', data, rpe: null, note }).select().single();
  if (!error && row) { S.sessions.push(row); try { render(); } catch {} } else { try { localStorage.removeItem('ema-add-remo-0b'); } catch {} }
}
// Entreno compartido: Quique lo apuntó por Esther; a ella se le pregunta si lo quiere en sus entrenos
async function dedupeRemo() {
  const me = myId(), L = S.sessions.filter((x) => x.user_id === me && x.day === '2026-12-29' && x.data?.name === 'Remo por parejas 6K + 4K').sort((a, b) => a.id - b.id);
  for (const x of L.slice(1)) { const { error } = await sb.from('sessions').delete().eq('id', x.id).eq('user_id', me); if (!error) S.sessions = S.sessions.filter((z) => z.id !== x.id); }
  if (L.length > 1) { try { render(); } catch {} }
}
function offerRomaEsther() {
  const me = myId(); if (me !== '0a1dc99a-ea0c-4e98-9094-59ee20bf815a') return;
  if (S.sessions.some((x) => x.user_id === me && x.day === '2026-12-31' && x.data?.name === '10K Roma')) return;
  if (document.querySelector('#pushinv')) return;
  try { if (localStorage.getItem('ema-offer-roma')) return; localStorage.setItem('ema-offer-roma', '1'); } catch {}
  const d = document.createElement('div'); d.id = 'pushinv';
  d.innerHTML = `<div class="pi-t"><b>Quique ha apuntado tu 10K de Roma de hoy</b><span>10,06 km en 41:40 · 4:09/km · ↑ 103 m de desnivel + · 180 ppm, con tus parciales por km.</span></div><div class="pi-b"><button class="pi-no">No, gracias</button><button class="pi-si">Añadir a mis entrenos</button></div>`;
  document.body.appendChild(d); requestAnimationFrame(() => d.classList.add('in'));
  const close = () => { d.classList.remove('in'); setTimeout(() => d.remove(), 300); };
  d.querySelector('.pi-no').onclick = close;
  d.querySelector('.pi-si').onclick = async () => { close();
    const P = [[248, 167], [238, 176], [241, 179], [242, 181], [283, 181], [256, 183], [241, 178], [259, 182], [246, 184], [234, 187]];
    const laps = [...P.map(([secs, hr]) => ({ km: 1, secs, hr })), { km: 0.06, secs: 12, hr: 187 }];
    const data = { km: 10.06, secs: 2500, min: 42, hr: 180, laps, race: true, name: '10K Roma', place: 'Roma, Italia', elev: 103 };
    const { data: row, error } = await sb.from('sessions').insert({ user_id: me, day: '2026-12-31', type: 'rodaje', data, rpe: null, note: 'We Run Rome 10K' }).select().single();
    if (!error && row) { S.sessions.push(row); render(); toast('Carrera añadida'); } else toast('No se pudo añadir');
  };
}
function offerRemoEsther() {
  const me = myId(); if (me !== '0a1dc99a-ea0c-4e98-9094-59ee20bf815a') return; const NAME = 'Remo por parejas 6K + 4K';
  if (S.sessions.some((x) => x.user_id === me && x.day === '2026-12-29' && x.data?.name === NAME)) return;
  try { if (localStorage.getItem('ema-offer-remo')) return; localStorage.setItem('ema-offer-remo', '1'); } catch {}
  if (document.querySelector('#pushinv')) return;
  const d = document.createElement('div'); d.id = 'pushinv';
  d.innerHTML = `<div class="pi-t"><b>Quique ha apuntado el entreno que hicisteis juntos el martes 29</b><span>Remo por parejas 6K + 4K · tu parte: 3.000 m remo, 110 sentadillas y 110 zancadas con saco 20 kg; luego 1.600 m remo y 80 burpees.</span></div><div class="pi-b"><button class="pi-no">No, gracias</button><button class="pi-si">Añadir a mis entrenos</button></div>`;
  document.body.appendChild(d); requestAnimationFrame(() => d.classList.add('in'));
  const close = () => { try { localStorage.setItem('ema-offer-remo', '1'); } catch {} d.classList.remove('in'); setTimeout(() => d.remove(), 300); };
  d.querySelector('.pi-no').onclick = close;
  d.querySelector('.pi-si').onclick = async () => { close();
    const data = { name: NAME, title: NAME, blocks: [], rounds: 1, parts: [
      { type: 'hibrido', note: '10 rondas de 300 m remo; mientras una rema, el otro hace sentadillas y zancadas (11 por ronda).', data: { label: 'For time · 6.000 m remo en pareja', blocks: ['3000 m remo', '110 sentadillas profundas con saco 20 kg', '110 zancadas con saco 20 kg'], rounds: 1 } },
      { type: 'hibrido', note: '4 rondas: 400 m remo mientras el otro hace 20 burpees; él 600 m mientras tú haces 20 burpees.', data: { label: 'For time · 4.000 m remo en pareja', blocks: ['1600 m remo', '80 burpees'], rounds: 1 } } ] };
    const { data: row, error } = await sb.from('sessions').insert({ user_id: me, day: '2026-12-29', type: 'hibrido', data, rpe: null, note: 'En pareja con Quique. Bloque 1: 6.000 m de remo entre los dos, con sentadillas profundas y zancadas con saco de 20 kg mientras el otro rema. Bloque 2: 4.000 m de remo, con burpees mientras el otro rema.' }).select().single();
    if (!error && row) { S.sessions.push(row); render(); toast('Entreno añadido'); } else toast('No se pudo añadir');
  };
}
async function fixRoma() {
  const me = myId(); for (const x of (S.sessions || []).filter((z) => z.user_id === me && z.id === 996 && !z.data?.elev)) {
    const data = { ...x.data, race: true, name: '10K Roma', place: 'Roma, Italia', elev: 113, elevDown: 189 };
    const { error } = await sb.from('sessions').update({ data }).eq('id', x.id).eq('user_id', me); if (!error) { x.data = data; try { render(); } catch {} }
  }
}
// Cada carrera (race) cuenta como marca en su distancia: si falta el registro, se crea con sus parciales
async function syncRaceRecords() {
  const me = myId();
  for (const x of (S.sessions || []).filter((z) => z.user_id === me && z.data?.race && z.data.km > 0 && z.data.secs > 0)) {
    const d = x.data, t = (S.tests || []).find((t) => t.kind === 'time' && testKm(t) && d.km >= testKm(t) * 0.995 && d.km <= testKm(t) * 1.035);
    if (!t || S.records.some((r) => r.user_id === me && r.test_id === t.id && r.day === x.day)) continue;
    const segs = (d.laps || []).filter((l) => l.secs > 0).map((l) => l.secs);
    const row = { user_id: me, test_id: t.id, value: d.secs, day: x.day, note: [d.name, d.place].filter(Boolean).join(' · ') || null, splits: segs.length ? { segs } : null };
    const { data, error } = await sb.from('records').insert(row).select().single();
    if (!error && data) { S.records.push(data); mergeAliasTests(); try { render(); } catch {} }
  }
}
// Circuit 2027: Quique se apunta (lo pidió él); a Esther se le propone
const CIRCUIT27 = [['2027-01-17', 'XXVIII Carrera Popular Galápagos 3F'], ['2027-01-31', 'XII Carrera Never Stop Running · Nunca te rindas'], ['2027-02-14', 'VIII Volta a Peu Runners Ciutat de València'], ['2027-04-10', 'VIII Volta a Peu per la Discapacitat'], ['2027-05-09', 'XII Carrera José Antonio Redolat'], ['2027-05-30', 'IX Carrera Marta Fernández de Castro'], ['2027-09-19', 'XLIX Volta a Peu als Barris de Sant Marcel·lí i Sant Isidre'], ['2027-10-03', 'XVII Volta a Peu de les Falles']];
async function joinCircuit(me) {
  let n = 0; for (const [day, title] of CIRCUIT27) {
    if (S.retos.some((r) => r.user_id === me && r.day === day && r.title.trim().toLowerCase() === title.toLowerCase())) continue;
    const { data, error } = await sb.from('retos').insert({ user_id: me, day, hora: null, title, note: 'Circuit Caixa Popular Ciutat de València 2027' }).select().single();
    if (!error && data) { S.retos.push(data); n++; }
  }
  if (n) { try { render(); } catch {} } return n;
}
async function circuitQuique() {
  const me = myId(); if (me !== ERG_ME) return;
  try { if (localStorage.getItem('ema-circuit27b')) return; localStorage.setItem('ema-circuit27b', '1'); } catch {}
  await joinCircuit(me);
}
function circuitEsther() {
  const me = myId(); if (!['0a1dc99a-ea0c-4e98-9094-59ee20bf815a', '9704b253-dc20-475e-bbde-c89210a1d942'].includes(me)) return;
  if (CIRCUIT27.every(([day, title]) => S.retos.some((r) => r.user_id === me && r.day === day && r.title.toLowerCase() === title.toLowerCase()))) return;
  if (document.querySelector('#pushinv')) return;
  try { if (localStorage.getItem('ema-offer-circuit27b')) return; localStorage.setItem('ema-offer-circuit27b', '1'); } catch {}
  const d = document.createElement('div'); d.id = 'pushinv';
  d.innerHTML = `<div class="pi-t"><b>Quique te propone las carreras del Circuit Ciutat de València 2027</b><span>${CIRCUIT27.length} carreras, del 17 de enero (Galápagos 3F) al 3 de octubre (Volta a Peu de les Falles). Se apuntan en tus retos de la app.</span></div><div class="pi-b"><button class="pi-no">No, gracias</button><button class="pi-si">Apuntarme</button></div>`;
  document.body.appendChild(d); requestAnimationFrame(() => d.classList.add('in'));
  const close = () => { d.classList.remove('in'); setTimeout(() => d.remove(), 300); };
  d.querySelector('.pi-no').onclick = close;
  d.querySelector('.pi-si').onclick = async () => { close(); const n = await joinCircuit(me); toast(n ? `${n} carreras añadidas a tus retos` : 'Ya las tenías todas'); };
}
async function addEntreno0102() {
  const me = myId(); if (me !== ERG_ME) return; const NAME = 'For time run + SkiErg · Press banca';
  if (S.sessions.some((x) => x.user_id === me && x.day === '2027-01-02' && x.data?.name === NAME)) return;
  try { if (localStorage.getItem('ema-add-0102')) return; localStorage.setItem('ema-add-0102', '1'); } catch {}
  const data = { name: NAME, title: NAME, blocks: [], rounds: 1, parts: [
    { type: 'hibrido', data: { label: 'For time', rounds: 1, blocks: ['500 m run', '500 m SkiErg', '600 m run', '50 wall balls 6 kg', '700 m run', '20 toes to bar', '800 m run', '500 m SkiErg', '900 m run', '50 wall balls 6 kg', '1000 m run', '500 m SkiErg'] } },
    { type: 'hibrido', data: { label: 'Tras 5 min de descanso', rounds: 1, blocks: ['500 m run', '15 press banca inclinado 60 kg', '500 m SkiErg', '500 m run', '15 press banca cerrado 60 kg', '500 m SkiErg'] } } ] };
  const { data: row, error } = await sb.from('sessions').insert({ user_id: me, day: '2027-01-02', type: 'hibrido', data, rpe: null, note: null }).select().single();
  if (!error && row) { S.sessions.push(row); try { render(); } catch {} } else { try { localStorage.removeItem('ema-add-0102'); } catch {} }
}
async function addEntreno0101() {
  const me = myId(); if (me !== ERG_ME) return; const NAME = 'Remo + press · For time zancadas y BBJ';
  if (S.sessions.some((x) => x.user_id === me && x.day === '2027-01-01' && x.data?.name === NAME)) return;
  try { if (localStorage.getItem('ema-add-0101')) return; localStorage.setItem('ema-add-0101', '1'); } catch {}
  const data = { name: NAME, title: NAME, blocks: [], rounds: 1, parts: [
    { type: 'hibrido', data: { label: '10 rondas', blocks: ['500 m remo', '8 press militar 40 kg'], rounds: 10 } },
    { type: 'hibrido', data: { label: 'For time · 5 rondas', blocks: ['34 m zancadas 32 kg', '34 m burpee broad jumps'], rounds: 5, secs: 927 } },
    { type: 'fuerza', data: { label: 'Fuerza', title: '4 × press inclinado con 25 kg por lado' } } ] };
  const { data: row, error } = await sb.from('sessions').insert({ user_id: me, day: '2027-01-01', type: 'hibrido', data, rpe: null, note: 'For time de 5 rondas (34 m zancadas con 32 kg + 34 m burpee broad jumps) en 15:27.' }).select().single();
  if (!error && row) { S.sessions.push(row); try { render(); } catch {} } else { try { localStorage.removeItem('ema-add-0101'); } catch {} }
}
async function fixRec5k() {
  const me = myId(), t = (S.tests || []).find((z) => z.kind === 'time' && /^5\s*k(m)?$/i.test(z.name.trim())); if (!t || me !== ERG_ME) return;
  const ex = S.records.find((r) => r.user_id === me && r.test_id === t.id && r.day === '2026-12-27');
  if (ex) { if (!ex.splits) { const sp = { segs: [204, 217, 224, 226, 219] }; const { error } = await sb.from('records').update({ splits: sp, note: ex.note || '5K San Silvestre · Alboraya' }).eq('id', ex.id).eq('user_id', me); if (!error) { ex.splits = sp; try { render(); } catch {} } } return; }
  const { data, error } = await sb.from('records').insert({ user_id: me, test_id: t.id, value: 1093, day: '2026-12-27', note: '5K San Silvestre · Alboraya', splits: { segs: [204, 217, 224, 226, 219] } }).select().single();
  if (!error && data) { S.records.push(data); try { render(); } catch {} }
}
async function fixSled() {
  const me = myId(); for (const x of (S.sessions || []).filter((z) => z.user_id === me && z.id === 960)) {
    const t = JSON.stringify(x.data); if (!/75 kg añadidos \+ peso del trineo|HYOX|14 lb/.test(t)) continue;
    const data = JSON.parse(t.replace(/75 kg añadidos \+ peso del trineo/g, '75 kg en discos (3 × 25 kg) + peso del trineo').replace(/HYOX/g, 'HYROX').replace(/balón de 14 lb/g, 'balón de 6 kg'));
    const { error } = await sb.from('sessions').update({ data }).eq('id', x.id).eq('user_id', me); if (!error) x.data = data;
  }
}
// ---------- Logros al guardar una sesión ----------
let featBase = 0;
const _loadAll = loadAll;
loadAll = async function () { await _loadAll(); try { await fixSled(); } catch {} try { await fixRace(); } catch {} try { await fixRec5k(); } catch {} try { await fixRoma(); } catch {} try { await syncRaceRecords(); } catch {} try { await circuitQuique(); } catch {} try { await addEntreno0101(); } catch {} try { await addEntreno0102(); } catch {} try { await addRemoParejas(); } catch {} try { await dedupeRemo(); } catch {} setTimeout(() => { try { offerRemoEsther(); } catch {} try { offerRomaEsther(); } catch {} }, 2500); setTimeout(() => { try { circuitEsther(); } catch {} }, 9000); setTimeout(() => { try { showNews(); } catch {} }, 4000); try { await fixEsther5k(); } catch {} featBase = Math.max(featBase, 0, ...(S.sessions || []).filter((x) => x.user_id === myId()).map((x) => x.id)); S.__ready = true; try { if (S.me?.lang && !localStorage.getItem('ema-lang')) { localStorage.setItem('ema-lang', S.me.lang); if (S.me.lang !== LANG) location.reload(); } } catch {} };
function featCheck() {
  const me = myId(); if (!me || !S.sessions?.length || !S.__ready) return;
  const mine = S.sessions.filter((x) => x.user_id === me);
  const fresh = mine.filter((x) => x.id > featBase); if (!fresh.length) return;
  featBase = Math.max(featBase, ...fresh.map((x) => x.id));
  const x = fresh[fresh.length - 1], prev = mine.filter((z) => z.id < x.id), run = (z) => RUN_TYPES.includes(z.type) || z.type === 'hibrido';
  const feats = [], km = sesKm(x);
  if (run(x) && km >= 5 && prev.length) { const mx = Math.max(0, ...prev.filter(run).map(sesKm)); if (km > mx) feats.push([t$('Tu carrera más larga'), `${nf1(km)} km`, mx ? `+${nf1(km - mx)} km ${t$('sobre tu anterior')}` : '']); }
  const pace = (z) => { const k = sesKm(z), s = z.data?.secs; return RUN_TYPES.includes(z.type) && k >= 5 && s > 0 ? s / k : null; };
  const p = pace(x); if (p) { const bp = Math.min(...prev.map(pace).filter(Boolean)); if (isFinite(bp) && p < bp - 1) feats.push([t$('Tu ritmo más rápido en +5 km'), `${fmtVal(Math.round(p), 'time')}/km`, `−${Math.round(bp - p)} s/km`]); }
  const wk = (d) => mondayOf(d), wkKm = {}; mine.forEach((z) => (wkKm[wk(z.day)] = (wkKm[wk(z.day)] || 0) + sesKm(z)));
  const cur = wkKm[wk(x.day)] || 0, before = Math.max(0, ...Object.entries(wkKm).filter(([k]) => k !== wk(x.day)).map(([, v]) => v));
  if (cur >= 15 && cur > before && cur - km <= before) feats.push([t$('Tu semana con más km'), `${nf1(cur)} km`, `${t$('antes')}: ${nf1(before)} km`]);
  const n = mine.length; if ([10, 25, 50, 100, 150, 200, 300, 500, 1000].includes(n)) feats.push([`${n} ${t$('sesiones registradas')}`, String(n), t$('Constancia de verdad.')]);
  if (feats.length) setTimeout(() => celebrateFeat(feats, x), 450);
}
function celebrateFeat(feats, x) {
  if (document.querySelector('.pbx')) return;
  const [t, v, d] = feats[0];
  const ov = document.createElement('div'); ov.className = 'pbx';
  ov.innerHTML = `<div class="pbx-card"><div class="pbx-rays"></div><div class="pbx-medal"><img src="icons/ema/i36.webp" alt=""></div>
    <div class="pbx-k">${t$('Nuevo logro')}</div><div class="pbx-t">${esc(t)}</div><div class="pbx-v">${esc(v)}</div>${d ? `<div class="pbx-d">${esc(d)}</div>` : ''}
    ${feats.length > 1 ? `<div class="pbx-more">${feats.slice(1).map(([a, b]) => `<span>${esc(a)} · <b>${esc(b)}</b></span>`).join('')}</div>` : ''}
    <div class="pbx-b"><button class="btn ghost" id="pbx-share">${t$('Compartir')}</button><button class="btn pbx-go" id="pbx-ok">${t$('¡Vamos!')}</button></div></div>`;
  document.body.appendChild(ov); requestAnimationFrame(() => ov.classList.add('in')); haptic(30);
  setTimeout(() => confetti({ count: 160, power: 1.1 }), 220);
  const close = () => { ov.classList.remove('in'); setTimeout(() => ov.remove(), 250); };
  ov.querySelector('#pbx-ok').onclick = close; ov.addEventListener('click', (e) => { if (e.target === ov) close(); });
  ov.querySelector('#pbx-share').onclick = () => shareCard({ kind: 'pb', color: '#f5c76b', label: t$('Nuevo logro'), title: t, big: v, sub: d || '', day: x.day });
}

// ---------- Tu semana (resumen tipo historias, domingo y lunes) ----------
function wrapWeek() { const t = iso(new Date()), dw = (parseDay(t).getDay() + 6) % 7; const mon = dw === 0 ? addDays(mondayOf(t), -7) : mondayOf(t); return { mon, sun: addDays(mon, 6), live: dw !== 0 }; }
function wrapChip() {
  const t = iso(new Date()), dw = (parseDay(t).getDay() + 6) % 7; if (dw !== 6 && dw !== 0) return '';
  const { mon, sun } = wrapWeek(), n = (S.sessions || []).filter((x) => x.user_id === myId() && x.day >= mon && x.day <= sun).length; if (!n) return '';
  return `<button class="wrap-chip" data-act="wrap-open"><span>✦</span><b>${t$('Tu semana')}</b><small>${t$('en 5 pantallas')}</small></button>`;
}
async function openWrap() {
  const { mon, sun } = wrapWeek(), me = myId();
  const L = (S.sessions || []).filter((x) => x.user_id === me && x.day >= mon && x.day <= sun);
  let G0 = []; try { const r = await sb.from('sessions').select('user_id,day,type,data').gte('day', mon).lte('day', sun).limit(1000); G0 = r.data || []; } catch {}
  const km = L.reduce((a, x) => a + sesKm(x), 0), min = L.reduce((a, x) => a + sesMin(x), 0), days = new Set(L.map((x) => x.day)).size;
  const best = [...L].sort((a, b) => sesKm(b) - sesKm(a) || sesMin(b) - sesMin(a))[0];
  const pw = addDays(mon, -7), P = (S.sessions || []).filter((x) => x.user_id === me && x.day >= pw && x.day < mon), pkm = P.reduce((a, x) => a + sesKm(x), 0);
  const byU = {}; G0.forEach((x) => { byU[x.user_id] = (byU[x.user_id] || 0) + sesKm(x); }); const rank = Object.entries(byU).sort((a, b) => b[1] - a[1]).filter(([, v]) => v > 0);
  const pos = rank.findIndex(([u]) => u === me) + 1, st = typeof streakDays === 'function' ? streakDays() : 0;
  const rng = `${parseDay(mon).getDate()} – ${parseDay(sun).toLocaleDateString('es-ES', { day: 'numeric', month: 'long' })}`;
  const dots = [0, 1, 2, 3, 4, 5, 6].map((i) => { const d = addDays(mon, i); return `<i class="${L.some((x) => x.day === d) ? 'on' : ''}">${DOW[i]}</i>`; }).join('');
  const slides = [
    `<div class="wr-k">${t$('Tu semana')}</div><div class="wr-r">${esc(rng)}</div><div class="wr-big">${nf1(km)}<small>km</small></div><div class="wr-s">${L.length} ${t$(L.length === 1 ? 'sesión' : 'sesiones')}${pkm ? ` · ${km >= pkm ? '▲' : '▼'} ${nf1(Math.abs(km - pkm))} km ${t$('vs la anterior')}` : ''}</div>`,
    `<div class="wr-k">${t$('Tiempo entrenando')}</div><div class="wr-big">${Math.floor(min / 60)}<small>h</small> ${Math.round(min % 60)}<small>min</small></div><div class="wr-dots">${dots}</div><div class="wr-s">${days} ${t$(days === 1 ? 'día activo' : 'días activos')}</div>`,
    best ? `<div class="wr-k">${t$('Tu mejor sesión')}</div><div class="wr-t">${esc(runTitle?.(best) || sessionTitle(best))}</div><div class="wr-big sm">${sesKm(best) ? nf1(sesKm(best)) + '<small>km</small>' : Math.round(sesMin(best)) + '<small>min</small>'}</div><div class="wr-s">${esc(niceDate(best.day))} · ${esc(typeLabel(best, STYPES[best.type] || STYPES.fuerza))}</div>` : '',
    `<div class="wr-k">${t$('Racha')}</div><div class="wr-big">${st}<small>${t$(st === 1 ? 'día' : 'días')}</small></div><div class="wr-s">${st >= 7 ? t$('Esto ya es costumbre.') : st >= 3 ? t$('Sigue así, va cogiendo forma.') : t$('La próxima semana, a por más.')}</div>`,
    rank.length > 1 ? `<div class="wr-k">${t$('El grupo')}</div><div class="wr-rank">${rank.slice(0, 5).map(([u, v], i) => `<div class="${u === me ? 'me' : ''}"><span>${i + 1}</span><span class="wr-av">${avatarOf(u)}</span><b>${u === me ? t$('Tú') : esc(shortName(u))}</b><em>${nf1(v)} km</em></div>`).join('')}</div><div class="wr-s">${pos === 1 ? t$('Has ganado la semana 🏆') : pos ? `${t$('Puesto')} ${pos} ${t$('de')} ${rank.length}` : ''}</div>` : '',
  ].filter(Boolean);
  const ov = document.createElement('div'); ov.className = 'wr';
  ov.innerHTML = `<div class="wr-bars">${slides.map(() => '<i><b></b></i>').join('')}</div><button class="wr-x" aria-label="Cerrar">×</button>
    ${slides.map((h, i) => `<section class="wr-sl wr-${i}">${h}</section>`).join('')}
    <div class="wr-foot"><button class="btn ghost" id="wr-share">${G.share} ${t$('Compartir')}</button></div>`;
  document.body.appendChild(ov); requestAnimationFrame(() => ov.classList.add('in'));
  let i = 0, tm = null; const bars = ov.querySelectorAll('.wr-bars b');
  const go = (n) => { i = Math.max(0, Math.min(slides.length - 1, n)); ov.querySelectorAll('.wr-sl').forEach((s, k) => s.classList.toggle('on', k === i)); bars.forEach((b, k) => { b.style.transition = 'none'; b.style.width = k < i ? '100%' : '0'; }); requestAnimationFrame(() => { bars[i].style.transition = 'width 5s linear'; bars[i].style.width = '100%'; }); clearTimeout(tm); tm = setTimeout(() => (i < slides.length - 1 ? go(i + 1) : null), 5000); haptic(6); };
  const close = () => { clearTimeout(tm); ov.classList.remove('in'); setTimeout(() => ov.remove(), 250); };
  ov.addEventListener('click', (e) => { if (e.target.closest('.wr-x')) return close(); if (e.target.closest('#wr-share')) return shareCard({ kind: 'semana', color: '#f5c76b', label: t$('Mi semana'), title: rng, big: `${nf1(km)} km`, sub: `${L.length} ${t$('sesiones')} · ${Math.floor(min / 60)}h ${Math.round(min % 60)}min`, kpis: [[String(days), t$('días')], [String(st), t$('racha')], [pos ? '#' + pos : '—', t$('grupo')]], day: sun }); go(e.clientX < innerWidth / 3 ? i - 1 : i + 1); });
  go(0);
}

// ---------- Bienvenida para quien entra por primera vez ----------
function onboarding() {
  try { if (localStorage.getItem('ema-onb') || (S.sessions || []).length || !S.me?.id) return; } catch { return; }
  const P = [
    ['i25', t$('Bienvenido a EnMovimientoAprendo'), t$('Tu diario de entrenos y el de tu grupo: carreras, HYROX, fuerza y todo lo que hagas.')],
    ['i33', t$('Registra en segundos'), t$('Pulsa «Registrar», cuenta lo que has hecho por voz o sube una captura del reloj o de Strava. La IA lo ordena por ti.')],
    ['i36', t$('Pica a tu grupo'), t$('Marcas, ranking, retos y reacciones. Cada entreno suma a tu semana y a la del grupo.')],
  ];
  const ov = document.createElement('div'); ov.className = 'onb';
  ov.innerHTML = `${P.map(([img, t, d], i) => `<section class="onb-s ${i ? '' : 'on'}"><img src="icons/ema/${img}.webp" alt=""><h2>${esc(t)}</h2><p>${esc(d)}</p></section>`).join('')}
    <div class="onb-d">${P.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div><button class="btn block big" id="onb-n">${t$('Siguiente')}</button><button class="link onb-k" id="onb-k">${t$('Saltar')}</button>`;
  document.body.appendChild(ov); requestAnimationFrame(() => ov.classList.add('in'));
  let i = 0; const done = () => { try { localStorage.setItem('ema-onb', '1'); } catch {} ov.classList.remove('in'); setTimeout(() => ov.remove(), 250); };
  ov.querySelector('#onb-k').onclick = done;
  ov.querySelector('#onb-n').onclick = () => { if (i === P.length - 1) return done(); i++; ov.querySelectorAll('.onb-s').forEach((s, k) => s.classList.toggle('on', k === i)); ov.querySelectorAll('.onb-d i').forEach((s, k) => s.classList.toggle('on', k === i)); if (i === P.length - 1) ov.querySelector('#onb-n').textContent = t$('Empezar'); haptic(8); };
}

// ---------- Sin conexión ----------
function netBar(on) {
  let b = document.getElementById('netbar');
  if (on) { b?.classList.remove('in'); setTimeout(() => b?.remove(), 300); return; }
  if (!b) { b = document.createElement('div'); b.id = 'netbar'; document.body.appendChild(b); }
  b.innerHTML = `<span class="nb-d"></span>${t$('Sin conexión. Ves lo último guardado; lo nuevo no se guardará hasta que vuelva internet.')}`; requestAnimationFrame(() => b.classList.add('in'));
}
addEventListener('offline', () => netBar(false)); addEventListener('online', () => { netBar(true); toast(t$('Conexión recuperada')); });
if (navigator.onLine === false) setTimeout(() => netBar(false), 600);
{ const of = window.fetch.bind(window); window.fetch = async (...a) => { try { return await of(...a); } catch (e) { const u = String(a[0]?.url || a[0] || ''); if (/supabase\.co/.test(u)) { if (!navigator.onLine) netBar(false); else if (!/GET/i.test(a[1]?.method || 'GET')) toast(t$('No se pudo conectar. Inténtalo de nuevo.')); } throw e; } }; }

// ---------- Ajustes: idioma, privacidad y exportar datos ----------
const _openSettings = openSettings;
openSettings = function () {
  _openSettings(); const bg = document.querySelector('.sheet-bg.st-sheet'); if (!bg) return;
  const me = S.me || {}, save = bg.querySelector('#st-save'); if (!save) return;
  const box = document.createElement('div'); box.className = 'st-box st-more';
  box.innerHTML = `<div class="st-row"><span>${t$('Idioma')}</span><div class="st-seg" id="st-lang"><button data-l="es" class="${LANG === 'es' ? 'on' : ''}">Español</button><button data-l="en" class="${LANG === 'en' ? 'on' : ''}">English</button></div></div>
    <div class="st-row"><span>${t$('El grupo ve mis entrenos')}</span><button class="st-tg ${me.share_sessions !== false ? 'on' : ''}" id="st-shs"><i></i></button></div>
    <div class="st-row"><span>${t$('Mis marcas salen en el ranking')}</span><button class="st-tg ${me.share_records !== false ? 'on' : ''}" id="st-shr"><i></i></button></div>
    ${PUSH_READY ? '' : '<!--'}<div class="st-row"><span>${t$('Avisarme cuando entrene el grupo')}</span><button class="st-tg ${pushOn() ? 'on' : ''}" id="st-push"><i></i></button></div>${PUSH_READY ? '' : '-->'}
    <button class="st-row" id="st-exp"><span style="color:#fff">${t$('Exportar mis datos')}</span><span class="muted">JSON · CSV ›</span></button>`;
  save.parentNode.insertBefore(box, save.nextSibling);
  const tg = (id, col) => { bg.querySelector(id).onclick = async (e) => { const b = e.currentTarget, on = !b.classList.contains('on'); b.classList.toggle('on', on); const { error } = await sb.from('profiles').update({ [col]: on }).eq('id', me.id); if (error) { b.classList.toggle('on', !on); return toast(t$('No se pudo guardar')); } me[col] = on; toast(on ? t$('Visible para el grupo') : t$('Solo lo ves tú')); }; };
  tg('#st-shs', 'share_sessions'); tg('#st-shr', 'share_records');
  bg.querySelector('#st-lang').onclick = async (e) => { const b = e.target.closest('[data-l]'); if (!b || b.dataset.l === LANG) return; try { localStorage.setItem('ema-lang', b.dataset.l); } catch {} try { await sb.from('profiles').update({ lang: b.dataset.l }).eq('id', me.id); } catch {} location.reload(); };
  bg.querySelector('#st-exp').onclick = exportData;
  if (bg.querySelector('#st-push')) bg.querySelector('#st-push').onclick = async (e) => { const b = e.currentTarget; if (b.classList.contains('on')) { await pushUnsubscribe(); b.classList.remove('on'); } else if (await pushSubscribe()) { b.classList.add('on'); toast(t$('Avisos activados')); } };
};
async function exportData() {
  const me = myId(); toast(t$('Preparando tus datos…'));
  const [ses, rec, plan, pi] = await Promise.all([sb.from('sessions').select('*').eq('user_id', me).order('day'), sb.from('records').select('*').eq('user_id', me).order('day'), sb.from('plan_items').select('*').eq('user_id', me).order('day'), sb.from('prog_items').select('*').eq('user_id', me).order('day')]);
  const tests = Object.fromEntries((S.tests || []).map((t) => [t.id, t.name]));
  const dump = { exported_at: new Date().toISOString(), profile: { ...(S.me || {}), avatar: undefined }, sessions: ses.data || [], records: (rec.data || []).map((r) => ({ ...r, test: tests[r.test_id] })), plan: plan.data || [], program_items: pi.data || [] };
  const q = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const csv = ['fecha,tipo,titulo,km,minutos,esfuerzo,nota', ...(ses.data || []).map((x) => [x.day, x.type, sessionTitle(x), sesKm(x) || '', Math.round(sesMin(x)) || '', x.rpe || '', x.note || ''].map(q).join(','))].join('\n');
  const dl = (name, text, type) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000); };
  const d = iso(new Date()); dl(`enmovimientoaprendo-${d}.json`, JSON.stringify(dump, null, 2), 'application/json'); setTimeout(() => dl(`entrenos-${d}.csv`, '\ufeff' + csv, 'text/csv'), 400);
}

// ---------- Enganches con el resto de la app ----------
document.addEventListener('click', (e) => { const b = e.target.closest('[data-act="wrap-open"]'); if (b) { e.stopPropagation(); haptic(10); openWrap(); } }, true);
const _render = render;
render = function () { _render(); try { if (S.tab === 'hoy' && S.me) { const q = document.querySelector('#app .quote'); if (q && !document.querySelector('#app .fd') && S.feed?.length) q.insertAdjacentHTML('beforebegin', feedHtml()); const top = document.querySelector('#app .hx'); if (top && !document.querySelector('#app .wrap-chip')) { const c = wrapChip(); if (c) top.insertAdjacentHTML('beforebegin', c); } if (top && !document.querySelector('#app .act')) { const a = activityHtml(); if (a) top.insertAdjacentHTML('beforebegin', a); } } badgeCards(document.getElementById('app')); featCheck(); if (LANG === 'en') i18nApply(document.getElementById('app')); } catch (err) { console.error(err); } };
let feedT = 0; setInterval(() => { if (S.session && Date.now() - feedT > 60000 && document.visibilityState === 'visible') { feedT = Date.now(); loadFeed().then(() => { if (S.tab === 'hoy' && !document.querySelector('.sheet-bg')) render(); }); } }, 2000);
setTimeout(() => { if (S.me) onboarding(); }, 1500);

// ---------- Avisos push: «X ya ha entrenado. ¿Y tú?» ----------
const VAPID_PUBLIC = 'BG-2kLwXjFtyZ1rZrfTPjzDQdmXMXPbEu-zi3jmLtWGMec3EPIALSbaUMh4x-psD2oqZbsXn5qkkIwKfj8PR-cU';
const PUSH_READY = false; // se activa cuando estén las tablas y la clave en Vercel
const pushOk = () => PUSH_READY && 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
async function pushSubscribe() {
  if (!pushOk()) { toast(t$('Tu móvil no admite avisos. En iPhone, añade la app a la pantalla de inicio.')); return false; }
  const perm = await Notification.requestPermission();
  if (perm !== 'granted') { toast(t$('Avisos bloqueados. Actívalos en los ajustes del móvil.')); return false; }
  const reg = await navigator.serviceWorker.ready;
  const key = Uint8Array.from(atob(VAPID_PUBLIC.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
  const sub = (await reg.pushManager.getSubscription()) || (await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: key }));
  const j = sub.toJSON();
  const { error } = await sb.from('push_subs').upsert({ endpoint: j.endpoint, user_id: S.me.id, sub: j });
  if (error) { toast(t$('No se pudieron activar los avisos')); return false; }
  try { localStorage.setItem('ema-push', 'on'); } catch {}
  return true;
}
async function pushUnsubscribe() {
  try { const reg = await navigator.serviceWorker.ready; const sub = await reg.pushManager.getSubscription(); if (sub) { await sb.from('push_subs').delete().eq('endpoint', sub.endpoint); await sub.unsubscribe(); } } catch {}
  try { localStorage.setItem('ema-push', 'off'); } catch {}
}
const pushOn = () => pushOk() && Notification.permission === 'granted' && (() => { try { return localStorage.getItem('ema-push') === 'on'; } catch { return false; } })();
// Tras guardar un entreno de hoy, avisa al grupo (el servidor decide a quién: solo a quien no ha entrenado hoy, un aviso al día)
let pushT = 0;
function pushGroup() { if (!PUSH_READY) return;
  clearTimeout(pushT);
  pushT = setTimeout(async () => { try { const tk = S.session?.access_token || (await sb.auth.getSession()).data.session?.access_token; if (tk) fetch('/api/notify', { method: 'POST', headers: { Authorization: 'Bearer ' + tk } }); } catch {} }, 2500);
}
{ const of = window.fetch; window.fetch = async (...a) => {
    const r = await of(...a);
    try { const u = String(a[0]?.url || a[0] || ''), o = a[1] || {}; if (r.ok && /\/rest\/v1\/sessions(\?|$)/.test(u) && /POST/i.test(o.method || a[0]?.method || '') && String(o.body || '').includes(iso(new Date()))) pushGroup(); } catch {}
    return r; }; }
// Invitación única para activar los avisos
function pushInvite() {
  if (!pushOk() || Notification.permission !== 'default' || !S.me) return;
  try { if (localStorage.getItem('ema-push')) return; } catch { return; }
  if (document.querySelector('#pushinv')) return;
  const d = document.createElement('div'); d.id = 'pushinv';
  d.innerHTML = `<div class="pi-t"><b>${t$('¿Te avisamos cuando entrene el grupo?')}</b><span>${t$('Un aviso como mucho al día, solo si tú aún no has entrenado.')}</span></div><div class="pi-b"><button class="pi-no">${t$('Ahora no')}</button><button class="pi-si">${t$('Activar')}</button></div>`;
  document.body.appendChild(d); requestAnimationFrame(() => d.classList.add('in'));
  const close = () => { d.classList.remove('in'); setTimeout(() => d.remove(), 300); };
  d.querySelector('.pi-no').onclick = () => { try { localStorage.setItem('ema-push', 'off'); } catch {} close(); };
  d.querySelector('.pi-si').onclick = async () => { close(); if (await pushSubscribe()) toast(t$('Avisos activados')); };
}
setTimeout(pushInvite, 6000);
// Al abrir desde un aviso, ir a lo del grupo
if (/[?&]ver=grupo/.test(location.search)) { try { history.replaceState(null, '', '/'); } catch {} setTimeout(() => { if (typeof S !== 'undefined') { S.tab = 'ses'; try { render(); } catch {} } }, 1200); }

// ---------- Ergómetros y wall balls de la semana (pantalla de inicio, solo Quique) ----------
const ERG_ME = '99c4aef7-352b-4fe9-aded-58c75a4980b2';
function sesItems(x) {
  const out = [], d = x.data || {};
  const add = (name, unit, q) => { if (q > 0) out.push({ name, unit, q }); };
  const one = (type, dd) => {
    if (type === 'hibrido' && dd.parts) return dd.parts.forEach((pp) => one(pp.type, pp.data || {}));
    if (type === 'fuerza' && dd.sport) { const n = CARDIO[dd.sport] || ''; if (dd.ckm) add(n, 'm', dd.ckm * 1000); return; }
    if (type === 'fuerza') { const G = supersets(dd.title || ''); if (G) G.forEach((g) => g.items.forEach((b) => b.qty != null && add(b.name, b.unit || '', b.qty * (g.sets || 1)))); return; }
    if (type === 'hibrido') return partTotals([{ type, data: dd }]).forEach((o) => add(o.name, o.unit, o.q));
    if (type === 'amrap' && ladderRows({ type, data: dd })) return partTotals([{ type, data: dd }]).forEach((o) => add(o.name, o.unit, o.q));
    if (type === 'emom' || type === 'amrap') { const R = type === 'emom' ? (dd.rounds ?? Math.floor((dd.min || 0) / emomEvery(dd))) : dd.rounds || 1; splitBlocks(dd.work || '').blocks.map(parseBlock).forEach((b) => b.qty != null && add(b.name, b.unit, b.qty * R)); }
  };
  one(x.type, d);
  return out;
}
function ergWeek(list) {
  const T = { ski: 0, remo: 0, bike: 0, wb: 0 };
  list.forEach((x) => sesItems(x).forEach((o) => { const n = o.name.toLowerCase(), m = o.unit === 'km' ? o.q * 1000 : o.unit === 'm' ? o.q : 0;
    if (/ski/.test(n) && /\bremo\b|row/.test(n)) { T.ski += m / 2; T.remo += m / 2; } else if (/ski/.test(n)) T.ski += m; else if (/\bremo\b|rowing|\brow\b|rower/.test(n)) T.remo += m; else if (/bike ?erg|assault|echo bike|air ?bike|bicicleta|bici\b/.test(n)) T.bike += m;
    else if (/wall ?balls?/.test(n) && (!o.unit || o.unit === 'x' || o.unit === 'reps')) T.wb += o.q; }));
  return T;
}
function ergSide(wk) {
  const T = ergWeek(wk), f = (m) => (m >= 1000 ? `${(m / 1000).toLocaleString('es-ES', { maximumFractionDigits: 2 })}<small> km</small>` : `${Math.round(m)}<small> m</small>`);
  const L = [T.ski >= 1500 && ['SkiErg', f(T.ski), 'ski'], T.remo >= 1500 && ['Remo', f(T.remo), 'remo'], T.bike >= 1500 && ['Bike', f(T.bike), 'bike erg'], T.wb > 0 && ['Wall balls', `${Math.round(T.wb)}`, 'wall balls']].filter(Boolean);
  return L.length ? `<div class="hx-ergs">${L.map(([l, v, ic]) => `<div><i>${blockIcon(ic)}</i><b>${v}</b><span>${l}</span></div>`).join('')}</div>` : '';
}
function ergChips(wk) {
  if (S.me?.id !== ERG_ME) return '';
  const T = ergWeek(wk), f = (m) => (m >= 1000 ? `${(m / 1000).toLocaleString('es-ES', { maximumFractionDigits: 2 })}<small> km</small>` : `${Math.round(m)}<small> m</small>`);
  const L = [T.ski >= 1500 && ['SkiErg', f(T.ski), 'ski'], T.remo >= 1500 && ['Remo', f(T.remo), 'remo'], T.bike >= 1500 && ['Bike', f(T.bike), 'bike erg'], T.wb > 0 && ['Wall balls', `${Math.round(T.wb)}`, 'wall balls']].filter(Boolean);
  if (!L.length) return '';
  return `<div class="hx-erg">${L.map(([l, v, ic]) => `<div><i>${blockIcon(ic)}</i><b>${v}</b><span>${l}</span></div>`).join('')}</div>`;
}

// ---------- Escena a pantalla completa en la ficha: mapa del sitio o foto de ambiente ----------
const SCENE_PICS = new Set(['rodaje', 'tirada-larga', 'series', 'fartlek', 'carrera', 'remo', 'skierg', 'bici', 'trineo', 'wall-balls', 'burpees', 'zancadas', 'fuerza', 'emom']); // fotos disponibles en icons/scene/<clave>.webp
const GEO_KNOWN = { 'roma': [41.8933, 12.4829], 'alboraya': [39.4997, -0.3525], "l'eliana": [39.5660, -0.5285], 'valencia': [39.4699, -0.3763], 'vigo': [42.2406, -8.7207], 'bilbao': [43.2630, -2.9350], 'madrid': [40.4168, -3.7038] };
function geoCache() { try { return JSON.parse(localStorage.getItem('ema-geo') || '{}'); } catch { return {}; } }
async function geoPlace(place) {
  const k = String(place).toLowerCase().split(',')[0].trim(); if (GEO_KNOWN[k]) return GEO_KNOWN[k];
  const c = geoCache(); if (c[k]) return c[k];
  try {
    const r = await fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1&q=' + encodeURIComponent(place), { headers: { 'Accept-Language': 'es' } });
    const j = await r.json(); if (!j[0]) return null; const ll = [Number(j[0].lat), Number(j[0].lon)];
    c[k] = ll; try { localStorage.setItem('ema-geo', JSON.stringify(c)); } catch {} return ll;
  } catch { return null; }
}
function sceneTiles({ route, ll }, W, H, fitH) {
  const X = (lo, z) => ((lo + 180) / 360) * 256 * 2 ** z, Y = (la, z) => { const s = Math.sin((la * Math.PI) / 180); return (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * 256 * 2 ** z; };
  let z = 14, cx, cy;
  if (route) {
    const lat = route.map((p) => p[0]), lon = route.map((p) => p[1]); z = 17;
    while (z > 3 && (X(Math.max(...lon), z) - X(Math.min(...lon), z) > W - 64 || Y(Math.min(...lat), z) - Y(Math.max(...lat), z) > fitH - 48)) z--;
    cx = (X(Math.min(...lon), z) + X(Math.max(...lon), z)) / 2; cy = (Y(Math.min(...lat), z) + Y(Math.max(...lat), z)) / 2;
  } else { cx = X(ll[1], z); cy = Y(ll[0], z); }
  const ox = cx - W / 2, oy = cy - fitH / 2 - 24, T = [];
  for (let tx = Math.floor(ox / 256); tx <= Math.floor((ox + W) / 256); tx++) for (let ty = Math.floor(oy / 256); ty <= Math.floor((oy + H) / 256); ty++) T.push(`<img src="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/${z}/${ty}/${tx}" style="left:${tx * 256 - ox}px;top:${ty * 256 - oy}px" alt="" onerror="this.remove()">`);
  let svg = '';
  if (route) {
    const pts = route.map(([la, lo]) => `${(X(lo, z) - ox).toFixed(1)},${(Y(la, z) - oy).toFixed(1)}`), [sx, sy] = pts[0].split(','), [ex, ey] = pts[pts.length - 1].split(',');
    svg = `<svg viewBox="0 0 ${W} ${H}" style="width:${W}px;height:${H}px"><polyline points="${pts.join(' ')}" class="rm-g"/><polyline points="${pts.join(' ')}" class="rm-l"/><circle cx="${sx}" cy="${sy}" r="5" class="rm-s"/><circle cx="${ex}" cy="${ey}" r="5" class="rm-e"/></svg>`;
  } else svg = `<i class="scn-pin" style="left:${W / 2}px;top:${fitH / 2 + 24}px"></i>`;
  return `<div class="scn-map">${T.join('')}${svg}</div><span class="scn-at">© Esri · HERE · OpenStreetMap</span>`;
}
function sceneKey(x) {
  const d = x.data || {};
  if (d.race) return 'carrera';
  if (x.type === 'larga') return 'tirada-larga';
  if (x.type === 'fartlek') return 'fartlek';
  if (x.type === 'rodaje') return 'rodaje';
  if (x.type === 'series') return 'series';
  if (x.type === 'fuerza' && d.sport) return { remo: 'remo', ski: 'skierg', bici: 'bici' }[d.sport] || 'rodaje';
  // El ejercicio que más pesa en la sesión decide la foto (metros/10 o repeticiones, por rondas)
  const groups = [];
  if (Array.isArray(d.parts)) d.parts.forEach((p) => { const pd = p.data || {}; groups.push([pd.blocks?.length ? pd.blocks : splitBlocks(pd.work || pd.title || '').blocks, pd.rounds || 1]); });
  if (d.blocks?.length) groups.push([d.blocks, d.rounds || 1]);
  if (d.work) groups.push([splitBlocks(d.work).blocks, d.rounds || (d.min && emomEvery(d) ? Math.floor(d.min / emomEvery(d)) : 1)]);
  if (!groups.length && d.title) { const fb = splitBlocks(d.title); groups.push([fb.blocks, fb.rounds || 1]); }
  const K = [['trineo', /sled|trineo/], ['wall-balls', /wall ?ball/], ['burpees', /burpee|broad jump/], ['zancadas', /zancada|lunge|sandbag|saco/], ['skierg', /ski|esqu/], ['remo', /\bremo\b|row/], ['bici', /bici|bike/], ['fuerza', /sentadilla|squat|press|muerto|deadlift|barra|clean|snatch|thruster/]];
  const W = {}; for (const [bl, r] of groups) for (const raw of bl || []) { const b = parseBlock(raw), n = String(b.name || raw).toLowerCase(); const hit = K.find(([, re]) => re.test(n)); if (!hit) continue; const q = b.qty || 1, w = (b.unit === 'km' ? q * 100 : b.unit === 'm' ? q / 10 : q) * r; W[hit[0]] = (W[hit[0]] || 0) + w; }
  const best = Object.keys(W).sort((a2, b2) => W[b2] - W[a2])[0];
  if (best) return best;
  if (x.type === 'fuerza') return 'fuerza';
  if (x.type === 'emom' || x.type === 'amrap') return 'emom';
  return 'trineo';
}
function sceneInto(bg, x) {
  const sh = bg.querySelector('.sheet'); if (!sh || sh.querySelector('.scn')) return;
  const d = x.data || {}, W = sh.clientWidth || Math.min(560, innerWidth), H = 420, fitH = 170, key = sceneKey(x);
  const el = document.createElement('div'); el.className = `scn scn-${key}`; el.style.setProperty('--c', stOf(x).color);
  sh.classList.add('has-scn'); sh.prepend(el);
  const amb = () => { el.classList.add(SCENE_PICS.has(key) ? 'scn-pic' : 'scn-amb'); if (SCENE_PICS.has(key)) el.innerHTML = `<img class="scn-img" src="icons/scene/${key}.webp" alt="" onerror="this.remove()">`; };
  if (d.route?.length > 1) { el.classList.add('scn-mapv'); el.innerHTML = sceneTiles({ route: d.route }, W, H, fitH); bg.querySelector('.rm-wrap')?.remove(); return; }
  if (d.place) {
    amb();
    geoPlace(d.place).then((ll) => { if (!ll || !el.isConnected) return; el.className = `scn scn-${key} scn-mapv`; el.innerHTML = sceneTiles({ ll }, W, H, fitH); });
    return;
  }
  amb();
}
{ const _os2 = openSummary; openSummary = function (x, fresh) { const bg = _os2(x, fresh); try { sceneInto(bg, x); } catch (e) { console.error(e); } return bg; }; }

// ---------- Novedades de la versión + buzón de sugerencias ----------
const NEWS_ID = 'news-194';
const NEWS = [
  ['Cada entreno con su foto', 'La del ejercicio principal, o el mapa si es una carrera.'],
  ['20 iconos nuevos', 'Press, dominadas, comba, trineo, SkiErg, remo…'],
  ['Carreras de verdad', 'Con lugar y desnivel, y directas a tus marcas.'],
  ['Retos con cuenta atrás', 'Y la clasificación en cuanto se corren.'],
  ['Compartir renovado', 'Tarjeta para stories con parciales y récord.'],
];
function showNews(tries = 0) {
  if (!S.me?.id) return;
  try { if (localStorage.getItem('ema-' + NEWS_ID) || !localStorage.getItem('ema-onb') && !(S.sessions || []).some((x) => x.user_id === myId())) return; } catch { return; }
  if (document.querySelector('.sheet-bg, .onb, #pushinv')) { if (tries < 6) setTimeout(() => showNews(tries + 1), 5000); return; }
  try { localStorage.setItem('ema-' + NEWS_ID, '1'); } catch {}
  const bg = sheet(`<div class="nws"><div class="nws-k">${t$('Novedades')}</div><h3 class="nws-h">${t$('Lo nuevo en la app')}</h3>
    <div class="nws-l">${NEWS.map(([a, b], i) => `<div class="nws-i" style="--d:${i * 60}ms"><span class="nws-n">${i + 1}</span><div><b>${t$(a)}</b><p>${t$(b)}</p></div></div>`).join('')}</div>
    <form class="nws-f"><label for="nws-t">${t$('¿Qué mejorarías?')}</label><textarea id="nws-t" rows="3" maxlength="2000" placeholder="${t$('Una idea, algo que falla, algo que echas en falta…')}"></textarea>
    <div class="nws-b"><button type="button" class="btn ghost nws-x">${t$('Ahora no')}</button><button type="submit" class="btn nws-s">${t$('Enviar')}</button></div></form></div>`);
  const f = bg.querySelector('.nws-f'), ta = f.querySelector('textarea');
  bg.querySelector('.nws-x').onclick = () => bg.remove();
  f.addEventListener('submit', async (e) => {
    e.preventDefault(); const body = ta.value.trim(); if (!body) { bg.remove(); return; }
    const btn = f.querySelector('.nws-s'); btn.disabled = true;
    const { error } = await sb.from('feedback').insert({ body, version: NEWS_ID });
    btn.disabled = false; if (error) return toast(t$('No se pudo enviar'));
    bg.remove(); haptic(12); toast(t$('Recibido. Gracias'));
  });
}
