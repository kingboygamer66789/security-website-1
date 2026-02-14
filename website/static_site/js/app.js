// Simple demo app using localStorage
(function(){
  const demo = {
    users: [
      {username:'teacher1', password:'password123', role:'teacher'},
      {username:'guard1', password:'password123', role:'guard'}
    ],
    cameras: [
      {name:'CCTV-Entrance', connected:true, active:true},
      {name:'CCTV-Library', connected:true, active:false},
      {name:'CCTV-Lab', connected:false, active:false}
    ],
    students: [
      {name:'Alice Johnson', parent:'Mrs. Johnson', authorized:true},
      {name:'Bob Smith', parent:'Mr. Smith', authorized:true},
      {name:'Charlie Brown', parent:'Mrs. Brown', authorized:false},
      {name:'Daisy Ridley', parent:'Ms. Ridley', authorized:true}
    ],
    visits: ['Visitor A','Visitor B','Parent X','Guest Y','Visitor Z'],
    visitors: [
      {name:'John Anderson', visitTime:'09:15 AM', purpose:'Parent Meeting', checkinTime:'09:15 AM', checkoutTime:'10:30 AM'},
      {name:'Sarah Mitchell', visitTime:'10:45 AM', purpose:'Delivery', checkinTime:'10:45 AM', checkoutTime:'11:00 AM'},
      {name:'Michael Davis', visitTime:'01:30 PM', purpose:'Inspection', checkinTime:'01:30 PM', checkoutTime:'02:45 PM'},
      {name:'Emma Wilson', visitTime:'02:00 PM', purpose:'Parent Consultation', checkinTime:'02:00 PM', checkoutTime:'03:15 PM'},
      {name:'Robert Brown', visitTime:'03:45 PM', purpose:'Maintenance Work', checkinTime:'03:45 PM', checkoutTime:'04:30 PM'}
    ],
    alerts: [ {student:'Alice Johnson', count:2}, {student:'Bob Smith', count:0}, {student:'Daisy Ridley', count:1} ],
    alertDetails: [
      {student:'Alice Johnson', alerts:[
        {time:'09:30 AM', reason:'Campus boundary crossing', severity:'high', crossing:true, authorized:false, location:'Main Gate'},
        {time:'02:15 PM', reason:'Unauthorized area access', severity:'medium', crossing:true, authorized:false, location:'North Boundary'}
      ]},
      {student:'Bob Smith', alerts:[]},
      {student:'Charlie Brown', alerts:[
        {time:'11:45 AM', reason:'Campus boundary crossing', severity:'high', crossing:true, authorized:false, location:'East Gate'},
        {time:'01:20 PM', reason:'Restricted zone entry', severity:'low', crossing:true, authorized:true, location:'Parking Area'}
      ]},
      {student:'Daisy Ridley', alerts:[
        {time:'10:00 AM', reason:'Campus boundary crossing', severity:'medium', crossing:true, authorized:true, location:'South Gate'}
      ]},
      {student:'Emily Davis', alerts:[
        {time:'08:45 AM', reason:'Unauthorized campus exit', severity:'high', crossing:true, authorized:false, location:'West Gate'},
        {time:'03:30 PM', reason:'Campus boundary crossing', severity:'high', crossing:true, authorized:false, location:'Main Gate'},
        {time:'04:50 PM', reason:'Late boundary crossing', severity:'medium', crossing:true, authorized:false, location:'North Boundary'}
      ]},
      {student:'Frank Wilson', alerts:[
        {time:'12:30 PM', reason:'Authorized campus crossing', severity:'low', crossing:true, authorized:true, location:'Main Gate'},
        {time:'02:45 PM', reason:'Campus boundary crossing', severity:'medium', crossing:true, authorized:false, location:'East Gate'}
      ]},
      {student:'Grace Lee', alerts:[
        {time:'07:50 AM', reason:'Early campus entry', severity:'low', crossing:true, authorized:true, location:'South Gate'},
        {time:'05:15 PM', reason:'Late campus crossing', severity:'medium', crossing:true, authorized:false, location:'West Gate'},
        {time:'06:00 PM', reason:'Unauthorized departure', severity:'high', crossing:true, authorized:false, location:'Main Gate'}
      ]}
    ],
    notifications: [
      {student:'Alice Johnson', type:'permission', message:'Permission request for off-campus event', timestamp:'09:45 AM', status:'pending', icon:'📋'},
      {student:'Bob Smith', type:'approval', message:'Guardian approval received for field trip', timestamp:'10:20 AM', status:'approved', icon:'✅'},
      {student:'Charlie Brown', type:'warning', message:'Attendance below 75%, parent notification sent', timestamp:'11:00 AM', status:'warning', icon:'⚠️'},
      {student:'Daisy Ridley', type:'permission', message:'Medical leave approval pending', timestamp:'01:30 PM', status:'pending', icon:'📋'},
      {student:'Emily Davis', type:'alert', message:'Unauthorized boundary crossing detected', timestamp:'02:45 PM', status:'alert', icon:'🚨'},
      {student:'Frank Wilson', type:'approval', message:'Sports participation form approved', timestamp:'03:15 PM', status:'approved', icon:'✅'},
      {student:'Grace Lee', type:'permission', message:'Library access request pending', timestamp:'03:50 PM', status:'pending', icon:'📋'},
      {student:'Henry Martinez', type:'warning', message:'Assignment submission deadline approaching', timestamp:'04:10 PM', status:'warning', icon:'⏰'},
      {student:'Iris Anderson', type:'approval', message:'Scholarship eligibility confirmed', timestamp:'04:35 PM', status:'approved', icon:'✅'},
      {student:'Jack Thompson', type:'alert', message:'Behavior report filed, parent conference scheduled', timestamp:'04:55 PM', status:'alert', icon:'🚨'},
      {student:'Karen White', type:'permission', message:'Internship approval request submitted', timestamp:'05:20 PM', status:'pending', icon:'📋'},
      {student:'Leo Jackson', type:'approval', message:'Course registration approved for next semester', timestamp:'05:45 PM', status:'approved', icon:'✅'},
      {student:'Mia Chen', type:'warning', message:'Low GPA alert, academic counseling recommended', timestamp:'06:10 PM', status:'warning', icon:'📊'},
      {student:'Noah Davis', type:'alert', message:'Multiple unauthorized exits detected this week', timestamp:'06:35 PM', status:'alert', icon:'🚨'},
      {student:'Olivia Taylor', type:'approval', message:'Emergency contact information updated', timestamp:'07:00 PM', status:'approved', icon:'✅'},
      {student:'Peter Anderson', type:'permission', message:'Special accommodation request for exam', timestamp:'07:25 PM', status:'pending', icon:'📋'},
      {student:'Quinn Roberts', type:'warning', message:'Library fine overdue, payment required', timestamp:'07:50 PM', status:'warning', icon:'💰'},
      {student:'Rachel Green', type:'alert', message:'Suspicious login attempt detected', timestamp:'08:15 PM', status:'alert', icon:'🚨'},
      {student:'Samuel Lee', type:'approval', message:'Lab safety certification renewed', timestamp:'08:40 PM', status:'approved', icon:'✅'},
      {student:'Tina Martinez', type:'permission', message:'Hostel room change request approved', timestamp:'09:05 PM', status:'pending', icon:'📋'}
    ]
  };

  function ensureData(){
    if(!localStorage.getItem('users')) localStorage.setItem('users', JSON.stringify(demo.users));
    if(!localStorage.getItem('cameras')) localStorage.setItem('cameras', JSON.stringify(demo.cameras));
    if(!localStorage.getItem('students')) localStorage.setItem('students', JSON.stringify(demo.students));
    if(!localStorage.getItem('visitors')) localStorage.setItem('visitors', JSON.stringify(demo.visitors));
    if(!localStorage.getItem('visits')){
      const now = new Date();
      const visits = demo.visits.slice(0,5).map((n, i)=>({name:n, time: now.toISOString()}));
      localStorage.setItem('visits', JSON.stringify(visits));
    }
    if(!localStorage.getItem('alerts')) localStorage.setItem('alerts', JSON.stringify(demo.alerts));
    if(!localStorage.getItem('alertDetails')) localStorage.setItem('alertDetails', JSON.stringify(demo.alertDetails));
    if(!localStorage.getItem('notifications')) localStorage.setItem('notifications', JSON.stringify(demo.notifications));
  }

  function loginPage(){
    const form = document.getElementById('loginForm');
    if(!form) return;
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const u = document.getElementById('username').value.trim();
      const p = document.getElementById('password').value;
      const remember = document.getElementById('remember').checked;
      const users = JSON.parse(localStorage.getItem('users')||'[]');
      const user = users.find(x=>x.username===u && x.password===p);
      const msg = document.getElementById('message');
      if(user){
        const session = {username:user.username, role:user.role};
        if(remember) localStorage.setItem('session', JSON.stringify(session));
        else sessionStorage.setItem('session', JSON.stringify(session));
        window.location = 'dashboard.html';
      } else {
        msg.textContent = 'Invalid credentials';
      }
    });

    const qTeacher = document.getElementById('quickTeacher');
    const qGuard = document.getElementById('quickGuard');
    if(qTeacher) qTeacher.addEventListener('click', function(){ document.getElementById('username').value='teacher1'; document.getElementById('password').value='password123'; form.requestSubmit(); });
    if(qGuard) qGuard.addEventListener('click', function(){ document.getElementById('username').value='guard1'; document.getElementById('password').value='password123'; form.requestSubmit(); });
  }

  function forgotPage(){
    const form = document.getElementById('forgotForm');
    if(!form) return;
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const u = document.getElementById('fusername').value.trim();
      const np = document.getElementById('fnewpass').value;
      const users = JSON.parse(localStorage.getItem('users')||'[]');
      const user = users.find(x=>x.username===u);
      const msg = document.getElementById('msg');
      if(!user){ msg.textContent='Username not found'; return; }
      user.password = np;
      localStorage.setItem('users', JSON.stringify(users));
      msg.textContent='Password updated. Go to login.';
    });
  }

  function requireAuth(){
    const s = localStorage.getItem('session') || sessionStorage.getItem('session');
    if(!s){ window.location = 'index.html'; return null; }
    return JSON.parse(s);
  }

  function removeStudentAt(index){
    const students = JSON.parse(localStorage.getItem('students')||'[]');
    if(index<0 || index>=students.length) return;
    students.splice(index,1);
    localStorage.setItem('students', JSON.stringify(students));
    renderDashboard();
  }

  function removeTeacherAt(index){
    const users = JSON.parse(localStorage.getItem('users')||'[]');
    const teachers = users.filter(u=>u.role==='teacher');
    if(index<0 || index>=teachers.length) return;
    const teacherToRemove = teachers[index];
    const userIndex = users.findIndex(u=>u.username===teacherToRemove.username);
    if(userIndex>=0) users.splice(userIndex,1);
    localStorage.setItem('users', JSON.stringify(users));
    renderDashboard();
  }

  function updateTeacherPassword(username, newPassword){
    const users = JSON.parse(localStorage.getItem('users')||'[]');
    const teacher = users.find(u=>u.username===username && u.role==='teacher');
    if(teacher){
      teacher.password = newPassword;
      localStorage.setItem('users', JSON.stringify(users));
      renderDashboard();
    }
  }

  function removeVisitorAt(index){
    const visitors = JSON.parse(localStorage.getItem('visitors')||'[]');
    if(index<0 || index>=visitors.length) return;
    visitors.splice(index,1);
    localStorage.setItem('visitors', JSON.stringify(visitors));
    renderDashboard();
  }

  function renderDashboard(){
    const auth = requireAuth(); if(!auth) return;

    const right = document.getElementById('right');
    right.innerHTML = `Logged in as <strong>${auth.username}</strong> (${auth.role}) | <a href="#" id="logout">Logout</a>`;
    document.getElementById('logout').addEventListener('click', function(e){
      e.preventDefault(); localStorage.removeItem('session'); sessionStorage.removeItem('session'); window.location='index.html';
    });

    function showPanel(id){
      document.querySelectorAll('.panel').forEach(p=>{ p.classList.add('hidden'); });
      const panel = document.getElementById(id);
      if(panel) panel.classList.remove('hidden');
      document.querySelectorAll('.side-nav button').forEach(b=> b.classList.toggle('active', b.dataset.target===id));
    }

    const nav = document.getElementById('sideNav');
    if(nav && !nav.dataset.built){
      const items = [
        {id:'welcomePanel', icon:'🎓', title:'Welcome'},
        {id:'cameraFeedPanel', icon:'📹', title:'Live Feed'},
        {id:'cameras', icon:'🎥', title:'Cameras'},
        {id:'faceDetectionPanel', icon:'👤', title:'Face Detection'},
        {id:'cameraStatusPanel', icon:'📡', title:'Status'},
        {id:'visitorsPanel', icon:'📋', title:'Visitors'},
        {id:'authorizedPanel', icon:'👥', title:'Authorized'},
        {id:'notificationsPanel', icon:'🔔', title:'Notifications'},
        {id:'studentAlertsPanel', icon:'⚠️', title:'Student Alerts'},
        {id:'visitsPanel', icon:'🚪', title:'Visits'},
        {id:'alertsPanel', icon:'📢', title:'Alerts'},
        {id:'teachersPanel', icon:'👨‍🏫', title:'Teachers'}
      ];
      nav.innerHTML = '';
      items.forEach(it=>{
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'nav-btn';
        btn.title = it.title;
        btn.dataset.target = it.id;
        btn.innerHTML = `<span class="icon">${it.icon}</span>`;
        btn.addEventListener('click', ()=> showPanel(it.id));
        nav.appendChild(btn);
      });
      nav.dataset.built = '1';
    }

    const welcomePanel = document.getElementById('welcomePanel');
    if(welcomePanel){
      const roleTitle = auth.role === 'teacher' ? 'Welcome Teacher' : (auth.role === 'guard' ? 'Welcome Security Guard' : 'Welcome');
      welcomePanel.innerHTML = `<button class="panel-close" onclick="document.getElementById('welcomePanel').classList.add('hidden')">✕</button><h2>${roleTitle}</h2><p class="welcome-text">Hello ${auth.username}. Click icons on the right to view dashboard data.</p>`;
    }

    showPanel('welcomePanel');

    // Cameras with toggle controls
    const cameras = JSON.parse(localStorage.getItem('cameras')||'[]');
    const controlList = document.getElementById('camera_control_list');
    if(controlList){
      controlList.innerHTML = '';
      cameras.forEach((c, i) => {
        const div = document.createElement('div');
        div.className = 'camera-control-item';
        const label = document.createElement('label');
        label.className = 'toggle-label';
        const input = document.createElement('input');
        input.type = 'checkbox';
        input.className = 'toggle-switch';
        input.checked = c.active;
        input.addEventListener('change', function(){
          cameras[i].active = this.checked;
          localStorage.setItem('cameras', JSON.stringify(cameras));
          renderDashboard();
        });
        const slider = document.createElement('span');
        slider.className = 'slider';
        label.appendChild(input);
        label.appendChild(slider);
        const span = document.createElement('span');
        span.className = 'camera-name';
        span.textContent = `${c.name}`;
        div.appendChild(label);
        div.appendChild(span);
        const status = document.createElement('p');
        status.className = 'camera-status';
        status.innerHTML = `<span class="status-badge ${c.connected ? 'connected' : 'disconnected'}">${c.connected ? '🟢 Connected' : '🔴 Disconnected'}</span> ${c.active ? '▶️ Active' : '⏹️ Inactive'}`;
        div.appendChild(status);
        controlList.appendChild(div);
      });
    }

    // Face Detection with random names and times
    const faceList = document.getElementById('face_detection_list');
    if(faceList){
      faceList.innerHTML = '';
      const faceNames = ['John Doe', 'Sarah Smith', 'Michael Johnson', 'Emily Brown', 'David Wilson'];
      const randomFaces = [];
      for(let i = 0; i < 5; i++){
        const time = new Date(Date.now() - Math.random() * 3600000);
        randomFaces.push({name: faceNames[Math.floor(Math.random() * faceNames.length)], time: time.toLocaleTimeString()});
      }
      randomFaces.forEach(f => {
        const li = document.createElement('li');
        li.className = 'face-item';
        li.innerHTML = `<span class="face-name">${f.name}</span> <span class="face-time">${f.time}</span>`;
        faceList.appendChild(li);
      });
    }

    // Camera Status with random activity
    const statusList = document.getElementById('camera_status_list');
    if(statusList){
      statusList.innerHTML = '';
      const activities = ['Monitoring', 'Recording', 'Idle', 'Analyzing'];
      cameras.forEach(c => {
        const div = document.createElement('div');
        div.className = 'status-item';
        const activity = activities[Math.floor(Math.random() * activities.length)];
        div.innerHTML = `<strong>${c.name}</strong><br><small>${activity} • ${c.connected ? 'Online' : 'Offline'}</small>`;
        statusList.appendChild(div);
      });
    }

    // students with remove buttons
    const students = JSON.parse(localStorage.getItem('students')||'[]');
    const authList = document.getElementById('authorized_list');
    const unauthList = document.getElementById('unauthorized_list');
    if(authList && unauthList){
      authList.innerHTML='';
      unauthList.innerHTML='';
      students.forEach((s, i)=>{ 
        const li=document.createElement('li'); 
        li.className = 'student-item';
        const span = document.createElement('span');
        span.textContent = `${s.name} (Parent: ${s.parent||'N/A'})`;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'remove-btn';
        btn.title = 'Remove student';
        btn.textContent = '✖';
        btn.addEventListener('click', function(){ if(confirm('Remove ' + s.name + ' from list?')) removeStudentAt(i); });
        li.appendChild(span);
        li.appendChild(btn);
        if(s.authorized) authList.appendChild(li); else unauthList.appendChild(li); 
      });
    }

    // visits
    const visits = JSON.parse(localStorage.getItem('visits')||'[]');
    const visitsList = document.getElementById('visits_list');
    if(visitsList){
      visitsList.innerHTML='';
      visits.forEach(v=>{ const li=document.createElement('li'); li.textContent = `${v.name} - ${new Date(v.time).toLocaleTimeString()}`; visitsList.appendChild(li); });
    }

    // alerts
    const alerts = JSON.parse(localStorage.getItem('alerts')||'[]');
    const alertsList = document.getElementById('alerts_list');
    if(alertsList){
      alertsList.innerHTML='';
      alerts.forEach(a=>{ const li=document.createElement('li'); li.textContent = `${a.student} - ${a.count} alerts`; alertsList.appendChild(li); });
    }

    // Visitors Log
    const visitors = JSON.parse(localStorage.getItem('visitors')||'[]');
    const visitorsContent = document.getElementById('visitors_content');
    if(visitorsContent){
      visitorsContent.innerHTML = '';
      if(visitors.length === 0){
        visitorsContent.innerHTML = '<p class="muted">No visitors recorded today.</p>';
      } else {
        const table = document.createElement('div');
        table.className = 'visitors-table';
        const header = document.createElement('div');
        header.className = 'visitors-header';
        header.innerHTML = `<div class="visitor-col-name">Name</div><div class="visitor-col-purpose">Purpose</div><div class="visitor-col-time">Check-in</div><div class="visitor-col-time">Check-out</div><div class="visitor-col-action">Action</div>`;
        table.appendChild(header);
        visitors.forEach((v, i) => {
          const row = document.createElement('div');
          row.className = 'visitors-row';
          const removeBtn = document.createElement('button');
          removeBtn.type = 'button';
          removeBtn.className = 'remove-btn';
          removeBtn.title = 'Remove visitor';
          removeBtn.textContent = '✖';
          removeBtn.addEventListener('click', function(){
            if(confirm(`Remove visitor ${v.name}?`)) removeVisitorAt(i);
          });
          row.innerHTML = `<div class="visitor-col-name"><strong>${v.name}</strong></div><div class="visitor-col-purpose">${v.purpose}</div><div class="visitor-col-time">${v.checkinTime}</div><div class="visitor-col-time">${v.checkoutTime}</div><div class="visitor-col-action"></div>`;
          const actionCell = row.querySelector('.visitor-col-action');
          actionCell.appendChild(removeBtn);
          table.appendChild(row);
        });
        visitorsContent.appendChild(table);
        const stats = document.createElement('div');
        stats.className = 'visitors-stats';
        stats.innerHTML = `<p><strong>Total Visitors Today:</strong> ${visitors.length}</p>`;
        visitorsContent.appendChild(stats);
      }
    }

    // Notifications
    const notifications = JSON.parse(localStorage.getItem('notifications')||'[]');
    const notificationsContent = document.getElementById('notifications_content');
    if(notificationsContent){
      notificationsContent.innerHTML = '';
      if(notifications.length === 0){
        notificationsContent.innerHTML = '<p class="muted">No notifications at this time.</p>';
      } else {
        const notificationsList = document.createElement('div');
        notificationsList.className = 'notifications-list';
        notifications.forEach((notif) => {
          const notifItem = document.createElement('div');
          notifItem.className = `notification-item notification-${notif.status}`;
          const statusIcon = {'pending': '⏳', 'approved': '✅', 'warning': '⚠️', 'alert': '🚨'}[notif.status] || '📌';
          notifItem.innerHTML = `<div class="notification-header"><span class="notification-icon">${notif.icon}</span><div class="notification-meta"><strong>${notif.student}</strong><span class="notification-type">${notif.type.toUpperCase()}</span></div><span class="notification-status ${notif.status}">${statusIcon}</span></div><div class="notification-body"><p>${notif.message}</p></div><div class="notification-footer"><span class="notification-time">${notif.timestamp}</span></div>`;
          notificationsList.appendChild(notifItem);
        });
        notificationsContent.appendChild(notificationsList);
      }
    }

    const teachersList = document.getElementById('teachers_list');
    const users = JSON.parse(localStorage.getItem('users')||'[]');
    document.getElementById('student_count').textContent = students.length;
    document.getElementById('teacher_count').textContent = users.filter(u=>u.role==='teacher').length;
    document.getElementById('guard_count').textContent = users.filter(u=>u.role==='guard').length;

    if(teachersList){
      teachersList.innerHTML = '';
      const teachers = users.filter(u=>u.role==='teacher');
      if(teachers.length===0){
        teachersList.innerHTML = '<p class="muted">No teachers added yet.</p>';
      } else {
        teachers.forEach((t, i) => {
          const div = document.createElement('div');
          div.className = 'teacher-item';
          const info = document.createElement('div');
          info.className = 'teacher-info';
          info.innerHTML = `<strong>${t.username}</strong><br><small>••••••••••</small>`;
          const actions = document.createElement('div');
          actions.className = 'teacher-actions';
          const passBtn = document.createElement('button');
          passBtn.type = 'button';
          passBtn.className = 'action-btn';
          passBtn.textContent = '🔐 Password';
          passBtn.addEventListener('click', function(){
            const newPass = prompt(`Set new password for ${t.username}:`);
            if(newPass && newPass.trim()){
              updateTeacherPassword(t.username, newPass);
            }
          });
          const removeBtn = document.createElement('button');
          removeBtn.type = 'button';
          removeBtn.className = 'action-btn remove-btn';
          removeBtn.textContent = '✖ Remove';
          removeBtn.addEventListener('click', function(){
            if(confirm(`Remove teacher ${t.username}?`)) removeTeacherAt(i);
          });
          actions.appendChild(passBtn);
          actions.appendChild(removeBtn);
          div.appendChild(info);
          div.appendChild(actions);
          teachersList.appendChild(div);
        });
      }
    }

    const teacherForm = document.getElementById('addTeacherForm');
    if(teacherForm && !teacherForm.dataset.bound){
      teacherForm.addEventListener('submit', function(e){
        e.preventDefault();
        const tname = document.getElementById('tname').value.trim();
        const tpass = document.getElementById('tpass').value;
        if(!tname || !tpass) return;
        if(users.find(u=>u.username===tname)){
          alert('Username already exists!');
          return;
        }
        users.push({username:tname, password:tpass, role:'teacher'});
        localStorage.setItem('users', JSON.stringify(users));
        teacherForm.reset();
        renderDashboard();
      });
      teacherForm.dataset.bound = '1';
    }

    const form = document.getElementById('addStudentForm');
    if(form && !form.dataset.bound){
      form.addEventListener('submit', function(e){
        e.preventDefault();
        const name = document.getElementById('sname').value.trim();
        const parent = document.getElementById('sparent').value.trim();
        const authc = document.getElementById('sauth').checked;
        if(!name) return;
        students.push({name:name, parent:parent, authorized:authc});
        localStorage.setItem('students', JSON.stringify(students));
        renderDashboard();
        showPanel('authorizedPanel');
      });
      form.dataset.bound = '1';
    }
  }

  ensureData();
  document.addEventListener('DOMContentLoaded', function(){
    // Only call functions that exist on current page
    if(document.getElementById('loginForm')) loginPage();
    if(document.getElementById('forgotForm')) forgotPage();
    if(document.getElementById('sideNav')) renderDashboard();
  });

})();
