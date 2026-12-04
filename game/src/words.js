// Wordfall's dictionary: common English words a first-time player can know,
// so the board never asks for obscure vocabulary. One flat list; the
// groupings below are derived from each word's real length, and anything
// outside 3 to 8 letters is dropped, so a stray long word can never slip in.
const WORD_LIST = [
  'act', 'add', 'age', 'ago', 'air', 'all', 'and', 'ant', 'ape', 'arm', 'art', 'ash', 'ask',
  'bad', 'bag', 'bar', 'bat', 'bed', 'bee', 'big', 'bin', 'bit', 'bow', 'box', 'boy', 'bus', 'but', 'buy',
  'can', 'cap', 'car', 'cat', 'cow', 'cry', 'cup', 'cut', 'day', 'den', 'did', 'die', 'dig', 'dim', 'dip',
  'dog', 'dot', 'dry', 'ear', 'eat', 'egg', 'end', 'eye', 'fan', 'far', 'fat', 'few', 'fit', 'fix', 'fly',
  'fog', 'for', 'fun', 'gap', 'gas', 'gem', 'get', 'gig', 'got', 'gum', 'gun', 'gut', 'guy',
  'hat', 'hay', 'hen', 'her', 'hid', 'him', 'hip', 'his', 'hit', 'hop', 'hot', 'how', 'hum', 'hut',
  'ice', 'ill', 'ink', 'inn', 'jam', 'jar', 'jaw', 'jet', 'job', 'joy', 'jug', 'key', 'kid', 'kin', 'kit',
  'lab', 'lad', 'lag', 'lap', 'law', 'lay', 'leg', 'let', 'lid', 'lie', 'lip', 'log', 'lot', 'low',
  'mad', 'man', 'map', 'mat', 'may', 'men', 'met', 'mix', 'mud', 'mug', 'nap', 'net', 'new', 'nil', 'nod',
  'nor', 'not', 'now', 'nut', 'oak', 'odd', 'off', 'oil', 'old', 'one', 'opt', 'orb', 'our', 'out', 'owl', 'own',
  'pad', 'pan', 'pat', 'pay', 'pen', 'per', 'pet', 'pie', 'pig', 'pin', 'pit', 'pop', 'pot', 'put',
  'rag', 'ran', 'rat', 'raw', 'ray', 'red', 'rib', 'rid', 'rig', 'rim', 'rip', 'rob', 'rod', 'rot', 'row',
  'rub', 'rug', 'run', 'sad', 'sag', 'saw', 'say', 'sea', 'see', 'set', 'sew', 'she', 'shy', 'sin', 'sip',
  'sir', 'sit', 'six', 'ski', 'sky', 'sob', 'son', 'sow', 'spy', 'sum', 'sun', 'tab', 'tag', 'tan', 'tap',
  'tea', 'ten', 'the', 'tie', 'tin', 'tip', 'toe', 'ton', 'top', 'toy', 'try', 'tub', 'two',
  'use', 'van', 'vat', 'vet', 'via', 'vow', 'war', 'was', 'wax', 'way', 'web', 'wed', 'wet',
  'who', 'why', 'win', 'wit', 'won', 'yam', 'yap', 'yaw', 'yes', 'yet', 'you', 'zip', 'zoo',
  'able', 'acid', 'aged', 'also', 'area', 'army', 'away', 'baby', 'back', 'bake', 'ball', 'band', 'bank',
  'bare', 'bark', 'barn', 'base', 'bath', 'beam', 'bean', 'bear', 'beat', 'been', 'beer', 'bell', 'belt',
  'bend', 'bent', 'best', 'bike', 'bill', 'bird', 'bite', 'blew', 'blow', 'blue', 'boat', 'body', 'boil',
  'bold', 'bolt', 'bond', 'bone', 'book', 'boom', 'boot', 'born', 'boss', 'both', 'bowl', 'bulk', 'bull',
  'bump', 'burn', 'bury', 'bush', 'busy', 'cake', 'calm', 'came', 'camp', 'cane', 'cape', 'card', 'care',
  'cart', 'case', 'cash', 'cast', 'cave', 'cell', 'cent', 'chap', 'chat', 'chef', 'chip', 'city', 'clan',
  'clap', 'claw', 'clay', 'clip', 'club', 'clue', 'coal', 'coat', 'code', 'coil', 'coin', 'cold', 'come',
  'cook', 'cool', 'cope', 'copy', 'cord', 'core', 'cork', 'corn', 'cost', 'cozy', 'crab', 'crew', 'crib',
  'crop', 'crow', 'cube', 'cure', 'curb', 'cute', 'damp', 'dare', 'dark', 'dart', 'dash', 'data', 'date',
  'dawn', 'dead', 'deal', 'dear', 'debt', 'deck', 'deed', 'deep', 'deer', 'diet', 'dime', 'dirt', 'dish',
  'dive', 'dock', 'does', 'doll', 'done', 'door', 'dose', 'down', 'drag', 'draw', 'drew', 'drum', 'duck',
  'dude', 'dull', 'dust', 'duty', 'each', 'earn', 'ease', 'east', 'easy', 'edge', 'edit', 'else', 'emit',
  'ends', 'envy', 'epic', 'even', 'ever', 'evil', 'exam', 'exit', 'face', 'fact', 'fade', 'fail', 'fair',
  'fall', 'fame', 'farm', 'fast', 'fate', 'fear', 'feat', 'feed', 'feel', 'feet', 'fell', 'felt', 'fence',
  'fern', 'fetch', 'fever', 'file', 'fill', 'film', 'find', 'fine', 'fire', 'firm', 'fish', 'fist', 'five',
  'flag', 'flap', 'flat', 'fled', 'flew', 'flex', 'flip', 'flow', 'foam', 'fold', 'folk', 'fond', 'font',
  'food', 'fool', 'foot', 'ford', 'fore', 'fork', 'form', 'fort', 'foul', 'four', 'free', 'frog', 'from',
  'fuel', 'full', 'fund', 'gain', 'game', 'gang', 'gate', 'gave', 'gaze', 'gear', 'gene', 'germ', 'gift',
  'girl', 'give', 'glad', 'glow', 'glue', 'goal', 'goat', 'gold', 'golf', 'gone', 'good', 'gown', 'grab',
  'grain', 'grand', 'grant', 'grape', 'graph', 'grasp', 'grass', 'grave', 'gray', 'great', 'greed',
  'green', 'greet', 'grid', 'grief', 'grin', 'grind', 'grip', 'grit', 'groan', 'groom', 'gross', 'group',
  'grow', 'guard', 'guess', 'guest', 'guide', 'guilt', 'hair', 'half', 'hall', 'hand', 'hang', 'hard',
  'harm', 'hate', 'have', 'head', 'heal', 'hear', 'heart', 'heat', 'help', 'hero', 'hide', 'high', 'hill',
  'hint', 'hire', 'hold', 'hole', 'holy', 'home', 'hook', 'hope', 'horn', 'horse', 'host', 'hotel', 'hour',
  'house', 'huge', 'hunt', 'hurt', 'icon', 'idea', 'idle', 'ignore', 'image', 'impact', 'imply', 'import',
  'inch', 'income', 'indeed', 'index', 'indoor', 'infant', 'inform', 'injury', 'inner', 'input', 'insect',
  'inside', 'insist', 'inspire', 'install', 'insult', 'intend', 'intent', 'invent', 'invite', 'iron',
  'issue', 'item', 'jail', 'jazz', 'jeans', 'jewel', 'join', 'joke', 'judge', 'juice', 'jump', 'jury', 'just',
  'keen', 'keep', 'kick', 'kill', 'kind', 'king', 'kiss', 'knee', 'knife', 'knock', 'know', 'label', 'labor',
  'lack', 'ladder', 'lady', 'lake', 'lamp', 'land', 'large', 'laser', 'last', 'late', 'later', 'laugh',
  'launch', 'lawn', 'lawyer', 'layer', 'lazy', 'lead', 'leaf', 'lean', 'learn', 'least', 'leave', 'left',
  'legal', 'lemon', 'lend', 'less', 'level', 'life', 'lift', 'light', 'like', 'limit', 'line', 'link', 'lion',
  'list', 'live', 'load', 'loan', 'local', 'lock', 'logic', 'long', 'look', 'loose', 'lord', 'lose', 'loss',
  'lost', 'loud', 'love', 'luck', 'lunch', 'magic', 'mail', 'main', 'major', 'make', 'male', 'mall',
  'manage', 'manner', 'manual', 'many', 'march', 'mark', 'market', 'marry', 'mass', 'master', 'match',
  'mate', 'math', 'matter', 'mayor', 'meal', 'mean', 'measure', 'meat', 'media', 'meet', 'member', 'memory',
  'mental', 'mention', 'menu', 'mercy', 'merit', 'mess', 'metal', 'meter', 'method', 'middle', 'might',
  'mild', 'mile', 'milk', 'mill', 'mind', 'mine', 'minor', 'minute', 'mirror', 'miss', 'mode', 'model',
  'modern', 'moment', 'money', 'month', 'mood', 'moon', 'moral', 'morning', 'most', 'mother', 'motion',
  'motor', 'mount', 'mouse', 'mouth', 'move', 'movie', 'much', 'muscle', 'museum', 'music', 'must',
  'mutual', 'nail', 'name', 'narrow', 'nation', 'native', 'nature', 'near', 'nearly', 'neat', 'neck', 'need',
  'needle', 'neighbor', 'neither', 'nerve', 'nest', 'never', 'news', 'next', 'nice', 'night', 'nine',
  'noise', 'none', 'noon', 'normal', 'north', 'nose', 'note', 'notice', 'notion', 'novel', 'number', 'nurse',
  'object', 'obtain', 'obvious', 'ocean', 'offer', 'office', 'often', 'once', 'only', 'onto', 'open',
  'opera', 'opinion', 'oppose', 'option', 'orange', 'order', 'organ', 'origin', 'other', 'outer', 'output',
  'outside', 'oven', 'over', 'owner', 'pace', 'pack', 'page', 'pain', 'paint', 'pair', 'palace', 'pale',
  'panel', 'panic', 'paper', 'parent', 'park', 'part', 'party', 'pass', 'past', 'path', 'patient', 'pattern',
  'pause', 'peace', 'peak', 'pencil', 'people', 'pepper', 'perfect', 'perform', 'perhaps', 'period',
  'permit', 'person', 'phase', 'phone', 'photo', 'phrase', 'piano', 'pick', 'picture', 'piece', 'pile',
  'pilot', 'pink', 'pipe', 'pitch', 'pizza', 'place', 'plain', 'plan', 'plane', 'planet', 'plant',
  'plastic', 'plate', 'play', 'player', 'please', 'plenty', 'plot', 'plus', 'pocket', 'poem', 'poet',
  'point', 'pole', 'police', 'policy', 'polite', 'poll', 'pool', 'poor', 'popular', 'pork', 'port', 'pose',
  'position', 'possible', 'post', 'potato', 'pound', 'pour', 'powder', 'power', 'praise', 'pray',
  'precise', 'predict', 'prefer', 'prepare', 'present', 'press', 'pretty', 'prevent', 'price', 'pride',
  'priest', 'primary', 'prime', 'print', 'prior', 'prison', 'private', 'prize', 'problem', 'proceed',
  'process', 'produce', 'product', 'profile', 'profit', 'program', 'project', 'promise', 'promote',
  'prompt', 'proof', 'proper', 'protect', 'proud', 'prove', 'provide', 'public', 'pull', 'pump', 'punch',
  'punish', 'pupil', 'purchase', 'pure', 'purpose', 'purse', 'push', 'quality', 'quarter', 'queen',
  'question', 'quick', 'quiet', 'quite', 'race', 'radio', 'rail', 'rain', 'raise', 'range', 'rank', 'rapid',
  'rare', 'rate', 'rather', 'reach', 'react', 'read', 'ready', 'real', 'really', 'reason', 'receive',
  'recent', 'recipe', 'record', 'reduce', 'refer', 'reflect', 'reform', 'refuse', 'regard', 'region',
  'regret', 'regular', 'relate', 'release', 'relief', 'religion', 'rely', 'remain', 'remember', 'remind',
  'remote', 'remove', 'rent', 'repair', 'repeat', 'replace', 'reply', 'report', 'request', 'require',
  'rescue', 'research', 'reserve', 'resist', 'resolve', 'resort', 'resource', 'respect', 'respond', 'rest',
  'result', 'retire', 'return', 'reveal', 'review', 'reward', 'rice', 'rich', 'ride', 'right', 'ring',
  'rise', 'risk', 'river', 'road', 'rock', 'role', 'roll', 'roof', 'room', 'root', 'rope', 'rose', 'rough',
  'round', 'route', 'royal', 'rude', 'rule', 'rural', 'rush', 'safe', 'sail', 'salad', 'sale', 'salt', 'same',
  'sample', 'sand', 'sauce', 'save', 'scale', 'scan', 'scare', 'scene', 'school', 'science', 'scope',
  'score', 'scrap', 'scream', 'screen', 'script', 'search', 'season', 'seat', 'second', 'secret',
  'section', 'secure', 'seed', 'seek', 'seem', 'select', 'sell', 'send', 'senior', 'sense', 'sentence',
  'separate', 'series', 'serious', 'serve', 'service', 'session', 'settle', 'seven', 'several', 'severe',
  'shade', 'shadow', 'shake', 'shall', 'shame', 'shape', 'share', 'sharp', 'sheet', 'shelf', 'shell',
  'shelter', 'shift', 'shine', 'ship', 'shirt', 'shock', 'shoe', 'shoot', 'shop', 'shore', 'short',
  'should', 'shoulder', 'shout', 'show', 'shower', 'shut', 'sick', 'side', 'sigh', 'sight', 'sign',
  'signal', 'silence', 'silent', 'silk', 'silly', 'silver', 'similar', 'simple', 'since', 'sing', 'single',
  'sink', 'sister', 'site', 'size', 'skill', 'skin', 'skirt', 'sleep', 'slice', 'slide', 'slight', 'slim',
  'slip', 'slope', 'slow', 'small', 'smart', 'smell', 'smile', 'smoke', 'smooth', 'snake', 'snow', 'soap',
  'soccer', 'social', 'society', 'sock', 'soft', 'soil', 'solar', 'soldier', 'solid', 'solve', 'song',
  'soon', 'sorry', 'sort', 'soul', 'sound', 'soup', 'source', 'south', 'space', 'spare', 'speak', 'special',
  'speech', 'speed', 'spell', 'spend', 'spill', 'spin', 'spirit', 'split', 'spoke', 'sport', 'spot',
  'spray', 'spread', 'spring', 'square', 'stable', 'staff', 'stage', 'stair', 'stand', 'star', 'start',
  'state', 'station', 'stay', 'steady', 'steak', 'steal', 'steam', 'steel', 'steep', 'stem', 'step', 'stick',
  'still', 'sting', 'stir', 'stock', 'stomach', 'stone', 'stop', 'store', 'storm', 'story', 'stove',
  'straight', 'strange', 'strap', 'straw', 'stream', 'street', 'stress', 'stretch', 'strict', 'strike',
  'string', 'strip', 'stroke', 'strong', 'struggle', 'student', 'studio', 'study', 'stuff', 'stupid',
  'style', 'subject', 'submit', 'subtle', 'succeed', 'sudden', 'suffer', 'sugar', 'suggest', 'suit',
  'summer', 'super', 'supply', 'support', 'suppose', 'sure', 'surface', 'surprise', 'surround', 'survey',
  'survive', 'suspect', 'swear', 'sweat', 'sweep', 'sweet', 'swim', 'swing', 'switch', 'symbol', 'system',
  'table', 'tail', 'take', 'tale', 'talk', 'tall', 'tank', 'tape', 'target', 'task', 'taste', 'teach',
  'teacher', 'team', 'tear', 'tell', 'temple', 'tend', 'tennis', 'tent', 'term', 'test', 'text', 'thank',
  'that', 'their', 'them', 'theme', 'then', 'theory', 'there', 'these', 'they', 'thick', 'thin', 'thing',
  'think', 'third', 'this', 'those', 'though', 'thought', 'threat', 'three', 'throat', 'through', 'throw',
  'thumb', 'thus', 'ticket', 'tide', 'tight', 'time', 'tiny', 'tire', 'title', 'toast', 'today', 'together',
  'toilet', 'token', 'told', 'tomato', 'tomorrow', 'tone', 'tongue', 'tonight', 'tool', 'tooth', 'topic',
  'total', 'touch', 'tough', 'tour', 'toward', 'tower', 'town', 'trace', 'track', 'trade', 'traffic',
  'train', 'transfer', 'travel', 'treat', 'tree', 'trend', 'trial', 'tribe', 'trick', 'trip', 'troop',
  'trouble', 'truck', 'true', 'truly', 'trust', 'truth', 'tube', 'tune', 'turn', 'twelve', 'twenty',
  'twice', 'twin', 'type', 'typical', 'ugly', 'unable', 'uncle', 'under', 'unfair', 'uniform', 'union',
  'unique', 'unit', 'united', 'unknown', 'unless', 'until', 'upon', 'upper', 'upset', 'urban', 'urge', 'use',
  'used', 'useful', 'user', 'usual', 'vacation', 'valid', 'valley', 'value', 'variety', 'various', 'vast',
  'vehicle', 'venture', 'verb', 'version', 'very', 'vessel', 'veteran', 'victim', 'video', 'view',
  'village', 'violin', 'virtual', 'virus', 'visible', 'vision', 'visit', 'visual', 'voice', 'volume', 'vote',
  'wage', 'wait', 'wake', 'walk', 'wall', 'want', 'warm', 'warn', 'wash', 'waste', 'watch', 'water', 'wave',
  'weak', 'wealth', 'wear', 'weather', 'week', 'weigh', 'weight', 'welcome', 'well', 'west', 'wheel', 'when',
  'where', 'whether', 'which', 'while', 'whisper', 'white', 'whole', 'whom', 'whose', 'wide', 'wife',
  'wild', 'will', 'wind', 'window', 'wine', 'wing', 'winner', 'winter', 'wipe', 'wire', 'wisdom', 'wise',
  'wish', 'with', 'within', 'without', 'wolf', 'woman', 'wonder', 'wood', 'wooden', 'word', 'work',
  'worker', 'world', 'worry', 'worth', 'would', 'wound', 'wrap', 'write', 'writer', 'wrong', 'yard',
  'year', 'yellow', 'young', 'youth', 'zero', 'zone',
];

// Only words of 3 to 8 letters count: the board spells words of that range.
const PLAYABLE = [...new Set(WORD_LIST)].filter((w) => w.length >= 3 && w.length <= 8);

// The lookup set: every word the board accepts, lower-case.
export const WORD_SET = new Set(PLAYABLE);

// Words grouped by their real length, for planting on a fresh board.
export const WORDS_BY_LENGTH = {};
for (const word of PLAYABLE) {
  (WORDS_BY_LENGTH[word.length] ??= []).push(word);
}

/** The longest word the dictionary holds. */
export const MAX_WORD = 8;

/** Letters that earn the rare-letter bonus inside a scored word. */
export const RARE_LETTERS = new Set(['J', 'K', 'Q', 'X', 'Z']);

/**
 * A bag of single letters weighted by English frequency, used to fill the
 * cells no planted word covers: common letters turn up often, rare ones
 * rarely, so the board stays spellable.
 */
export const FILLER_BAG =
  'EEEEEEEEEEEEAAAAAAAAAIIIIIIIIIOOOOOOOONNNNNNRRRRRRTTTTTTLLLLSSSSUUUUDDDDGGG' +
  'BBCCMMPPFFHHVVWWYYKJXQZ';
