const UI_CONTROLS = {
  renderSetup() {
    return `
      <section class="setup-page task-page">
        <div class="setup-header">
          <div class="setup-logo">🧠🎨</div>
          <h2>Participant Setup</h2>
          <p class="setup-subtitle">Complete participant details before beginning the session.</p>
        </div>

        <div class="form-group">
          <label for="participantId">Participant Code</label>
          <input id="participantId" type="text" placeholder="e.g., NCAT_001" autocomplete="off">
          <span class="field-hint">Unique identifier for this participant</span>
        </div>

        <div class="form-group">
          <label for="participantAge">Participant Age</label>
          <input id="participantAge" type="number" min="1" max="120" placeholder="Enter age in years" autocomplete="off">
          <span class="field-hint">Age in completed years</span>
        </div>

        <div class="form-group">
          <label for="participantGender">Gender</label>
          <select id="participantGender">
            <option value="">Select gender</option>
            <option value="Female">Female</option>
            <option value="Male">Male</option>
            <option value="Other">Other</option>
            <option value="Prefer not to say">Prefer not to say</option>
          </select>
        </div>

        <div class="form-group">
          <label for="healthConditions">Health conditions <span class="optional-label">optional</span></label>
          <textarea id="healthConditions" rows="3" placeholder="Mention any relevant health conditions, or leave blank" autocomplete="off"></textarea>
        </div>

        <div class="form-group">
          <label for="versionSelect">Test Version</label>
          <select id="versionSelect">
            <option value="demo">Demo Mode (quick test)</option>
            <option value="short">Short Version</option>
            <option value="full">Long Version</option>
          </select>
        </div>

        <div class="button-container">
          <button class="btn-success" onclick="UI_CONTROLS.submitSetup()">Continue →</button>
        </div>
      </section>`;
  },

  setupEventListeners() {},

  submitSetup() {
    const participantId = document.getElementById('participantId').value.trim();
    const age           = document.getElementById('participantAge').value.trim();
    const gender        = document.getElementById('participantGender').value;
    const health        = document.getElementById('healthConditions').value.trim();
    const version       = document.getElementById('versionSelect').value;

    if (!participantId) { alert('Please enter a participant code.'); return; }
    if (!age)           { alert('Please enter participant age.'); return; }
    if (!gender)        { alert('Please select gender.'); return; }

    STATE.participantId = participantId;
    STATE.version       = version;
    STATE.pageState.participantAge = age;
    STATE.pageState.participantGender = gender;
    STATE.pageState.healthConditions = health;

    STATE.logEvent(CONFIG.EVENT_TYPES.RESPONSE, {
      task_name: CONFIG.TASKS.SETUP,
      participant_age: age,
      participant_gender: gender,
      health_conditions: health,
      test_version: version
    });
    STORAGE.autoSave();
    NAVIGATION.nextPage();
  },

  renderConsent() {
    return `
      <section class="consent-page task-page">
        <h2>Consent Confirmation</h2>
        <div class="alert alert-info">
          <p>This application is a research prototype and not a diagnostic instrument. Continue only after the approved informed-consent process has been completed with the participant.</p>
        </div>
        <div class="checkbox-item consent-checkbox-item">
          <input type="checkbox" id="consentCheckbox">
          <label for="consentCheckbox">Informed consent pathway completed</label>
        </div>
        <div class="button-container">
          <button class="btn-success" onclick="UI_CONTROLS.submitConsent()">Continue →</button>
          <button class="btn-secondary" onclick="NAVIGATION.previousPage()">Back</button>
          <button class="btn-danger" onclick="NAVIGATION.stopTest()">Stop Test</button>
        </div>
      </section>`;
  },

  submitConsent() {
    if (!document.getElementById('consentCheckbox').checked) {
      alert('Consent confirmation is required.');
      return;
    }
    STATE.logEvent(CONFIG.EVENT_TYPES.RESPONSE, { task_name: CONFIG.TASKS.CONSENT, consent_confirmed: true });
    STORAGE.autoSave();
    NAVIGATION.nextPage();
  },

  renderTaskPlaceholder(title, description) {
    return `
      <section class="task-placeholder task-page">
        <h2>${title}</h2>
        <p>${description}</p>
        <div class="button-container">
          <button class="btn-success" onclick="NAVIGATION.nextPage()">Continue →</button>
          <button class="btn-warning" onclick="NAVIGATION.skipToNextPage()">Skip</button>
          <button class="btn-secondary" onclick="NAVIGATION.previousPage()">Back</button>
          <button class="btn-danger" onclick="NAVIGATION.stopTest()">Stop Test</button>
        </div>
      </section>`;
  },

  renderSummary() {
    const aft     = STATE.pageState.aftDetails || {};
    const skipped = STATE.dataLog.filter(r => r.event_type === CONFIG.EVENT_TYPES.SKIP || r.skip_status === 'skipped').length;
    const participantAge = STATE.pageState.participantAge || '—';
    const participantGender = STATE.pageState.participantGender || '—';
    const healthConditions = STATE.pageState.healthConditions || '—';

    return `
      <section class="summary-page task-page">
        <div class="summary-hero">
          <div class="summary-check">✓</div>
          <h2>Session Complete</h2>
          <p class="summary-subtitle">Data has been automatically saved. The CSV download started below.</p>
        </div>

        <div class="summary-grid">
          <div class="summary-card">
            <span class="summary-card-label">Session ID</span>
            <span class="summary-card-value mono">${STATE.sessionId}</span>
          </div>
          <div class="summary-card">
            <span class="summary-card-label">Participant ID</span>
            <span class="summary-card-value">${STATE.participantId || '—'}</span>
          </div>
          <div class="summary-card">
            <span class="summary-card-label">Age</span>
            <span class="summary-card-value">${participantAge}</span>
          </div>
          <div class="summary-card">
            <span class="summary-card-label">Gender</span>
            <span class="summary-card-value">${participantGender}</span>
          </div>
          <div class="summary-card">
            <span class="summary-card-label">Health Conditions</span>
            <span class="summary-card-value">${healthConditions}</span>
          </div>
          <div class="summary-card">
            <span class="summary-card-label">Test Version</span>
            <span class="summary-card-value">${STATE.version}</span>
          </div>
          <div class="summary-card">
            <span class="summary-card-label">AFT File</span>
            <span class="summary-card-value">${aft.aft_file_name || '—'}</span>
          </div>
          <div class="summary-card">
            <span class="summary-card-label">Events Logged</span>
            <span class="summary-card-value">${STATE.dataLog.length}</span>
          </div>
          <div class="summary-card">
            <span class="summary-card-label">Skipped Events</span>
            <span class="summary-card-value">${skipped}</span>
          </div>
        </div>

        <div class="alert alert-success csv-auto-notice">
          <strong>⬇ CSV auto-download triggered</strong> — check your browser's Downloads folder.
          <br><span id="csvStatusBadge" class="csv-status-badge"></span>
        </div>

        <div class="button-container summary-buttons">
          <button class="btn-success" onclick="downloadBehaviouralCSV()">⬇ Re-download CSV</button>
          <button class="btn-warning" onclick="NAVIGATION.startNewSession()">Start New Session</button>
        </div>
      </section>`;
  }
};
