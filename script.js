const screens = ['dashboard','ai','requests','manager','team','profile','calendar'];
const titles = {
    dashboard:'Dashboard',ai:'AI Assistant',requests:'My Requests',
    manager:'Team Requests',team:'Team Overview',profile:'My Profile',calendar:'Calendar'
};
const subtitles = {
    dashboard:'/ Overview',ai:'/ Powered by AI',requests:'/ Leave history',
    manager:'/ Pending approvals',team:'/ All members',profile:'/ Account',calendar:'/ July 2025'
};

function navigate(id){
    screens.forEach(s=>{
        document.getElementById('screen-'+s)?.classList.remove('active');
        document.getElementById('nav-'+s)?.classList.remove('active');
    });
    document.getElementById('screen-'+id)?.classList.add('active');
    document.getElementById('nav-'+id)?.classList.add('active');
    document.getElementById('topbar-title').innerHTML = `${titles[id]} <span>${subtitles[id]}</span>`;
    document.getElementById('notifPanel').classList.remove('open');
}

function toggleNotif(){
    document.getElementById('notifPanel').classList.toggle('open');
}

// Modal
function openModal(){ document.getElementById('modalOverlay').classList.add('open'); }
function closeModal(){ document.getElementById('modalOverlay').classList.remove('open'); }
function closeModalOutside(e){ if(e.target===document.getElementById('modalOverlay')) closeModal(); }

function selectType(el){
    document.querySelectorAll('.leave-type-btn').forEach(b=>b.classList.remove('sel'));
    el.classList.add('sel');
}

function submitRequest(){
    closeModal();
    showToast('✅ Request submitted! Your manager will be notified.');
}

// Manager actions
function approveReq(id, name){
    const el = document.getElementById(id);
    if(!el) return;
    el.style.opacity='.4';
    el.style.pointerEvents='none';
    el.querySelector('.pq-actions').innerHTML = '<span style="font-size:12px;color:var(--green);font-weight:700">✓ Approved</span>';
    showToast(`✅ Request approved`);
}
function rejectReq(id){
    const el = document.getElementById(id);
    if(!el) return;
    el.style.opacity='.4';
    el.style.pointerEvents='none';
    el.querySelector('.pq-actions').innerHTML = '<span style="font-size:12px;color:var(--red);font-weight:700">✗ Rejected</span>';
    showToast('Request rejected and employee notified.');
}

// Chat
const responses = {
    'balance': {
        text: "Here's your current leave balance for 2025.",
        card: {title:'📊 Your Balance', rows:[['🌴 Vacation','18 / 25 days'],['🤒 Sick leave','17 / 20 days'],['👨‍👩‍👧 Personal','5 / 5 days']]}
    },
    'policy': {
        text: "Annual leave entitlement is <strong>25 days</strong>. Sick leave is <strong>20 days</strong>. Personal days are <strong>5 days</strong> per year. All requests must be submitted at least 48h in advance (except sick leave)."
    },
    'who': {
        text: "Here's who's currently out of the office:\n\n• <strong>Ana Nikolić</strong> — Vacation until Jul 8\n• <strong>Stefan Popović</strong> — Sick leave today"
    },
    'default': {
        text: "I'm here to help! You can ask me to check your balance, find out who's on leave, submit a request, or explain any leave policy. What would you like to do?"
    }
};

function sendMsg(){
    const input = document.getElementById('chatInput');
    const text = input.value.trim();
    if(!text) return;
    input.value='';

    const msgs = document.getElementById('chatMessages');
    const userMsg = document.createElement('div');
    userMsg.className='msg user';
    userMsg.innerHTML=`<div class="msg-bubble">${text}</div><div class="msg-time">Just now</div>`;
    msgs.appendChild(userMsg);

    // typing
    const typing = document.createElement('div');
    typing.className='msg ai';
    typing.innerHTML='<div class="msg-bubble" style="padding:0"><div class="typing-dots"><span></span><span></span><span></span></div></div>';
    msgs.appendChild(typing);
    msgs.scrollTop=msgs.scrollHeight;

    setTimeout(()=>{
        typing.remove();
        const lower = text.toLowerCase();
        let resp = responses.default;
        if(lower.includes('balance')||lower.includes('days')||lower.includes('left')) resp = responses.balance;
        else if(lower.includes('policy')||lower.includes('sick')||lower.includes('entitl')) resp = responses.policy;
        else if(lower.includes('who')||lower.includes('away')||lower.includes('leave')) resp = responses.who;

        const aiMsg = document.createElement('div');
        aiMsg.className='msg ai';
        let cardHtml='';
        if(resp.card){
            cardHtml=`<div class="msg-card"><div class="msg-card-title">${resp.card.title}</div>${resp.card.rows.map(r=>`<div class="msg-card-row"><span>${r[0]}</span><span style="color:var(--accent)">${r[1]}</span></div>`).join('')}</div>`;
        }
        aiMsg.innerHTML=`<div class="msg-bubble">${resp.text}</div>${cardHtml}<div class="msg-time">Just now</div>`;
        msgs.appendChild(aiMsg);
        msgs.scrollTop=msgs.scrollHeight;
    },1200);
}

function fillChat(text){
    document.getElementById('chatInput').value=text;
    document.getElementById('chatInput').focus();
}

function submitAiRequest(){
    showToast('✅ Request for Aug 20–26 submitted to your manager!');
}

// Toast
function showToast(msg){
    const t=document.createElement('div');
    t.style.cssText='position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#1e2029;border:1px solid var(--border2);color:var(--text);padding:12px 20px;border-radius:50px;font-size:13px;font-weight:500;z-index:999;box-shadow:0 10px 40px rgba(0,0,0,.5);white-space:nowrap;animation:fadeIn .2s ease';
    t.textContent=msg;
    document.body.appendChild(t);
    setTimeout(()=>t.remove(),3000);
}

// Close notif on outside click
document.addEventListener('click',e=>{
    if(!e.target.closest('#notifPanel') && !e.target.closest('.icon-btn')){
        document.getElementById('notifPanel').classList.remove('open');
    }
});