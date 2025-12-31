// EFF's long wordlist for generating passphrases (subset for demo)
const WORD_LIST = [
  'abacus', 'abdomen', 'abdominal', 'abide', 'abiding', 'ability', 'ablaze', 'able', 'abnormal', 'abrasion',
  'action', 'activate', 'active', 'activism', 'actor', 'actress', 'actual', 'acutely', 'adapt', 'adapter',
  'admiral', 'admiralty', 'admire', 'admit', 'adobe', 'adopt', 'adorable', 'adrenaline', 'adult', 'advance',
  'advantage', 'adventure', 'adverse', 'advice', 'advisor', 'advocacy', 'advocate', 'aerobics', 'aerosol', 'aerospace',
  'agenda', 'agent', 'aggregate', 'aghast', 'agile', 'agility', 'aging', 'agnostic', 'agonize', 'agonizing',
  'apple', 'application', 'apply', 'apricot', 'arbiter', 'arbitrary', 'arbitrate', 'arcade', 'arch', 'archer',
  'bamboo', 'banana', 'banish', 'banister', 'banjo', 'bankroll', 'banner', 'banshee', 'banter', 'barbecue',
  'basket', 'batch', 'bathroom', 'bathtub', 'baton', 'battalion', 'battery', 'batting', 'battle', 'bauble',
  'beach', 'beacon', 'beaming', 'beanbag', 'bearer', 'beast', 'beaver', 'becoming', 'bedrock', 'bedroom',
  'bicycle', 'biking', 'billion', 'binary', 'binding', 'binder', 'binocular', 'biology', 'biometric', 'birdbath',
  'cabin', 'cabinet', 'cackle', 'cadillac', 'cadmium', 'caesar', 'caffeine', 'calamari', 'calcium', 'calculate',
  'canal', 'cancel', 'cancer', 'candidate', 'candle', 'candy', 'canine', 'canning', 'cannon', 'cannot',
  'carbon', 'card', 'cardiac', 'cardigan', 'cardinal', 'cardstock', 'carefully', 'caress', 'cargo', 'caring',
  'carpet', 'carrier', 'carrot', 'carry', 'carve', 'carving', 'cascade', 'case', 'cash', 'cashew',
  'castle', 'casual', 'catalog', 'catalyst', 'catching', 'category', 'catering', 'catfish', 'cathedral', 'catnip',
  'cedar', 'ceiling', 'celebrity', 'celery', 'celestial', 'cellular', 'cement', 'census', 'ceramic', 'ceremony',
  'champion', 'chance', 'change', 'channel', 'chant', 'chaos', 'chapter', 'character', 'charcoal', 'charity',
  'charming', 'charred', 'charter', 'charting', 'chatter', 'cheating', 'cheddar', 'cheerful', 'cheering', 'cheerless',
  'cheese', 'cheetah', 'chemical', 'chemistry', 'cherry', 'chess', 'chest', 'chevron', 'chevy', 'chewable',
  'chicken', 'chief', 'childcare', 'childhood', 'childish', 'childless', 'childlike', 'chime', 'chimney', 'chipmunk',
  'cinema', 'cinnamon', 'circle', 'circuit', 'circular', 'circulate', 'circus', 'citadel', 'citation', 'citizen',
  'citrus', 'city', 'civic', 'civil', 'clad', 'claim', 'clambake', 'clammy', 'clamor', 'clamp',
  'clarify', 'clarity', 'clasp', 'class', 'clatter', 'clause', 'clavicle', 'cleanup', 'clear', 'cleat',
  'cleft', 'clerk', 'clever', 'clicker', 'client', 'climate', 'climbing', 'clinic', 'clinking', 'clipboard',
  'clique', 'cloak', 'clobber', 'clock', 'clone', 'cloning', 'closure', 'clothes', 'clothing', 'cloud',
  'clover', 'cloves', 'clubhouse', 'clump', 'clumsily', 'clumsy', 'clunky', 'cluster', 'clutch', 'clutter',
  'coach', 'coastal', 'coaster', 'coasting', 'coating', 'cobalt', 'cobweb', 'cocoa', 'coconut', 'coding',
  'coexist', 'coffee', 'cognition', 'cognitive', 'coil', 'coinage', 'coincide', 'coliseum', 'collar', 'collect',
  'collide', 'colonial', 'colonist', 'colony', 'colossal', 'column', 'combat', 'combine', 'comeback', 'comedy',
  'comet', 'comfort', 'comfy', 'comic', 'coming', 'comma', 'commence', 'comment', 'commerce', 'commode',
  'common', 'commotion', 'commute', 'commuting', 'compact', 'company', 'compare', 'compass', 'compel', 'compile',
  'complex', 'compliant', 'complicate', 'comply', 'component', 'composed', 'composer', 'compost', 'composure', 'compound',
  'computer', 'comrade', 'concave', 'conceal', 'conceit', 'conceive', 'concept', 'concerned', 'concert', 'conch',
  'conclude', 'concrete', 'condemn', 'condense', 'condition', 'condone', 'conducive', 'conductor', 'conduit', 'confess',
  'confetti', 'confide', 'confident', 'confiding', 'configure', 'confined', 'confining', 'confirm', 'conflict', 'conform',
  'confound', 'confront', 'confused', 'confusing', 'confusion', 'congenial', 'congest', 'congrats', 'congress', 'conical',
  'conjurer', 'conjuring', 'connected', 'connector', 'connote', 'conquer', 'conquest', 'conscious', 'consensus', 'consent',
  'conserve', 'consider', 'consign', 'consist', 'consoling', 'consonant', 'constable', 'constant', 'constrain', 'constrict',
  'construct', 'consul', 'consult', 'consumer', 'consuming', 'contact', 'container', 'contempt', 'contend', 'contender',
  'content', 'contented', 'contest', 'context', 'continual', 'continue', 'contort', 'contour', 'contract', 'contrary',
  'contrast', 'contribute', 'control', 'convene', 'convent', 'copartner', 'cope', 'copied', 'copier', 'copilot',
  'copper', 'copy', 'coral', 'cork', 'cornball', 'cornbread', 'corned', 'corner', 'cornfield', 'cornflake',
  'cornmeal', 'cornstalk', 'corny', 'coronary', 'coroner', 'corporal', 'corporate', 'corral', 'correct', 'correlate',
  'corridor', 'corrode', 'corroding', 'corrosive', 'corsage', 'corset', 'cortex', 'cosigner', 'cosmic', 'cosmos',
  'costume', 'cottage', 'cotton', 'couch', 'cougar', 'cough', 'could', 'countable', 'countdown', 'countess',
  'countless', 'country', 'county', 'courier', 'covenant', 'cover', 'coverage', 'coveralls', 'covering', 'coverlet',
  'covert', 'coverup', 'coward', 'cowbell', 'cowbird', 'cowboy', 'coyness', 'cozily', 'cozy', 'crabbing',
  'crabgrass', 'crablike', 'crabmeat', 'cradle', 'cradling', 'crafter', 'craftily', 'craftsman', 'craftwork', 'crafty',
  'error', 'erupt', 'essay', 'etch', 'evade', 'even', 'evict', 'evil', 'evoke', 'exact', 'exit',
  'fable', 'faced', 'fact', 'fade', 'fall', 'false', 'fancy', 'fang', 'fax',
  'feast', 'feed', 'femur', 'fence', 'fend', 'ferry', 'fetal', 'fetch', 'fever', 'fiber',
  'fifth', 'fifty', 'film', 'filth', 'final', 'finch', 'fit', 'five', 'flag', 'flaky',
  'flame', 'flap', 'flask', 'fled', 'flick', 'fling', 'flint', 'flip', 'flirt', 'float',
  'flock', 'flop', 'floss', 'flyer', 'foam', 'foe', 'fog', 'foil', 'folic', 'folk',
  'food', 'fool', 'found', 'fox', 'foyer', 'frail', 'frame', 'fray', 'fresh', 'fried',
  'frill', 'frisk', 'from', 'front', 'frost', 'froth', 'frown', 'froze', 'fruit',
  'gag', 'gains', 'gala', 'game', 'gap', 'gas', 'gave', 'gear', 'gecko', 'geek',
  'gem', 'genre', 'gift', 'gig', 'gills', 'given', 'giver', 'glad', 'glass', 'glide',
  'gloss', 'glove', 'glow', 'glue', 'goal', 'going', 'golf', 'gong', 'good', 'gooey',
  'goofy', 'gore', 'gown', 'grab', 'grain', 'grant', 'grape', 'graph', 'grasp', 'grass',
  'grave', 'gravy', 'gray', 'green', 'greet', 'grew', 'grid', 'grief', 'grill', 'grip',
  'grit', 'groom', 'grope', 'growl', 'grub', 'grunt', 'guide', 'gulf', 'gulp', 'gummy',
  'guru', 'gush', 'gut', 'guy', 'habit', 'half', 'halo', 'halt', 'happy', 'harm',
  'hash', 'hasty', 'hatch', 'hate', 'haven', 'hazel', 'hazy', 'heap', 'heat', 'heave',
  'hedge', 'hefty', 'help', 'herbs', 'hers', 'hub', 'hug', 'hula', 'hull', 'human',
  'humid', 'hump', 'hung', 'hunk', 'hunt', 'hurry', 'hurt', 'hush', 'hut',
  'ice', 'icing', 'icon', 'icy', 'igloo', 'image', 'ion', 'iron', 'islam', 'issue',
  'item', 'ivory', 'ivy', 'jab', 'jam', 'jaws', 'jazz', 'jeep', 'jelly', 'jet',
  'jiffy', 'job', 'jog', 'jolly', 'jolt', 'jot', 'joy', 'judge', 'juice', 'juicy',
  'july', 'jumbo', 'jump', 'junky', 'juror', 'jury', 'keep', 'keg', 'kept', 'kick',
  'kilt', 'king', 'kite', 'kitty', 'kiwi', 'knee', 'knelt', 'koala', 'kung',
  'ladle', 'lady', 'lair', 'lake', 'lance', 'land', 'lapel', 'large', 'lash', 'lasso',
  'last', 'latch', 'late', 'lazy', 'left', 'legal', 'lemon', 'lend', 'lens', 'lent',
  'level', 'lever', 'lid', 'life', 'lift', 'lilac', 'lily', 'limb', 'limes', 'line',
  'lint', 'lion', 'lip', 'list', 'lived', 'liver', 'lunar', 'lunch', 'lung', 'lurch',
  'lure', 'lurk', 'lying', 'lyric', 'mace', 'maker', 'malt', 'mama', 'mango', 'manor',
  'many', 'map', 'march', 'mardi', 'marry', 'mash', 'match', 'mate', 'math',
  'moan', 'mocha', 'moist', 'mold', 'mom', 'moody', 'mop', 'morse', 'most', 'motor',
  'motto', 'mount', 'mouse', 'mousy', 'mouth', 'move', 'movie', 'mower', 'mud', 'mug',
  'mulch', 'mule', 'mull', 'mumbo', 'mummy', 'mural', 'muse', 'music', 'musky', 'mute',
  'nacho', 'nag', 'nail', 'name', 'nanny', 'nap', 'navy', 'near', 'neat', 'neon',
  'nerd', 'nest', 'net', 'next', 'niece', 'ninth', 'nutty',
  'oak', 'oasis', 'oat', 'ocean', 'oil', 'old', 'olive', 'omen', 'onion', 'only',
  'ooze', 'opal', 'open', 'opera', 'opt', 'otter', 'ouch', 'ounce', 'outer', 'oval',
  'oven', 'owl', 'ozone', 'pace', 'pagan', 'pager', 'palm', 'panda', 'panic', 'pants',
  'panty', 'paper', 'park', 'party', 'pasta', 'patch', 'path', 'patio', 'payer',
  'pecan', 'penny', 'pep', 'perch', 'perky', 'perm', 'pest', 'petal', 'petri', 'petty',
  'photo', 'plank', 'plant', 'plaza', 'plead', 'plot', 'plow', 'pluck', 'plug', 'plus',
  'poach', 'pod', 'poem', 'poet', 'pogo', 'point', 'poise', 'poker', 'polar', 'polio',
  'polka', 'polo', 'pond', 'pony', 'poppy', 'pork', 'poser', 'pouch', 'pound', 'pout',
  'power', 'prank', 'press', 'print', 'prior', 'prism', 'prize', 'probe', 'prong', 'proof',
  'props', 'prude', 'prune', 'pry', 'pug', 'pull', 'pulp', 'pulse', 'puma', 'punch',
  'punk', 'pupil', 'puppy', 'purr', 'purse', 'push', 'putt',
  'quack', 'quake', 'query', 'quiet', 'quill', 'quilt', 'quit', 'quota', 'quote',
  'rabid', 'race', 'rack', 'radar', 'radio', 'raft', 'rage', 'raid', 'rail', 'rake',
  'rally', 'ramp', 'ranch', 'range', 'rank', 'rant', 'rash', 'raven', 'reach', 'react',
  'ream', 'rebel', 'recap', 'relax', 'relay', 'relic', 'remix', 'repay', 'repel', 'reply',
  'rerun', 'reset', 'rhyme', 'rice', 'rich', 'ride', 'rigid', 'rigor', 'rinse', 'riot',
  'ripen', 'rise', 'risk', 'ritzy', 'rival', 'river', 'roast', 'robe', 'robin', 'rock',
  'rogue', 'roman', 'romp', 'rope', 'rover', 'royal', 'ruby', 'rug', 'ruin', 'rule',
  'runny', 'rush', 'rust', 'rut',
  'sadly', 'sage', 'said', 'saint', 'salad', 'salon', 'salsa', 'salt', 'same', 'sandy',
  'santa', 'satin', 'sauna', 'saved', 'savor', 'sax', 'say', 'scale', 'scam', 'scan',
  'scare', 'scarf', 'scary', 'scoff', 'scold', 'scoop', 'scoot', 'scope', 'score', 'scorn',
  'scout', 'scowl', 'scrap', 'scrub', 'scuba', 'scuff', 'sect', 'sedan', 'self', 'send',
  'sepia', 'serve', 'set', 'seven', 'shack', 'shade', 'shady', 'shaft', 'shaky', 'sham',
  'shape', 'share', 'sharp', 'shed', 'sheep', 'sheet', 'shelf', 'shell', 'shine', 'shiny',
  'ship', 'shirt', 'shock', 'shop', 'shore', 'shout', 'shove', 'shown', 'showy', 'shred',
  'shrug', 'shun', 'shush', 'shut', 'shy', 'sift', 'silk', 'silly', 'silo', 'sip',
  'siren', 'sixth', 'size', 'skate', 'skew', 'skid', 'skier', 'skies', 'skip', 'skirt',
  'skit', 'sky', 'slab', 'slack', 'slain', 'slam', 'slang', 'slash', 'slate', 'slaw',
  'sled', 'sleek', 'sleep', 'sleet', 'slept', 'slice', 'slick', 'slimy', 'sling', 'slip',
  'slit', 'slob', 'slot', 'slug', 'slum', 'slurp', 'slush', 'small', 'smash', 'smell',
  'smile', 'smirk', 'smog', 'snack', 'snap', 'snare', 'snarl', 'sneak', 'sneer', 'sniff',
  'snore', 'snort', 'snout', 'snowy', 'snub', 'snuff', 'speak', 'speed', 'spend', 'spent',
  'spew', 'spied', 'spill', 'spiny', 'spoil', 'spoke', 'spoof', 'spool', 'spoon', 'sport',
  'spot', 'spout', 'spray', 'spree', 'spur', 'squad', 'squat', 'squid', 'stack', 'staff',
  'stage', 'stain', 'stall', 'stamp', 'stand', 'stank', 'stark', 'start', 'stash', 'state',
  'stays', 'steam', 'steep', 'stem', 'step', 'stew', 'stick', 'sting', 'stir', 'stock',
  'stole', 'stomp', 'stony', 'stood', 'stool', 'stoop', 'stop', 'storm', 'stout', 'stove',
  'straw', 'stray', 'strut', 'stuck', 'stud', 'stuff', 'stump', 'stung', 'stunt', 'suds',
  'sugar', 'sulk', 'surf', 'sushi', 'swab', 'swan', 'swarm', 'sway', 'swear', 'sweat',
  'sweep', 'swell', 'swept', 'swim', 'swing', 'swipe', 'swirl', 'swoop', 'swore', 'syrup',
  'tacky', 'taco', 'tag', 'take', 'tall', 'talon', 'tamer', 'tank', 'taper', 'taps',
  'tarot', 'tart', 'task', 'taste', 'tasty', 'taunt', 'thank', 'thaw', 'theft', 'theme',
  'thigh', 'thing', 'think', 'thong', 'thorn', 'those', 'throb', 'thud', 'thumb', 'thump',
  'thus', 'tiara', 'tidal', 'tidy', 'tiger', 'tile', 'tilt', 'tint', 'tiny',
  'trace', 'track', 'trade', 'train', 'trait', 'trap', 'trash', 'tray', 'treat', 'tree',
  'trek', 'trend', 'trial', 'tribe', 'trick', 'trio', 'trout', 'truce', 'truck', 'trump',
  'trunk', 'try', 'tug', 'tulip', 'tummy', 'turf', 'tusk', 'tutor', 'tutu', 'tux',
  'tweak', 'tweet', 'twice', 'twine', 'twins', 'twirl', 'twist',
  'uncle', 'uncut', 'undo', 'unify', 'union', 'unit', 'untie', 'upon', 'upper', 'urban',
  'used', 'user', 'usher', 'utter', 'value', 'vapor', 'vegan', 'venue', 'verse', 'vest',
  'veto', 'vice', 'video', 'view', 'viral', 'virus', 'visa', 'visor', 'vixen', 'vocal',
  'voice', 'void', 'volt', 'voter', 'vowel',
  'wad', 'wafer', 'wager', 'wages', 'wagon', 'wake', 'walk', 'wand', 'wasp', 'watch',
  'water', 'wavy', 'wheat', 'whiff', 'whole', 'whoop', 'wick', 'widen', 'widow', 'width',
  'wife', 'wifi', 'wilt', 'wimp', 'wind', 'wing', 'wink', 'wipe', 'wired', 'wiry',
  'wise', 'wish', 'wispy', 'wok', 'wolf', 'womb', 'wool', 'woozy', 'word',
];

