const CONFIG = {
  PAGES: ['setup','consent','aft','practice','scientific-color','face-color','color-face','memory','summary'],
  EVENT_TYPES: {
    PAGE_ENTER: 'page_enter', PAGE_EXIT: 'page_exit', SESSION_START: 'session_start',
    SESSION_END: 'session_end', RESPONSE: 'response', SKIP: 'skip', PAUSE: 'pause', RESUME: 'resume', STOP: 'stop', COMPLETE: 'complete'
  },
  TASKS: {
    SETUP: 'setup', CONSENT: 'consent', AFT: 'aft', PRACTICE: 'practice', SCIENTIFIC: 'scientific_colour',
    FACE_TO_COLOUR: 'face_to_colour', COLOUR_TO_FACE: 'colour_to_face', MEMORY: 'indian_memory'
  },
  SKIP_REASONS: ['participant refused','participant fatigue','did not understand','technical issue','researcher decision','not applicable','other'],
  // All versions now use shortened presentation timings because AFT is handled separately.
  // Grey baseline: 2 s; colour display: 3 s; grey washout: 2 s.
  DEMO_TIMINGS: { baseline: 2000, fixation: 0, exposure: 3000, washout: 2000, break: 1200 },
  RESEARCH_TIMINGS: { baseline: 2000, fixation: 0, exposure: 3000, washout: 2000, break: 1200 }
};
