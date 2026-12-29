export const money = n => new Intl.NumberFormat('ru-RU',{style:'currency',currency:'RUB',maximumFractionDigits:0}).format(Number(n||0));
export const num = n => new Intl.NumberFormat('ru-RU').format(Number(n||0));
export const today = () => { const d=new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; };
export const localDateTime = d => d ? new Date(d).toLocaleString('ru-RU',{dateStyle:'short',timeStyle:'short'}) : '—';
export const stageLabels = {planted:'Посажено',cut:'Срезано',treated:'Обработано',prepared:'Заготовлено',ready:'Готово к продаже',sold:'Продано',waste:'Потери / брак'};
export const kindLabels = {planting:'Посадка',harvest:'Срезка',treatment:'Обработка',preparation:'Заготовка',ready_for_sale:'Готово к продаже',sale:'Продажа',loss:'Потери',adjustment_in:'Приход',adjustment_out:'Списание',sale_reversal:'Возврат после коррекции'};
export function csvSafe(v){return String(v??'').replace(/[\r\n]+/g,' ').trim()}
export function idempotencyKey(){return crypto.randomUUID()}
export function cultivarGradient(c){const stops=Array.isArray(c?.color_stops)?c.color_stops:['#E8A6B7'];return `linear-gradient(135deg, ${stops.join(', ')})`}