const SPECIAL_CHARS = '!@#$%^&*-_=+';

function getRandomInt(max: number): number {
  const array = new Uint32Array(1);
  crypto.getRandomValues(array);
  return array[0] % max;
}

function getRandomChoice<T>(array: T[]): T {
  return array[getRandomInt(array.length)];
}

export interface PasswordOptions {
  wordCount: number;
  includeSpecialChars: boolean;
  includeNumbers: boolean;
  maxTotalLength?: number;
}

export interface PasswordResult {
  password: string;
  entropy: number;
  strength: string;
}

export function generatePassphrase(options: PasswordOptions): PasswordResult {
  let { wordCount, includeSpecialChars, includeNumbers, maxTotalLength } = options;

  if (wordCount < 1 || wordCount > 10) {
    wordCount = 4;
  }

  // For 1-word passwords with max length, calculate space needed for special chars/numbers
  let reservedChars = 0;
  if (wordCount === 1 && maxTotalLength && maxTotalLength >= 8) {
    if (includeSpecialChars) {
      reservedChars += 2;
    }
    if (includeNumbers) {
      reservedChars += 2;
    }
  }

  // Cryptographically secure random word selection
  const words = Array.from({ length: wordCount }, () => getRandomChoice(WORD_LIST));

  // Capitalize first letter of each word for readability
  const capitalizedWords = words.map(word => word.charAt(0).toUpperCase() + word.slice(1));

  // Join with hyphens for readability (NIST-compliant)
  let passphrase = capitalizedWords.join('-');

  // Apply max total length ONLY for 1-word passwords (accounting for special chars/numbers)
  if (wordCount === 1 && maxTotalLength && maxTotalLength >= 8) {
    const maxWordLength = maxTotalLength - reservedChars;
    if (passphrase.length > maxWordLength) {
      passphrase = passphrase.substring(0, maxWordLength);
    }
  }

  // Ensure minimum 8 characters (NIST requirement)
  if (passphrase.length < 8) {
    let charsNeeded = 8 - passphrase.length;

    if (wordCount === 1 && maxTotalLength && maxTotalLength >= 8) {
      const maxWordLength = maxTotalLength - reservedChars;
      charsNeeded = Math.min(charsNeeded, maxWordLength - passphrase.length);
    }

    if (charsNeeded > 0) {
      const additionalChars = Array.from({ length: charsNeeded }, () =>
        String.fromCharCode(97 + getRandomInt(26)),
      ).join('');
      passphrase += additionalChars;
    }
  }

  if (includeSpecialChars) {
    const specialChars = Array.from({ length: 2 }, () => getRandomChoice(SPECIAL_CHARS.split(''))).join('');
    passphrase += specialChars;
  }

  if (includeNumbers) {
    const numbers = Array.from({ length: 2 }, () => getRandomInt(10).toString()).join('');
    passphrase += numbers;
  }

  // Final enforcement: for 1-word passwords, ensure we don't exceed max length
  if (wordCount === 1 && maxTotalLength && maxTotalLength >= 8) {
    if (passphrase.length > maxTotalLength) {
      passphrase = passphrase.substring(0, maxTotalLength);
    }
  }

  const entropy = calculateEntropy(wordCount, includeSpecialChars, includeNumbers);
  const strength = getStrengthLabel(entropy);

  return { password: passphrase, entropy, strength };
}

function calculateEntropy(wordCount: number, includeSpecialChars: boolean, includeNumbers: boolean): number {
  // Base entropy from words (log2 of possible combinations)
  const wordEntropy = wordCount * Math.log2(WORD_LIST.length);

  let specialEntropy = 0;
  if (includeSpecialChars) {
    specialEntropy = 2 * Math.log2(SPECIAL_CHARS.length);
  }

  let numberEntropy = 0;
  if (includeNumbers) {
    numberEntropy = 2.5 * Math.log2(10);
  }

  const totalEntropy = wordEntropy + specialEntropy + numberEntropy;
  return Math.round(totalEntropy * 10) / 10;
}

function getStrengthLabel(entropy: number): string {
  if (entropy < 40) {
    return 'Weak';
  }
  else if (entropy < 60) {
    return 'Fair';
  }
  else if (entropy < 80) {
    return 'Good';
  }
  else if (entropy < 100) {
    return 'Strong';
  }
  else {
    return 'Very Strong';
  }
}
