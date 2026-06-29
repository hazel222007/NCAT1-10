/**
 * EMOJI_IMAGES
 * -------------------------------------------------------------------------
 * Maps an emoji character to a local image file (e.g. a cropped screenshot
 * taken from a real iPhone). This lets the experiment show the genuine
 * Apple emoji artwork on Windows, instead of Windows' own "Segoe UI Emoji"
 * rendering of the same character.
 *
 * HOW TO USE:
 *   1. On your iPhone, type the emoji large (e.g. in Notes, big font size)
 *      and screenshot it, or screenshot it from the keyboard/Messages.
 *   2. Crop it to a tight square in Photos (Markup > Crop).
 *   3. AirDrop / transfer the PNG to this computer.
 *   4. Save it into:  assets/emoji/
 *      using EXACTLY the filename listed below for that emoji.
 *   5. Reload the page. That's it — no code changes needed.
 *
 * If a file is missing, the app automatically falls back to showing the
 * plain text emoji character (so nothing breaks while you're still
 * collecting screenshots).
 * -------------------------------------------------------------------------
 */

/**
 * EMOTION_ICONS
 * -------------------------------------------------------------------------
 * Used by the "Closest emotional response" button grid (Q3 of the
 * scientific colour task). Maps each button's text label to the real
 * Apple emoji image you provided, so the buttons show the icon instead
 * of (or alongside) the plain word.
 * -------------------------------------------------------------------------
 */
const EMOTION_ICONS = {
  'Joy / Happy':            'assets/emoji/emotion-joy.png',
  'Calm / Content':         'assets/emoji/emotion-calm.png',
  'Excited / Interested':   'assets/emoji/emotion-excited.png',
  'Love / Warmth':          'assets/emoji/emotion-love.png',
  'Sad':                    'assets/emoji/emotion-sad.png',
  'Angry':                  'assets/emoji/emotion-angry.png',
  'Fearful / Anxious':      'assets/emoji/emotion-fearful.png',
  'Disgusted':              'assets/emoji/emotion-disgusted.png',
  'Surprised':              'assets/emoji/emotion-surprised.png',
  'Bored / Tired':          'assets/emoji/emotion-bored.png',
  'No emotion':             'assets/emoji/emotion-none.png',
  'Other':                  'assets/emoji/emotion-other.png'
};

const EMOJI_IMAGES = {
  '😃': 'assets/emoji/emotion-joy.png',
  '😀': 'assets/emoji/emotion-joy.png',
  '😇': 'assets/emoji/emotion-calm.png',
  '🤩': 'assets/emoji/emotion-excited.png',
  '🥰': 'assets/emoji/emotion-love.png',
  '😊': 'assets/emoji/emotion-joy.png',
  '😥': 'assets/emoji/emotion-sad.png',
  '☹️': 'assets/emoji/emotion-sad.png',
  '😟': 'assets/emoji/emotion-sad.png',
  '😡': 'assets/emoji/emotion-angry.png',
  '😠': 'assets/emoji/emotion-angry.png',
  '😰': 'assets/emoji/emotion-fearful.png',
  '😨': 'assets/emoji/emotion-fearful.png',
  '🤢': 'assets/emoji/emotion-disgusted.png',
  '😲': 'assets/emoji/emotion-surprised.png',
  '🥱': 'assets/emoji/emotion-bored.png',
  '😴': 'assets/emoji/emotion-calm.png',
  '😐': 'assets/emoji/emotion-none.png',
  '💬': 'assets/emoji/emotion-other.png',
  '⚡': 'assets/emoji/emotion-excited.png'
};

const EMOTION_IMAGE_BY_NAME = {
  'Happiness': 'assets/emoji/emotion-joy.png',
  'Sadness': 'assets/emoji/emotion-sad.png',
  'Anger': 'assets/emoji/emotion-angry.png',
  'Fear': 'assets/emoji/emotion-fearful.png',
  'Disgust': 'assets/emoji/emotion-disgusted.png',
  'Neutral': 'assets/emoji/emotion-none.png'
};

function renderEmotionImageByName(name, className = '') {
  const src = EMOTION_IMAGE_BY_NAME[name];
  if (src) {
    return `<img src="${src}" alt="${name}" class="emoji-img ${className}" onerror="this.outerHTML='<span class=&quot;${className}&quot;>${name}</span>';">`;
  }
  return `<span class="${className}">${name}</span>`;
}

/**
 * Returns HTML for an emoji: an <img> tag if an image file is mapped
 * (and loads successfully), otherwise the plain emoji character.
 *
 * @param {string} emoji      - the emoji character, e.g. '😃'
 * @param {string} className  - CSS class(es) to apply to the element
 * @returns {string} HTML string
 */
function renderEmoji(emoji, className = '') {
  const src = EMOJI_IMAGES[emoji];
  if (src) {
    return `<img src="${src}" alt="${emoji}" class="emoji-img ${className}" onerror="this.outerHTML='<span class=&quot;${className}&quot;>${emoji}</span>';">`;
  }
  return `<span class="${className}">${emoji}</span>`;
}
