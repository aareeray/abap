(function () {
  const MODULES = [
    {
      id: 'm1',
      month: 1,
      badge: 'MONTH 01',
      title: 'ABAP Foundations & ERP Core',
      desc: 'Understand SAP S/4HANA architecture, data declarations, control flow, and modularization.',
      tags: ['SAP ERP', 'Data Types', 'Control Flow'],
      code: 'DATA lv_cust TYPE string VALUE \'Northstar\'.\nWRITE: / \'Hello,\', lv_cust.',
      boss: 'Boss Challenge: Customer greeting report',
      lessons: [
        { id: 'm1-1', title: 'What SAP, ERP, and S/4HANA solve', duration: '35 min', level: 'Beginner' },
        { id: 'm1-2', title: 'ABAP Workbench, ADT & Eclipse setup', duration: '25 min', level: 'Beginner' },
        { id: 'm1-3', title: 'Elementary & structured data declarations', duration: '40 min', level: 'Beginner' },
        { id: 'm1-4', title: 'String operations, loops & conditional logic', duration: '35 min', level: 'Beginner' },
        { id: 'm1-5', title: 'Subroutines, function modules & debugging', duration: '45 min', level: 'Beginner' },
        { id: 'm1-6', title: 'Classic selection screens & user parameters', duration: '35 min', level: 'Beginner' },
        { id: 'm1-7', title: 'Boss Challenge: Customer greeting report', duration: '50 min', level: 'Project' },
      ],
    },
    {
      id: 'm2',
      month: 2,
      badge: 'MONTH 02',
      title: 'ABAP Dictionary, Open SQL & ALV',
      desc: 'Design transparent tables, internal tables, Open SQL joins, and interactive ALV reports.',
      tags: ['DDIC', 'Open SQL', 'ALV Grid'],
      code: 'SELECT vbeln, erdat, netwr\n  FROM vbak\n  INTO TABLE @DATA(lt_orders)\n  UP TO 50 ROWS.',
      boss: 'Milestone: Classic ABAP Order Monitor',
      lessons: [
        { id: 'm2-1', title: 'Domains, data elements & transparent tables', duration: '40 min', level: 'Beginner' },
        { id: 'm2-2', title: 'Foreign keys, search helps & lock objects', duration: '35 min', level: 'Intermediate' },
        { id: 'm2-3', title: 'Standard, sorted & hashed internal tables', duration: '45 min', level: 'Intermediate' },
        { id: 'm2-4', title: 'Modern Open SQL host expressions & joins', duration: '45 min', level: 'Intermediate' },
        { id: 'm2-5', title: 'CL_SALV_TABLE & interactive ALV events', duration: '50 min', level: 'Intermediate' },
        { id: 'm2-6', title: 'Performance tuning with SQL Trace (ST05)', duration: '35 min', level: 'Intermediate' },
        { id: 'm2-7', title: 'Milestone: Classic ABAP Order Monitor', duration: '60 min', level: 'Project' },
      ],
    },
    {
      id: 'm3',
      month: 3,
      badge: 'MONTH 03',
      title: 'Object-Oriented ABAP & Enhancements',
      desc: 'Master classes, interfaces, exception handling, BADIs, and clean core extension patterns.',
      tags: ['ABAP OO', 'BADIs', 'Unit Tests'],
      code: 'CLASS lcl_order DEFINITION.\n  PUBLIC SECTION.\n    METHODS get_total RETURNING VALUE(rv_amt) TYPE p.\nENDCLASS.',
      boss: 'Boss Challenge: Refactor Order Monitor to OO',
      lessons: [
        { id: 'm3-1', title: 'Classes, constructors & encapsulation', duration: '40 min', level: 'Intermediate' },
        { id: 'm3-2', title: 'Inheritance, polymorphism & interfaces', duration: '45 min', level: 'Intermediate' },
        { id: 'm3-3', title: 'Class-based exceptions (CX_STATIC_CHECK)', duration: '35 min', level: 'Intermediate' },
        { id: 'm3-4', title: 'ABAP Unit testing & test doubles', duration: '40 min', level: 'Intermediate' },
        { id: 'm3-5', title: 'Classic vs New BADIs & enhancement spots', duration: '45 min', level: 'Intermediate' },
        { id: 'm3-6', title: 'BAPI execution & LUW commit handling', duration: '40 min', level: 'Intermediate' },
        { id: 'm3-7', title: 'Boss Challenge: OO Order Processor', duration: '55 min', level: 'Project' },
      ],
    },
    {
      id: 'm4',
      month: 4,
      badge: 'MONTH 04',
      title: 'Core Data Services (CDS) & Views',
      desc: 'Build S/4HANA semantic data models with CDS view entities, associations, and annotations.',
      tags: ['CDS Views', 'Annotations', 'Associations'],
      code: '@AccessControl.authorizationCheck: #CHECK\ndefine view entity ZI_SalesOrder\n  as select from vbak { key vbeln as OrderId, netwr as Amount }',
      boss: 'Boss Challenge: Analytical Sales CDS Model',
      lessons: [
        { id: 'm4-1', title: 'Code-to-data paradigm in SAP HANA', duration: '30 min', level: 'Intermediate' },
        { id: 'm4-2', title: 'CDS view entities, joins & associations', duration: '45 min', level: 'Intermediate' },
        { id: 'm4-3', title: 'UI annotations for Fiori Elements lists', duration: '40 min', level: 'Intermediate' },
        { id: 'm4-4', title: 'DCL access control & authorization checks', duration: '35 min', level: 'Advanced' },
        { id: 'm4-5', title: 'CDS table functions & AMDP basics', duration: '45 min', level: 'Advanced' },
        { id: 'm4-6', title: 'Extending standard SAP CDS views cleanly', duration: '35 min', level: 'Advanced' },
      ],
    },
    {
      id: 'm5',
      month: 5,
      badge: 'MONTH 05',
      title: 'RAP, Behavior Definitions & OData V4',
      desc: 'Develop transactional S/4HANA apps using RESTful Application Programming and Fiori Elements.',
      tags: ['SAP RAP', 'OData V4', 'Fiori Elements'],
      code: 'managed implementation in class zbp_i_request unique;\ndefine behavior for ZI_Request alias Request\npersistent table zrequest { create; update; delete; }',
      boss: 'Milestone: Modern S/4HANA Request App',
      lessons: [
        { id: 'm5-1', title: 'RAP architecture: BO, projection & service', duration: '40 min', level: 'Intermediate' },
        { id: 'm5-2', title: 'Managed vs unmanaged behavior definitions', duration: '50 min', level: 'Advanced' },
        { id: 'm5-3', title: 'Validations, determinations & custom actions', duration: '45 min', level: 'Advanced' },
        { id: 'm5-4', title: 'EML (Entity Manipulation Language) in ABAP', duration: '40 min', level: 'Advanced' },
        { id: 'm5-5', title: 'Service definitions & OData V4 UI bindings', duration: '35 min', level: 'Advanced' },
        { id: 'm5-6', title: 'Draft handling & Fiori Elements preview', duration: '45 min', level: 'Advanced' },
        { id: 'm5-7', title: 'Milestone: Modern S/4HANA Request App', duration: '65 min', level: 'Project' },
      ],
    },
    {
      id: 'm6',
      month: 6,
      badge: 'MONTH 06',
      title: 'ABAP Cloud, Git & Interview Prep',
      desc: 'Deploy released APIs on SAP BTP ABAP Environment, abapGit workflows, and certification drills.',
      tags: ['ABAP Cloud', 'abapGit', 'SAP Cert'],
      code: 'TRY.\n  DATA(lo_client) = cl_web_http_client_manager=>create_by_http_destination( ... ).\nCATCH cx_http_dest_provider_error. ENDTRY.',
      boss: 'Capstone: SAP ABAP Cloud Readiness Check',
      lessons: [
        { id: 'm6-1', title: 'Clean Core principles & released SAP APIs', duration: '35 min', level: 'Advanced' },
        { id: 'm6-2', title: 'SAP BTP ABAP Environment & gCTS / abapGit', duration: '40 min', level: 'Advanced' },
        { id: 'm6-3', title: 'Consuming external REST APIs from ABAP Cloud', duration: '45 min', level: 'Advanced' },
        { id: 'm6-4', title: 'English for SAP client calls & code reviews', duration: '30 min', level: 'Career' },
        { id: 'm6-5', title: 'SAP Certified Back-End Developer exam drills', duration: '50 min', level: 'Career' },
        { id: 'm6-6', title: 'Technical interview scenarios & live debugging', duration: '45 min', level: 'Career' },
      ],
    },
  ];

  let completed = new Set();
  try {
    const saved = JSON.parse(localStorage.getItem('northstar_abap_done') || '[]');
    if (Array.isArray(saved)) completed = new Set(saved);
  } catch {}

  const totalLessons = MODULES.reduce((acc, m) => acc + m.lessons.length, 0);

  function saveProgress() {
    try {
      localStorage.setItem('northstar_abap_done', JSON.stringify(Array.from(completed)));
    } catch {}
    const navChip = document.getElementById('nav-progress-chip');
    const heroCount = document.getElementById('hero-lesson-count');
    if (navChip) navChip.textContent = `${completed.size} / ${totalLessons} lessons`;
    if (heroCount) heroCount.textContent = `${completed.size} / ${totalLessons}`;
  }

  function renderModules(monthFilter = 'all') {
    const grid = document.getElementById('courses-grid');
    if (!grid) return;
    const list = monthFilter === 'all' ? MODULES : MODULES.filter((m) => String(m.month) === String(monthFilter));
    grid.innerHTML = list
      .map((m) => {
        const doneCount = m.lessons.filter((l) => completed.has(l.id)).length;
        return `
        <article class="course-card" data-module-id="${m.id}" role="button" tabindex="0">
          <div class="mac-chrome">
            <div class="mac-dots"><span></span><span></span><span></span></div>
            <span class="live-badge"><i></i> ${m.badge}</span>
          </div>
          <div class="course-thumb">
            <code>${m.code.split('\n')[0]}</code>
            <div class="course-tags">
              ${m.tags.map((t) => `<span>${t}</span>`).join('')}
            </div>
          </div>
          <h3>${m.title}</h3>
          <p>${m.desc}</p>
          <div class="course-foot">
            <span>${doneCount} / ${m.lessons.length} lessons</span>
            <span>Open module →</span>
          </div>
        </article>`;
      })
      .join('');

    grid.querySelectorAll('.course-card').forEach((card) => {
      const open = () => openModuleModal(card.dataset.moduleId);
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function openModuleModal(modId) {
    const m = MODULES.find((x) => x.id === modId);
    if (!m) return;
    const backdrop = document.getElementById('module-modal');
    const title = document.getElementById('modal-title');
    const body = document.getElementById('modal-body');

    title.textContent = `${m.badge} · ${m.title}`;
    body.innerHTML = `
      <p style="margin:0 0 14px;color:var(--text-soft);">${m.desc}</p>
      <pre class="code-snippet" style="margin:0 0 18px;"><code>${m.code.replace(/</g, '&lt;')}</code></pre>
      <div style="font-size:13px;font-weight:700;color:var(--ember);margin-bottom:10px;text-transform:uppercase;letter-spacing:0.08em;">
        Lessons (${m.lessons.length})
      </div>
      <div>
        ${m.lessons
          .map(
            (l) => `
          <div class="lesson-row">
            <label>
              <input type="checkbox" data-lesson-id="${l.id}" ${completed.has(l.id) ? 'checked' : ''} />
              <span>${l.title}</span>
            </label>
            <span style="font-family:var(--font-mono);font-size:12px;color:var(--text-muted);">${l.duration}</span>
          </div>`
          )
          .join('')}
      </div>
    `;

    body.querySelectorAll('input[data-lesson-id]').forEach((cb) => {
      cb.addEventListener('change', () => {
        if (cb.checked) completed.add(cb.dataset.lessonId);
        else completed.delete(cb.dataset.lessonId);
        saveProgress();
        const activeFilter = document.querySelector('.m-pill.active')?.dataset.month || 'all';
        renderModules(activeFilter);
      });
    });

    backdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    document.getElementById('module-modal')?.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.addEventListener('DOMContentLoaded', () => {
    saveProgress();
    renderModules('all');

    document.querySelectorAll('.m-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        document.querySelectorAll('.m-pill').forEach((p) => p.classList.remove('active'));
        pill.classList.add('active');
        renderModules(pill.dataset.month);
      });
    });

    document.getElementById('open-m1-btn')?.addEventListener('click', () => openModuleModal('m1'));
    document.getElementById('modal-close')?.addEventListener('click', closeModal);
    document.getElementById('module-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'module-modal') closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });

    document.querySelectorAll('.faq-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        const open = item.classList.contains('open');
        document.querySelectorAll('.faq-item').forEach((el) => {
          el.classList.remove('open');
          const ic = el.querySelector('.faq-ic');
          if (ic) ic.textContent = '+';
        });
        if (!open) {
          item.classList.add('open');
          const ic = item.querySelector('.faq-ic');
          if (ic) ic.textContent = '−';
        }
      });
    });

    const mobileBtn = document.getElementById('mobile-btn');
    const mobileDrawer = document.getElementById('mobile-drawer');
    mobileBtn?.addEventListener('click', () => mobileDrawer?.classList.toggle('open'));
    mobileDrawer?.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => mobileDrawer.classList.remove('open'));
    });
  });
})();
