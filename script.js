// Время события с московским смещением
const eventDate = Date.parse('2027-02-20T18:00:00+03:00');
function countdown(){
 const seconds = Math.ceil((eventDate-Date.now())/1000);
 const pad = n=>String(Math.floor(n)).padStart(2,'0');
 document.querySelector('#time').textContent = seconds>0 ?
 'До встречи · '+Math.floor(seconds/86400)+' дн. '+pad(seconds/3600%24)+':'+pad(seconds/60%60)+':'+pad(seconds%60) :
 seconds > -21600 ? 'Вечер уже начался!' : 'Спасибо за этот вечер!';
}
countdown(); setInterval(countdown,1000);
// Ответ остаётся в браузере
const panel=document.querySelector('#response'),field=panel.querySelector('textarea'),notice=panel.querySelector('p');
const choices=document.querySelectorAll('[data-reply]');
choices.forEach(btn=>btn.onclick=()=>{
 choices.forEach(b=>{b.classList.toggle('selected',b===btn);b.setAttribute('aria-pressed',String(b===btn))});
 field.value=btn.dataset.reply; panel.hidden=false; notice.textContent='';panel.scrollIntoView({block:'nearest'});
});
document.querySelector('#copy').onclick=async()=>{
 try{await navigator.clipboard.writeText(field.value);notice.textContent='Скопировано. Вставь ответ в чат с Алисой.'}
 catch{field.select();notice.textContent='Скопируй выделенный текст и вставь его в чат.'}
};
const saveDate = document.querySelector('a[download]');
const calendarData = 'QkVHSU46VkNBTEVOREFSDQpWRVJTSU9OOjIuMA0KUFJPRElEOi0vL01vbWVudC8vQmlydGhkYXkvL1JVDQpCRUdJTjpWRVZFTlQNClVJRDpjaGVycnkyNS0yMDI3QG1vbWVudC5leGFtcGxlDQpEVFNUQU1QOjIwMjYxMjI1VDE1MDAwMFoNCkRUU1RBUlQ6MjAyNzAyMjBUMTUwMDAwWg0KRFRFTkQ6MjAyNzAyMjBUMjEwMDAwWg0KU1VNTUFSWTrQlNC10LzQviDigJQg0JTQtdC90Ywg0YDQvtC20LTQtdC90LjRjyDQkNC70LjRgdGLDQpMT0NBVElPTjrQm9C+0YTRgiDQktC40YjQvdGPICjQstGL0LzRi9GI0LvQtdC90L3Ri9C5INCw0LTRgNC10YEpDQpFTkQ6VkVWRU5UDQpFTkQ6VkNBTEVOREFSDQo=';
saveDate.onclick = () => {
 if (!saveDate.href.startsWith('blob:')) {
   const bytes = Uint8Array.from(atob(calendarData), x=>x.charCodeAt(0));
   saveDate.href = URL.createObjectURL(new Blob([bytes],{type:'text/calendar;charset=utf-8'}));
 }
};
