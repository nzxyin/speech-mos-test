// Site configuration. APPS_SCRIPT_URL is the /exec URL of the deployed web app (README, "Backend").
// While it is the REPLACE_WITH_V4_EXEC_URL placeholder the page works offline: local group
// assignment and a JSON download of the answers at the end.
// The token is not a secret: it ships with the page and only filters stray traffic.
const CONFIG = {
  APPS_SCRIPT_URL: 'REPLACE_WITH_V4_EXEC_URL',
  TOKEN: '839ACyrkjLPgbOYVXbcVQnQrf8ZUizUp',
  CONTACT: 'xoy@andrew.cmu.edu',
  REPLAY_LIMIT: 3,          // plays allowed per clip (reference and stimulus counted separately)
  BATCH_SIZE: 10,           // ratings per background submission
  STORAGE_KEY: 'mos_test_state_v4',  // bump when the block layout changes
  // Order of blocks; `checks` indexes data/checks.json. Each block has one check expected high
  // and one expected low. A repeated test (same test twice) gets a different Latin-square group.
  BLOCKS: [
    {test: 'emos', checks: [0, 1]},
    {test: 'nmos', checks: [0, 1]},
    {test: 'nmosg', checks: [0, 1]},
  ],
  TESTS: {
    emos: {
      name: 'Emotion similarity',
      groups: 4,
      data: 'data/emos_trials.json',
      question: 'How similar is the emotion of the second clip to the emotion of the reference?',
      instructions: [
        'Each trial has two clips. Play the <b>reference</b> first, then the <b>second clip</b>.',
        'Rate how similar the <b>emotion</b> of the second clip is to the emotion of the reference.',
        'Ignore voice identity (the speakers may differ) and ignore audio quality. Judge only the emotion.',
        'Each clip can be played at most 3 times. The rating buttons unlock after both clips have played once.',
      ],
      scale: ['Completely different', 'Mostly different', 'Somewhat similar', 'Mostly similar',
        'Identical emotion'],
    },
    nmos: {
      name: 'Naturalness',
      groups: 7,
      data: 'data/nmos_trials.json',
      question: 'How natural does this speech sound?',
      instructions: [
        'Each trial has one clip of English speech.',
        'Rate how <b>natural</b> it sounds, that is, how close it is to a real person speaking.',
        'Consider the voice, the rhythm and the audio as a whole. The content of the sentence does not matter.',
        'Each clip can be played at most 3 times. The rating buttons unlock after the clip has played once.',
      ],
      scale: ['Bad', 'Poor', 'Fair', 'Good', 'Excellent'],
    },
    nmosg: {
      name: 'Naturalness of accented speech',
      groups: 4,
      data: 'data/nmosg_trials.json',
      question: 'How natural does this speech sound?',
      instructions: [
        'Each trial has one clip of English speech. The speakers have different accents.',
        'Rate how <b>natural</b> it sounds, that is, how close it is to a real person speaking.',
        'An accent is not a defect: a clearly accented voice that sounds like a real person is natural.',
        'Judge the voice, the rhythm and the audio as a whole. The content of the sentence does not matter.',
        'Each clip can be played at most 3 times. The rating buttons unlock after the clip has played once.',
      ],
      scale: ['Bad', 'Poor', 'Fair', 'Good', 'Excellent'],
    },
  },
};
