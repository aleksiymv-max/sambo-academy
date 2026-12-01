/* Applied scenarios for athlete lessons. Verified against the consolidated
 * Russian Rules of SAMBO, amendments through 14 September 2026.
 * This file only enriches study pages: it must not change existing exams,
 * answer mappings, progress indices or historical results.
 */
(function(root){
 'use strict';
 const scenarios=Object.freeze({
  'Взвешивание: важные действия спортсмена':{
   id:'weigh-in-late',
   ref:'Статья 8, пункт 2',
   situation:'В Положении указано окончание официального взвешивания в 19:00. Спортсмен пришёл в 19:05 и просит взвесить его позднее.',
   question:'Что предусматривают Правила для опоздавшего?',
   answers:['Не допускать к соревнованиям','Взвесить позднее по устному разрешению тренера','Позволить пройти взвешивание перед первой схваткой без условия Положения'],
   correct:0,
   decision:'Статья 8(2) прямо указывает: опоздавший или не явившийся на взвешивание спортсмен к соревнованиям не допускается. Время процедуры заранее устанавливается Положением.',
   trap:'Не путайте предусмотренное Положением исключительное взвешивание в день соревнований с личным разрешением опоздать.'
  },
  'Взвешивание: документы, одежда и медицинский осмотр':{
   id:'weigh-in-documents',
   ref:'Статья 8, пункты 4–5',
   situation:'Тринадцатилетний спортсмен предъявляет свидетельство о рождении, но не подготовил справку с фотографией.',
   question:'Какой документальный комплект назван для участника моложе 14 лет?',
   answers:['Только устное подтверждение тренера','Свидетельство о рождении и справка с фотографией','Только свидетельство о рождении'],
   correct:1,
   decision:'Статья 8(5) требует для лиц моложе 14 лет свидетельство о рождении и справку с фотографией. Согласно пункту 4, перед процедурой проводится внешний медицинский осмотр.',
   trap:'Не путайте документы для установления личности при взвешивании с заявкой и страховками, предъявляемыми комиссии по допуску.'
  },
  'Права спортсмена во время схватки':{
   id:'bout-rights',
   ref:'Статья 9, пункт 2, подпункты «д»–«е»',
   situation:'Спортсмен замечает запрещённый приём соперника, однако судьи его не замечают.',
   question:'Какое действие спортсмена разрешено?',
   answers:['Самостоятельно остановить схватку и объявить победу','Без разрешения покинуть ковёр','Подать сигнал жестом или голосом'],
   correct:2,
   decision:'По статье 9(2)(е) спортсмен вправе подать сигнал жестом или голосом при незамеченном запрещённом приёме. Просить арбитра об остановке по статье 9(2)(д) можно только для медпомощи или приведения формы в порядок.',
   trap:'Право подать сигнал не означает права самостоятельно прекратить схватку или принять судейское решение.'
  },
  'Обязанности участника на ковре':{
   id:'mat-duties',
   ref:'Статья 9, пункт 1, подпункты «б»–«г»',
   situation:'Спортсмен уже вызван на ковёр, но решает дождаться товарища и самостоятельно переносит свой выход.',
   question:'Какое действие соответствует его обязанностям?',
   answers:['Выйти после любого удобного команде перерыва','Немедленно явиться на ковёр по вызову судейской коллегии','Самостоятельно изменить порядок схваток'],
   correct:1,
   decision:'Статья 9(1)(б–в) требует выполнять требования судей и немедленно выходить на ковёр по вызову. О невозможности продолжать соревнования следует немедленно сообщить судейской коллегии.',
   trap:'Расписание и вызов не являются рекомендациями; спортсмен не может сам изменять порядок выхода.'
  }
 });
 const byId=new Map(Object.values(scenarios).map(item=>[item.id,item]));
 const escapeHtml=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 root.samboAthleteAppliedCases=scenarios;
 root.samboAthleteAppliedCaseCard=function(part,course){
  if(course!=='athlete'||!part)return '';
  const item=Object.prototype.hasOwnProperty.call(scenarios,part.title)?scenarios[part.title]:null;if(!item)return '';
  const options=item.answers.map((a,i)=>'<li><button type="button" class="sambo-case-option" data-case-choice="'+i+'" aria-pressed="false">'+escapeHtml(a)+'</button></li>').join('');
  return '<section class="sambo-lesson-intro sambo-athlete-applied-case" data-case-id="'+escapeHtml(item.id)+'">'+
    '<h4>Практическая ситуация спортсмена</h4><p>'+escapeHtml(item.situation)+'</p>'+
    '<p><strong>Ваше решение:</strong> '+'<span class="sambo-case-question">'+escapeHtml(item.question)+'</span></p><ol>'+options+'</ol>'+
    '<p role="status" class="sambo-case-feedback">Выберите ответ.</p><div class="sambo-case-solution" hidden>'+
    '<p><strong>Правильный ответ:</strong> '+escapeHtml(item.answers[item.correct])+'</p>'+
    '<p><strong>Разбор:</strong> '+escapeHtml(item.decision)+'</p>'+
    '<p><strong>Типичная ошибка:</strong> '+escapeHtml(item.trap)+'</p>'+
    '<p><strong>Нормативная основа:</strong> '+escapeHtml(item.ref)+' (редакция 14.09.2026).</p>'+
    '</div></section>';
 };
 if(root.document)root.document.addEventListener('click',event=>{
  const button=event.target.closest?.('button[data-case-choice]');
  const card=button?.closest('.sambo-athlete-applied-case');
  if(!card)return;
  const buttons=Array.from(card.querySelectorAll('button[data-case-choice]'));
  const solution=card.querySelector('.sambo-case-solution');
  const feedback=card.querySelector('.sambo-case-feedback');
  if(!solution||!feedback)return;
  const item=byId.get(card.dataset.caseId);
  if(!item||!buttons.includes(button)||!/^(?:0|[1-9]\d*)$/.test(button.dataset.caseChoice)||Number(button.dataset.caseChoice)>=item.answers.length)return;
  const choices=buttons.map(b=>b.dataset.caseChoice);
  if(choices.length!==item.answers.length||new Set(choices).size!==choices.length||choices.some(c=>!/^(?:0|[1-9]\d*)$/.test(c)||Number(c)>=item.answers.length))return;
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  const correct=Number(button.dataset.caseChoice)===item.correct;
  feedback.textContent=correct?'Верно.':'Неверно. Перечитайте ситуацию и попробуйте снова.';
  solution.hidden=!correct;
 });
})(window);
