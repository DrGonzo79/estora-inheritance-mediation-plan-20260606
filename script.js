document.querySelectorAll('.kanban > div').forEach((card, index) => {
  card.addEventListener('click', () => {
    card.classList.toggle('selected');
    card.style.outline = card.classList.contains('selected') ? '3px solid #f4a340' : 'none';
  });
});

const kpis = [{label:'Referral conversion',value:'32%'},{label:'Memo completion',value:'86%'},{label:'Avg. platform take',value:'$375'}];
console.log('Estora validation KPIs', kpis);
