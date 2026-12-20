import type { TopicVocabDraft, VisualMotif } from '@/data/topics/types';
import type { ConcreteActionKey, ConcreteObjectKey } from './types';

/**
 * Wraps each raw keyword list in strict word boundaries (`\b(?:...)\b`) so short tokens
 * like `er`, `hr`, `lane`, `bill`, `eat`, `ask`, `hem` NEVER match inside unrelated words
 * (e.g. `perfectly`, `through`, `planet`, `billions`, `create`, `task`, `chemistry`).
 */
function wb(source: string): RegExp {
  return new RegExp(`\\b(?:${source})\\b`, 'i');
}

/**
 * High-precision keyword patterns mapping real English vocabulary terms to
 * unmistakable concrete full-color 3D clay illustrations.
 */
const OBJECT_KEYWORD_RULES: ReadonlyArray<[RegExp, ConcreteObjectKey]> = [
  // High-specificity multi-word overrides (prevent cross-domain regex collisions)
  [wb('web developer|front-end|backend|full-stack|programmer'), 'office-laptop'],
  [wb('slide deck|presentation|pitch deck|keynote'), 'bar-line-chart'],
  [wb('elevator pitch'), 'speech-chat'],
  [wb('colleague|coworker|teammate|buddy'), 'family-group'],
  [wb('garlic clove|garlic'), 'tomato-corn'],
  [wb('squirrel|chipmunk'), 'cute-puppy'],
  [wb('elephant|trunk'), 'gray-elephant'],
  [wb('blood drive|donation'), 'heart-mood'],
  [wb('vision check|eye chart'), 'smiling-face'],
  // Greetings, People, Family, Everyday
  [wb('handshake|greet\\w*|hello|welcome|introduce|farewell'), 'handshake'],
  [wb('conversation|small talk|speech|bubble|chat|compliment|apolog\\w*|all-hands|feedback|valedictorian|subtitles?'), 'speech-chat'],
  [wb('passport|id card|driver|license|transcript|diploma|degree|amendment|constitution|certificate|document|form|signature|birth|marriage|invitation|rsvp'), 'id-passport'],
  [wb('school|campus|college|university|commencement|cafeteria|classroom|principal|dorm'), 'school-hall'],
  [wb('syllabus|textbook|books?|novels?|dictionary|notebook|curriculum|prerequisite|notes|bibliography|citation|plot|essay'), 'book-stack'],
  [wb('backpack|schoolbag|knapsack|daypack'), 'backpack'],
  [wb('sunscreen|sunlight|sunny|weather|forecast|golden hour|heat|warm|breeze|seasons?|rainbow|climate'), 'sun-clouds'],
  [wb('rain|umbrella|storm|monsoon|thunder|flood|puddle|drizzle'), 'rain-umbrella'],
  [wb('snow\\w*|winter|frost|blizzard|ice skate|skating|rink|freezing'), 'snow-flake'],
  [wb('phones?|smartphone|voicemail|caller|text message|mobile|power bank|charger'), 'smartphone'],
  [wb('calculator|numbers?|ordinal|decimal|percentage|fraction|inventory|budget|finance|scoreboard|math'), 'calculator'],
  [wb('ruler|measure\\w*|inch|meter|pound|ounce|tape|radius|diameter|dimension|size|hem'), 'ruler-tape'],
  [wb('clock|time|hour|minute|quarter|alarm|shift|overtime|deadline|schedule|version history'), 'wall-clock'],
  [wb('calendar|date|month|week|year|pto|appointment|holiday|anniversary|birthday'), 'wall-calendar'],
  [wb('colors?|shade|palette|crimson|navy|emerald|pastel|paint|pattern|stripe|plaid'), 'color-palette'],
  [wb('compass|preposition|between|behind|above|across|north|direction|overlook|landmark'), 'compass-pin'],
  [wb('wallet|cash|coins?|money|bill|tuition|salary|paycheck|receipt|tip|price|discount|coupon|ticket|admission|credit card'), 'wallet-cash'],
  [wb('shopping|bag|checkout|sale|bargain|mall|boutique|return|refund|cart'), 'shopping-bag'],
  [wb('family|parents?|relatives?|cousins?|siblings?|reunion|child|children|adult|toddler|teenager|senior|supervisor|hr|human resources|alumni|cast|tradition'), 'family-group'],
  [wb('portrait|face|smile|freckles?|beard|mustache|tall|appearance|describe|age'), 'smiling-face'],
  [wb('hair|curly|braids?|ponytail|bangs|barber|salon|shampoo|comb'), 'hair-style'],
  [wb('baby|stroller|diaper|crib|daycare|nanny|childcare|pediatric'), 'baby-stroller'],
  [wb('feelings?|emotions?|happy|anxious|proud|grateful|empathy|calm|yoga|stamina|sportsmanship|kind'), 'heart-mood'],
  // Housing
  [wb('house|yard|porch|roof|chimney|lawn|patio|suburb|home|mailbox|fence'), 'house-yard'],
  [wb('keys?|lease|rent|landlord|tenant|deposit|mortgage|lock|doorknob'), 'house-keys'],
  [wb('apartment|condo|balcony|elevator|lobby|floor|hallway|high-rise'), 'apartment-tower'],
  [wb('dining|table|chair|buffet|feast|potluck|thanksgiving|toast'), 'dining-table'],
  [wb('sofa|couch|living room|armchair|coffee table|rug|curtain|cushion'), 'plush-sofa'],
  [wb('bath|bathtub|tub|shower|towel|sink|faucet|mirror|soap|toilet|bathroom'), 'bathtub-spa'],
  [wb('bed|pillow|blanket|mattress|bedroom|bunk|closet|nightstand|sheet'), 'cozy-bed'],
  [wb('lamp|light|bulb|ceiling|switch|outlet|lantern'), 'floor-lamp'],
  [wb('broom|vacuum|mop|dust|sweep|chore|housework'), 'broom-vacuum'],
  [wb('spray|sponge|detergent|bleach|bucket|wipe|cleaner|sanitize'), 'spray-bucket'],
  [wb('wrench|hammer|screwdriver|drill|pliers|nail|screw|leak|pipe|repair|plumber|tools?|hardware'), 'wrench-hammer'],
  // Food
  [wb('apples?|peaches?|pears?|cherr\\w*|plums?|pomegranates?|fruits?'), 'red-apple'],
  [wb('bananas?|mangoes?|mango|pineapples?|papayas?'), 'yellow-banana'],
  [wb('strawberr\\w*|blueberr\\w*|raspberr\\w*|berr\\w*'), 'strawberry'],
  [wb('watermelons?|melons?|cantaloupes?'), 'watermelon'],
  [wb('grapes?|oranges?|lemons?|limes?|citrus|avocados?'), 'grapes-citrus'],
  [wb('carrots?|broccoli|spinach|lettuce|celery|cabbage|vegetables?|produce|salad|herbs?'), 'carrot-broccoli'],
  [wb('tomato\\w*|corn|peppers?|onions?|garlic|potato\\w*|mushrooms?|cucumbers?|eggplants?'), 'tomato-corn'],
  [wb('meat|beef|steak|chicken|poultry|turkey|pork|lamb|sausage|bacon'), 'steak-poultry'],
  [wb('seafood|salmon|fish|shrimp|crab|lobster|tuna|deli|sushi|oyster'), 'salmon-shrimp'],
  [wb('grocery|aisle|market|supermarket|cart|basket|organic|farmers'), 'grocery-cart'],
  [wb('milk|carton|jar|bottle|can|box|package|container|loaf|dozen'), 'milk-jar'],
  [wb('scale|weight|gram|kilogram|cup|tablespoon|teaspoon|liter|gallon'), 'kitchen-scale'],
  [wb('pot|pan|skillet|oven|stove|boil|simmer|saucepan|kettle|bake'), 'cooking-pot'],
  [wb('knife|cutting board|utensils?|spatula|whisk|peeler|colander|ladle|tongs|bowl|prep'), 'chef-knife'],
  [wb('burger|fries|fast food|sandwich|hot dog|combo|drive-thru|soda'), 'burger-fries'],
  [wb('pizza|slice|cheese|pasta|taco|noodles?'), 'pizza-slice'],
  [wb('restaurant|menu|waiter|server|appetizer|entree|dessert|reservation|check|plate|napkin'), 'restaurant-dish'],
  // Clothing
  [wb('t-shirt|shirt|sweater|hoodie|jeans|pants|shorts|casual|jersey|everyday'), 'tshirt-casual'],
  [wb('coat|jacket|parka|scarf|gloves?|beanie|raincoat|boots?|seasonal|wetsuit'), 'winter-coat'],
  [wb('suit|blazer|tie|dress|skirt|formal|tuxedo|blouse'), 'suit-dress'],
  [wb('pajamas?|sleepwear|robe|underwear|socks|slippers'), 'pajamas-robe'],
  [wb('vest|uniform|apron|scrubs|coverall|workplace cloth\\w*'), 'safety-vest'],
  [wb('shoes?|sneakers?|sandals?|heels?|cleats?|hiking boot|loafers?'), 'sneakers-shoes'],
  [wb('handbag|purse|belt|sunglass\\w*|hat|watch|jewelry|accessory'), 'handbag-hat'],
  [wb('fabric|cotton|wool|silk|denim|floral|fit|zipper|button|collar'), 'fabric-swatch'],
  [wb('sew\\w*|needle|thread|spool|tailor|alteration|stitch|scissors'), 'sewing-spool'],
  [wb('laundry|washer|dryer|iron|stain|fold|hanger'), 'washing-machine'],
  // Health
  [wb('body|arm|leg|shoulder|knee|ankle|heart|lungs?|stomach|brain|muscle|bone|skin|organ'), 'body-silhouette'],
  [wb('toothbrush|toothpaste|floss|hygiene|deodorant|wash|shave|lotion'), 'toothbrush-soap'],
  [wb('fever|cough|sore|headache|symptoms?|rash|sprain|bruise|allergy|thermometer|sick leave'), 'thermometer'],
  [wb('stethoscope|doctor|clinic|checkup|nurse|blood pressure|exam|vet|veterinarian|medical'), 'stethoscope'],
  [wb('pharmacy|pills?|prescription|medicine|capsule|tablet|ointment|syrup|dosage|refill|vitamin'), 'medicine-pills'],
  [wb('first aid|bandage|gauze|antiseptic|splint|ice pack|kit|cpr'), 'firstaid-kit'],
  [wb('tooth|teeth|dental|dentist|cavity|braces|crown|gum|filling'), 'dental-tooth'],
  [wb('ambulance|911|emergency|paramedic|siren|urgent|er'), 'ambulance'],
  [wb('hospital|ward|x-ray|surgery|patient|wheelchair|iv|recovery'), 'hospital-bed'],
  // City, Civic, Transit, Work
  [wb('downtown|skyline|plaza|headquarters|district|tower|skyscraper'), 'city-buildings'],
  [wb('street|sidewalk|crosswalk|curb|lane|avenue|block|intersection|pedestrian'), 'crosswalk-street'],
  [wb('traffic light|signal|red light|green light|crosswalk signal'), 'traffic-light'],
  [wb('stop sign|yield|speed limit|sign|detour|one-way|no parking'), 'stop-sign'],
  [wb('store|shop|escalator|food court|department store|kiosk'), 'mall-storefront'],
  [wb('bank|atm|vault|checking|savings|loan|teller|interest'), 'bank-atm'],
  [wb('library|shelf|librarian|catalog|archive|scholarly database|artifact'), 'library-shelf'],
  [wb('post office|mail|stamp|envelope|parcel|zip code|postcard|card'), 'mailbox-letter'],
  [wb('court|judge|jury|law|legal|gavel|attorney|lawyer|verdict|civil rights|abolition|bias'), 'judge-gavel'],
  [wb('police|safety|security|shield|guard|lifeguard|helmet|goggles|life jacket|crime|neighborhood watch'), 'shield-badge'],
  [wb('disaster|earthquake|hurricane|wildfire|alert|evacuate|shelter|misinformation|plagiarism|defect'), 'warning-alert'],
  [wb('bus|shuttle|fare|bus stop|route|commute'), 'city-bus'],
  [wb('subway|train|metro|rail|station|platform|ticket machine|ferry'), 'subway-train'],
  [wb('car|sedan|suv|taxi|rideshare|ev|electric vehicle|dashboard|trunk|hood'), 'sedan-car'],
  [wb('truck|van|pickup|freight|shipment|forklift|pallet|cargo'), 'delivery-truck'],
  [wb('tire|wheel|engine|battery|brake|oil|windshield|headlight|mechanic|wiper'), 'car-tire-engine'],
  [wb('gas|fuel|pump|mileage|charging|fossil'), 'gas-pump'],
  [wb('map|gps|highway|exit|bridge|tunnel|trailhead|trade route'), 'road-map'],
  [wb('airplane|airport|flight|boarding|runway|jet|airline|luggage'), 'airplane-jet'],
  [wb('briefcase|resume|cv|interview|career|job|occupation|application|offer|conference room|org chart|networking'), 'briefcase-resume'],
  [wb('laptop|computer|keyboard|shortcut|spreadsheet|email|printer|desk|file format|folder|software'), 'office-laptop'],
  [wb('headset|customer support|call center|microphone|receptionist'), 'office-headset'],
  [wb('factory|assembly|warehouse|machinery|manufacturing|gear|raw material|operations|quality'), 'factory-robot'],
  [wb('farm|tractor|barn|crop|harvest|livestock|ranch|landscap\\w*|lawnmower|soil|compost'), 'farm-tractor'],
  [wb('hotel|bell|concierge|front desk|room key|check-in|suite|housekeeping'), 'hotel-bell'],
  [wb('chef|waitstaff|tray|kitchen staff|barista|food service|catering|bussing'), 'chef-tray'],
  [wb('crane|construction|scaffold|blueprint|concrete|lumber|beam|site'), 'crane-beam'],
  [wb('hard hat|ppe|earplug|protective|job safety'), 'hard-hat'],
  [wb('fire extinguisher|smoke|exit sign|hazard|spill'), 'fire-extinguisher'],
  [wb('trophy|promotion|bonus|goal|award|milestone|honors'), 'trophy-chart'],
  // Science, Nature, Animals, Sports, Culture
  [wb('graduation|cap and gown|tassel|major|academic'), 'graduation-cap'],
  [wb('equation|variable|algebra|geometry|formula|calculus'), 'math-board'],
  [wb('graph|chart|bar graph|line chart|probability|data|analytics|statistics'), 'bar-line-chart'],
  [wb('microscope|cell|biology|specimen'), 'microscope'],
  [wb('flask|beaker|test tube|experiment|hypothesis|molecule|atom|chemistry|science|r&d|photosynthesis'), 'science-flask'],
  [wb('globe|world|continent|equator|civilization|dynasty|empire|renaissance|history|immigration|colony|cultural heritage|humanities|carbon footprint'), 'world-globe'],
  [wb('vase|pottery|archaeologist|museum|gallery|primary source'), 'museum-vase'],
  [wb('cloud|browser|bookmark|website|domain|search query|internet|digital|streaming|podcast|wifi'), 'cloud-browser'],
  [wb('saturn|planets?|solar system|galaxy|orbit|gravity|universe|comet|asteroid'), 'ringed-saturn'],
  [wb('rocket|astronaut|spacecraft|launch|mission'), 'space-rocket'],
  [wb('telescope|observatory|stars?|constellation'), 'telescope'],
  [wb('eclipse|moon|twilight|shadow'), 'solar-eclipse'],
  [wb('glacier|mountain|canyon|valley|peak|cliff|waterfall|volcano'), 'glacier-peak'],
  [wb('cactus|desert|oasis|succulent|sand'), 'desert-cactus'],
  [wb('trees?|oak|pine|evergreen|bark|branch|root|rainforest|forest|canopy|woods|wildlife sanctuary'), 'oak-tree'],
  [wb('leaf|leaves|autumn|maple|acorn|sprout'), 'autumn-leaf'],
  [wb('rose|bouquet|petal|stem|thorn|bud|blossom'), 'red-rose'],
  [wb('sunflower|daisy|marigold|pollen|nectar'), 'sunflower'],
  [wb('tulip|lavender|lily|orchid|flowers?'), 'tulip-lavender'],
  [wb('whale|dolphin|shark|stingray|coral|marine|aquarium'), 'blue-whale'],
  [wb('octopus|jellyfish|squid|reef'), 'orange-octopus'],
  [wb('turtle|lizard|chameleon|crocodile|snake|reptile'), 'sea-turtle'],
  [wb('frog|tadpole|amphibian|pond'), 'green-frog'],
  [wb('eagle|hawk|birds?|beak|wing|feather|nest|rooster|hen|duck'), 'golden-eagle'],
  [wb('owl|hummingbird|robin|nocturnal'), 'wide-owl'],
  [wb('butterfly|caterpillar|honeybee|bee|hive|ant|dragonfly|insect'), 'butterfly-bee'],
  [wb('spider|web|arachnid'), 'spider-web'],
  [wb('puppy|dog|kitten|cat|leash|hamster|guinea pig|squirrel|chipmunk|pet'), 'cute-puppy'],
  [wb('sheep|cow|goat|horse|stable|flock|herd|pasture'), 'farm-sheep'],
  [wb('elephant|kangaroo|koala|gorilla|chimpanzee|mammal'), 'gray-elephant'],
  [wb('lion|tiger|cheetah|bear|cub|wolf|fox|deer|moose|wildlife|habitat'), 'lion-bear'],
  [wb('solar panel|solar|photovoltaic|renewable|conservation|energy'), 'solar-panel'],
  [wb('wind turbine|turbine|wind|windmill|recycling'), 'wind-turbine'],
  [wb('park|bench|swing|slide|seesaw|jungle gym|playground|picnic|fountain|amusement'), 'park-swing'],
  [wb('beach|shoreline|tide|wave|rip current|seashell|sandcastle|boardwalk|wetland|peninsula|island'), 'beach-umbrella'],
  [wb('tent|campsite|sleeping bag|camping|trail|hiking|headlamp|bug spray'), 'camping-tent'],
  [wb('campfire|s\'mores|s’mores|bonfire|firewood'), 'campfire'],
  [wb('kayak|paddle|surfboard|surfing|snorkeling|scuba|swimming|sailing|sailboat|pool'), 'kayak-surf'],
  [wb('ski|snowboard\\w*|ice hockey|hockey|sled|slope'), 'skis-board'],
  [wb('soccer|football|kick|pitch|dribble'), 'soccer-ball'],
  [wb('basketball|volleyball|baseball|softball|hoop|rebound|bounce|referee|coach|bat|ball pump'), 'basketball-hoop'],
  [wb('tennis|badminton|racket|shuttlecock|serve|golf|archery|ping-pong'), 'tennis-racket'],
  [wb('bicycle|cycling|bike|track|marathon|sprint|hurdle|jogging'), 'road-bicycle'],
  [wb('dumbbell|kettlebell|yoga mat|jump rope|gym|martial arts|boxing|gymnastics|climbing|dive'), 'dumbbells-mat'],
  [wb('camera|lens|tripod|shutter|aperture|sd card|memory card|photos?'), 'mirrorless-camera'],
  [wb('headphones?|speaker|bluetooth|audio guide|playlist|earbuds'), 'headphones-speaker'],
  [wb('cinema|movie|film|theater|stage|musical|trailer|genre|applause|entertainment'), 'cinema-theater'],
  [wb('piano|orchestra|choir|melody|lyrics|concert'), 'grand-piano'],
  [wb('guitar|acoustic|electric guitar|ukulele'), 'acoustic-guitar'],
  [wb('violin|cello|drum|rhythm|percussion|trumpet|flute'), 'violin-drums'],
  [wb('fireworks|parade|lunar new year|new year|festival|sparkler'), 'fireworks-lantern'],
  [wb('birthday cake|cake|candle|cupcake|frosting'), 'birthday-cake'],
  [wb('balloons?|streamer|gift|wrapping|surprise party|party game|ribbon'), 'balloons-gift'],
];

/**
 * Rich motif-family fallback lists so that even when multiple terms in a topic
 * share a broad motif, every single one receives a distinct concrete drawing.
 */
const MOTIF_TO_CANDIDATES: Record<VisualMotif, ConcreteObjectKey[]> = {
  'wave-greeting': ['handshake', 'speech-chat', 'smiling-face', 'family-group', 'heart-mood', 'wall-calendar', 'id-passport', 'smartphone'],
  'id-form': ['id-passport', 'book-stack', 'briefcase-resume', 'office-laptop', 'wall-calendar', 'mailbox-letter', 'wallet-cash', 'shield-badge'],
  'school-building': ['school-hall', 'book-stack', 'backpack', 'graduation-cap', 'math-board', 'wall-clock', 'library-shelf', 'office-laptop'],
  'study-books': ['book-stack', 'library-shelf', 'math-board', 'backpack', 'office-laptop', 'graduation-cap', 'bar-line-chart', 'wall-calendar'],
  'graduation-cap': ['graduation-cap', 'id-passport', 'school-hall', 'book-stack', 'trophy-chart', 'balloons-gift', 'family-group', 'sunflower'],
  'speech-bubbles': ['speech-chat', 'handshake', 'office-headset', 'smartphone', 'family-group', 'heart-mood', 'cinema-theater', 'book-stack'],
  'weather-sun': ['sun-clouds', 'rain-umbrella', 'snow-flake', 'glacier-peak', 'desert-cactus', 'beach-umbrella', 'wind-turbine', 'solar-panel'],
  'telephone': ['smartphone', 'office-headset', 'speech-chat', 'cloud-browser', 'wall-clock', 'mailbox-letter', 'id-passport', 'office-laptop'],
  'numbers-calc': ['calculator', 'bar-line-chart', 'math-board', 'wall-clock', 'ruler-tape', 'wallet-cash', 'kitchen-scale', 'wall-calendar'],
  'ruler-measure': ['ruler-tape', 'kitchen-scale', 'calculator', 'wrench-hammer', 'math-board', 'compass-pin', 'fabric-swatch', 'sewing-spool'],
  'clock-time': ['wall-clock', 'wall-calendar', 'smartphone', 'office-laptop', 'city-bus', 'airplane-jet', 'calculator', 'sun-clouds'],
  'calendar-date': ['wall-calendar', 'wall-clock', 'balloons-gift', 'fireworks-lantern', 'id-passport', 'airplane-jet', 'briefcase-resume', 'school-hall'],
  'shapes-colors': ['color-palette', 'fabric-swatch', 'ruler-tape', 'math-board', 'balloons-gift', 'red-rose', 'sunflower', 'tulip-lavender'],
  'compass-position': ['compass-pin', 'road-map', 'world-globe', 'crosswalk-street', 'stop-sign', 'city-buildings', 'park-swing', 'house-yard'],
  'money-wallet': ['wallet-cash', 'bank-atm', 'shopping-bag', 'calculator', 'mall-storefront', 'grocery-cart', 'id-passport', 'briefcase-resume'],
  'shopping-bag': ['shopping-bag', 'mall-storefront', 'grocery-cart', 'wallet-cash', 'tshirt-casual', 'sneakers-shoes', 'handbag-hat', 'milk-jar'],
  'family-people': ['family-group', 'smiling-face', 'handshake', 'baby-stroller', 'heart-mood', 'dining-table', 'house-yard', 'balloons-gift'],
  'portrait-face': ['smiling-face', 'hair-style', 'family-group', 'heart-mood', 'tshirt-casual', 'handbag-hat', 'id-passport', 'speech-chat'],
  'baby-care': ['baby-stroller', 'family-group', 'cozy-bed', 'heart-mood', 'milk-jar', 'bathtub-spa', 'pajamas-robe', 'cute-puppy'],
  'document-seal': ['id-passport', 'judge-gavel', 'bank-atm', 'mailbox-letter', 'briefcase-resume', 'graduation-cap', 'book-stack', 'shield-badge'],
  'heart-emotion': ['heart-mood', 'smiling-face', 'family-group', 'handshake', 'sunflower', 'balloons-gift', 'speech-chat', 'trophy-chart'],
  'house-home': ['house-yard', 'apartment-tower', 'house-keys', 'plush-sofa', 'dining-table', 'cozy-bed', 'floor-lamp', 'bathtub-spa'],
  'key-lease': ['house-keys', 'id-passport', 'house-yard', 'apartment-tower', 'wallet-cash', 'mailbox-letter', 'briefcase-resume', 'hotel-bell'],
  'apartment-building': ['apartment-tower', 'city-buildings', 'house-keys', 'house-yard', 'plush-sofa', 'floor-lamp', 'mailbox-letter', 'cozy-bed'],
  'garden-yard': ['oak-tree', 'sunflower', 'red-rose', 'tulip-lavender', 'house-yard', 'farm-tractor', 'park-swing', 'autumn-leaf'],
  'dining-table': ['dining-table', 'restaurant-dish', 'cooking-pot', 'birthday-cake', 'milk-jar', 'chef-knife', 'floor-lamp', 'plush-sofa'],
  'sofa-living': ['plush-sofa', 'floor-lamp', 'dining-table', 'house-yard', 'cozy-bed', 'headphones-speaker', 'cinema-theater', 'book-stack'],
  'bath-tub': ['bathtub-spa', 'toothbrush-soap', 'washing-machine', 'spray-bucket', 'pajamas-robe', 'tshirt-casual', 'floor-lamp', 'mirrorless-camera'],
  'bed-bedroom': ['cozy-bed', 'floor-lamp', 'pajamas-robe', 'plush-sofa', 'wall-clock', 'book-stack', 'baby-stroller', 'backpack'],
  'broom-clean': ['broom-vacuum', 'spray-bucket', 'washing-machine', 'bathtub-spa', 'wrench-hammer', 'house-yard', 'tshirt-casual', 'cooking-pot'],
  'wrench-repair': ['wrench-hammer', 'hard-hat', 'crane-beam', 'ruler-tape', 'car-tire-engine', 'factory-robot', 'fire-extinguisher', 'floor-lamp'],
  'fruit-basket': ['red-apple', 'yellow-banana', 'strawberry', 'watermelon', 'grapes-citrus', 'grocery-cart', 'milk-jar', 'kitchen-scale'],
  'vegetables': ['carrot-broccoli', 'tomato-corn', 'grocery-cart', 'chef-knife', 'cooking-pot', 'kitchen-scale', 'farm-tractor', 'oak-tree'],
  'meat-protein': ['steak-poultry', 'salmon-shrimp', 'burger-fries', 'cooking-pot', 'chef-knife', 'restaurant-dish', 'grocery-cart', 'kitchen-scale'],
  'fish-seafood': ['salmon-shrimp', 'blue-whale', 'orange-octopus', 'sea-turtle', 'restaurant-dish', 'cooking-pot', 'grocery-cart', 'chef-knife'],
  'grocery-cart': ['grocery-cart', 'shopping-bag', 'milk-jar', 'red-apple', 'carrot-broccoli', 'wallet-cash', 'kitchen-scale', 'mall-storefront'],
  'package-jar': ['milk-jar', 'grocery-cart', 'kitchen-scale', 'shopping-bag', 'mailbox-letter', 'delivery-truck', 'balloons-gift', 'cooking-pot'],
  'cooking-pot': ['cooking-pot', 'chef-knife', 'kitchen-scale', 'restaurant-dish', 'steak-poultry', 'carrot-broccoli', 'chef-tray', 'dining-table'],
  'knife-utensil': ['chef-knife', 'cooking-pot', 'kitchen-scale', 'restaurant-dish', 'dining-table', 'chef-tray', 'milk-jar', 'tomato-corn'],
  'burger-fastfood': ['burger-fries', 'pizza-slice', 'restaurant-dish', 'milk-jar', 'wallet-cash', 'shopping-bag', 'chef-tray', 'dining-table'],
  'restaurant-plate': ['restaurant-dish', 'dining-table', 'chef-tray', 'pizza-slice', 'burger-fries', 'steak-poultry', 'salmon-shrimp', 'cooking-pot'],
  'tshirt-casual': ['tshirt-casual', 'winter-coat', 'suit-dress', 'pajamas-robe', 'sneakers-shoes', 'handbag-hat', 'fabric-swatch', 'shopping-bag'],
  'winter-coat': ['winter-coat', 'tshirt-casual', 'snow-flake', 'rain-umbrella', 'sneakers-shoes', 'handbag-hat', 'fabric-swatch', 'suit-dress'],
  'pajamas-sleep': ['pajamas-robe', 'cozy-bed', 'tshirt-casual', 'bathtub-spa', 'washing-machine', 'floor-lamp', 'fabric-swatch', 'sneakers-shoes'],
  'hardhat-uniform': ['safety-vest', 'hard-hat', 'suit-dress', 'chef-tray', 'shield-badge', 'stethoscope', 'sneakers-shoes', 'wrench-hammer'],
  'shoes-bag': ['sneakers-shoes', 'handbag-hat', 'backpack', 'tshirt-casual', 'winter-coat', 'shopping-bag', 'road-bicycle', 'camping-tent'],
  'fabric-pattern': ['fabric-swatch', 'color-palette', 'sewing-spool', 'tshirt-casual', 'suit-dress', 'winter-coat', 'ruler-tape', 'washing-machine'],
  'sewing-needle': ['sewing-spool', 'fabric-swatch', 'ruler-tape', 'tshirt-casual', 'suit-dress', 'color-palette', 'handbag-hat', 'washing-machine'],
  'laundry-wash': ['washing-machine', 'spray-bucket', 'tshirt-casual', 'fabric-swatch', 'bathtub-spa', 'broom-vacuum', 'pajamas-robe', 'sun-clouds'],
  'body-anatomy': ['body-silhouette', 'heart-mood', 'stethoscope', 'dental-tooth', 'dumbbells-mat', 'thermometer', 'smiling-face', 'firstaid-kit'],
  'toothbrush-hygiene': ['toothbrush-soap', 'bathtub-spa', 'dental-tooth', 'spray-bucket', 'hair-style', 'body-silhouette', 'medicine-pills', 'washing-machine'],
  'thermometer-symptom': ['thermometer', 'medicine-pills', 'stethoscope', 'firstaid-kit', 'hospital-bed', 'ambulance', 'body-silhouette', 'warning-alert'],
  'stethoscope-clinic': ['stethoscope', 'hospital-bed', 'medicine-pills', 'thermometer', 'firstaid-kit', 'ambulance', 'id-passport', 'body-silhouette'],
  'pill-pharmacy': ['medicine-pills', 'firstaid-kit', 'thermometer', 'stethoscope', 'milk-jar', 'toothbrush-soap', 'hospital-bed', 'wallet-cash'],
  'firstaid-cross': ['firstaid-kit', 'ambulance', 'medicine-pills', 'thermometer', 'shield-badge', 'hospital-bed', 'warning-alert', 'stethoscope'],
  'tooth-dental': ['dental-tooth', 'toothbrush-soap', 'stethoscope', 'medicine-pills', 'smiling-face', 'firstaid-kit', 'wall-calendar', 'hospital-bed'],
  'hospital-bed': ['hospital-bed', 'ambulance', 'stethoscope', 'firstaid-kit', 'medicine-pills', 'thermometer', 'body-silhouette', 'id-passport'],
  'city-skyline': ['city-buildings', 'crosswalk-street', 'mall-storefront', 'traffic-light', 'city-bus', 'subway-train', 'apartment-tower', 'bank-atm'],
  'traffic-light': ['traffic-light', 'stop-sign', 'crosswalk-street', 'sedan-car', 'city-bus', 'road-bicycle', 'road-map', 'warning-alert'],
  'mall-store': ['mall-storefront', 'shopping-bag', 'wallet-cash', 'tshirt-casual', 'grocery-cart', 'city-buildings', 'handbag-hat', 'dining-table'],
  'bank-vault': ['bank-atm', 'wallet-cash', 'calculator', 'id-passport', 'briefcase-resume', 'office-laptop', 'shield-badge', 'city-buildings'],
  'library-books': ['library-shelf', 'book-stack', 'museum-vase', 'office-laptop', 'cloud-browser', 'world-globe', 'school-hall', 'id-passport'],
  'mail-post': ['mailbox-letter', 'delivery-truck', 'id-passport', 'balloons-gift', 'wallet-cash', 'book-stack', 'wall-calendar', 'office-laptop'],
  'car-license': ['id-passport', 'sedan-car', 'stop-sign', 'traffic-light', 'car-tire-engine', 'road-map', 'shield-badge', 'gas-pump'],
  'gavel-law': ['judge-gavel', 'shield-badge', 'id-passport', 'bank-atm', 'book-stack', 'warning-alert', 'family-group', 'city-buildings'],
  'shield-safety': ['shield-badge', 'hard-hat', 'fire-extinguisher', 'firstaid-kit', 'warning-alert', 'safety-vest', 'ambulance', 'stop-sign'],
  'alert-disaster': ['warning-alert', 'fire-extinguisher', 'ambulance', 'shield-badge', 'rain-umbrella', 'firstaid-kit', 'smartphone', 'floor-lamp'],
  'bus-transit': ['city-bus', 'subway-train', 'road-map', 'wall-clock', 'wallet-cash', 'crosswalk-street', 'traffic-light', 'road-bicycle'],
  'road-sign': ['stop-sign', 'traffic-light', 'road-map', 'compass-pin', 'crosswalk-street', 'warning-alert', 'sedan-car', 'city-bus'],
  'map-pin': ['road-map', 'compass-pin', 'world-globe', 'city-buildings', 'camping-tent', 'beach-umbrella', 'airplane-jet', 'sedan-car'],
  'car-sedan': ['sedan-car', 'delivery-truck', 'car-tire-engine', 'gas-pump', 'city-bus', 'road-map', 'traffic-light', 'house-keys'],
  'car-engine': ['car-tire-engine', 'gas-pump', 'wrench-hammer', 'sedan-car', 'delivery-truck', 'warning-alert', 'factory-robot', 'hard-hat'],
  'airplane-travel': ['airplane-jet', 'id-passport', 'road-map', 'backpack', 'wall-clock', 'hotel-bell', 'world-globe', 'mirrorless-camera'],
  'briefcase-job': ['briefcase-resume', 'office-laptop', 'handshake', 'trophy-chart', 'suit-dress', 'bar-line-chart', 'wall-calendar', 'office-headset'],
  'laptop-office': ['office-laptop', 'cloud-browser', 'office-headset', 'smartphone', 'bar-line-chart', 'calculator', 'briefcase-resume', 'headphones-speaker'],
  'factory-gear': ['factory-robot', 'delivery-truck', 'wrench-hammer', 'hard-hat', 'crane-beam', 'safety-vest', 'bar-line-chart', 'fire-extinguisher'],
  'plant-farm': ['farm-tractor', 'oak-tree', 'carrot-broccoli', 'tomato-corn', 'farm-sheep', 'sunflower', 'autumn-leaf', 'red-apple'],
  'hotel-key': ['hotel-bell', 'house-keys', 'cozy-bed', 'backpack', 'dining-table', 'airplane-jet', 'id-passport', 'city-buildings'],
  'hammer-tool': ['wrench-hammer', 'ruler-tape', 'crane-beam', 'hard-hat', 'safety-vest', 'factory-robot', 'house-yard', 'fire-extinguisher'],
  'helmet-construction': ['hard-hat', 'crane-beam', 'safety-vest', 'wrench-hammer', 'warning-alert', 'delivery-truck', 'fire-extinguisher', 'shield-badge'],
  'essay-pen': ['book-stack', 'office-laptop', 'library-shelf', 'id-passport', 'graduation-cap', 'bar-line-chart', 'speech-chat', 'cloud-browser'],
  'math-formula': ['math-board', 'calculator', 'bar-line-chart', 'ruler-tape', 'book-stack', 'office-laptop', 'science-flask', 'wall-clock'],
  'science-flask': ['science-flask', 'microscope', 'math-board', 'bar-line-chart', 'solar-panel', 'telescope', 'oak-tree', 'world-globe'],
  'globe-history': ['world-globe', 'museum-vase', 'library-shelf', 'id-passport', 'judge-gavel', 'road-map', 'school-hall', 'compass-pin'],
  'computer-web': ['cloud-browser', 'office-laptop', 'smartphone', 'shield-badge', 'library-shelf', 'bar-line-chart', 'office-headset', 'warning-alert'],
  'planet-space': ['ringed-saturn', 'space-rocket', 'telescope', 'solar-eclipse', 'world-globe', 'science-flask', 'sun-clouds', 'compass-pin'],
  'tree-flower': ['oak-tree', 'autumn-leaf', 'red-rose', 'sunflower', 'tulip-lavender', 'desert-cactus', 'butterfly-bee', 'farm-tractor'],
  'animal-wildlife': ['gray-elephant', 'lion-bear', 'blue-whale', 'orange-octopus', 'sea-turtle', 'green-frog', 'golden-eagle', 'wide-owl', 'cute-puppy', 'farm-sheep', 'butterfly-bee', 'spider-web'],
  'solar-energy': ['solar-panel', 'wind-turbine', 'sun-clouds', 'oak-tree', 'sedan-car', 'world-globe', 'factory-robot', 'bar-line-chart'],
  'park-bench': ['park-swing', 'oak-tree', 'road-bicycle', 'cute-puppy', 'sun-clouds', 'soccer-ball', 'sunflower', 'camping-tent'],
  'beach-wave': ['beach-umbrella', 'kayak-surf', 'sea-turtle', 'blue-whale', 'sun-clouds', 'orange-octopus', 'camping-tent', 'skis-board'],
  'camp-outdoor': ['camping-tent', 'campfire', 'oak-tree', 'backpack', 'glacier-peak', 'road-map', 'kayak-surf', 'compass-pin'],
  'ball-sport': ['soccer-ball', 'basketball-hoop', 'tennis-racket', 'skis-board', 'road-bicycle', 'dumbbells-mat', 'trophy-chart', 'sneakers-shoes'],
  'camera-photo': ['mirrorless-camera', 'telescope', 'cinema-theater', 'smartphone', 'sun-clouds', 'headphones-speaker', 'office-laptop', 'color-palette'],
  'music-note': ['grand-piano', 'acoustic-guitar', 'violin-drums', 'headphones-speaker', 'cinema-theater', 'speech-chat', 'balloons-gift', 'fireworks-lantern'],
  'gift-holiday': ['balloons-gift', 'birthday-cake', 'fireworks-lantern', 'dining-table', 'red-rose', 'trophy-chart', 'family-group', 'mailbox-letter'],
  'action-talk': ['speech-chat', 'handshake', 'office-headset', 'smartphone', 'family-group', 'cinema-theater', 'book-stack', 'heart-mood'],
  'action-move': ['road-bicycle', 'sneakers-shoes', 'soccer-ball', 'compass-pin', 'city-bus', 'airplane-jet', 'kayak-surf', 'camping-tent'],
  'action-write': ['book-stack', 'office-laptop', 'id-passport', 'mailbox-letter', 'math-board', 'bar-line-chart', 'wall-calendar', 'briefcase-resume'],
  'action-check': ['trophy-chart', 'shield-badge', 'calculator', 'wall-calendar', 'bar-line-chart', 'firstaid-kit', 'stethoscope', 'wrench-hammer'],
};

const ACTION_KEYWORD_RULES: ReadonlyArray<[RegExp, ConcreteActionKey]> = [
  [wb('greet|shake hands|wave|introduce|welcome|hug'), 'act-greet'],
  [wb('call|phone|dial|leave a message|hang up|text'), 'act-phone'],
  [wb('ask|talk|say|chat|discuss|apolog\\w*|thank|compliment|negotiate|advocate|recommend|interview|congratulate|cheer'), 'act-talk'],
  [wb('write|fill out|sign|draft|cite|paraphrase|chronicle|plot|formulate|record|resume|apply|submit|take notes|edit'), 'act-write'],
  [wb('read|study|research|verify|cross-check|analyze|audit|enroll|review|search|filter|browse'), 'act-read'],
  [wb('buy|shop|pay|budget|save|deposit|withdraw|bargain|order|tip|book|reserve|rent|exchange'), 'act-shop'],
  [wb('cook|boil|bake|chop|stir|fry|grill|slice|roast|simmer|preheat|measure|prepare|peel'), 'act-cook'],
  [wb('eat|dine|taste|sip|drink|serve|host|feast'), 'act-eat'],
  [wb('clean|sweep|mop|vacuum|wipe|rinse|dust|tidy|sort|pack out|declutter'), 'act-clean'],
  [wb('fix|repair|tighten|hammer|install|replace|assemble|operate|build|inspect|inflate|tune'), 'act-repair'],
  [wb('wear|put on|try on|zip|button|lace up|strap on|dress|hem|sew|alter'), 'act-dress'],
  [wb('wash|laundry|fold|iron|dry|brush|floss|shower'), 'act-wash'],
  [wb('treat|checkup|prescribe|bandage|vaccinate|adopt|groom|feed|rest|recover|hydrate|sunscreen'), 'act-care'],
  [wb('drive|park|brake|merge|yield|pull over|refuel|load'), 'act-drive'],
  [wb('board|transfer|catch the bus|commute|ride'), 'act-transit'],
  [wb('navigate|turn|cross|follow|wander|hike|hit the trail|pitch a tent|put out|explore'), 'act-navigate'],
  [wb('work|clock in|delegate|escalate|report|back up|export|share|compress|unzip|pair|solve|multiply|round'), 'act-work'],
  [wb('collaborate|team|cover a shift|take turns|rehearse|mentor|network|volunteer|vote'), 'act-team'],
  [wb('plant|water|prune|mow|harvest|sprout|shed|pollinate|trim|arrange|wilt|bloom|restore'), 'act-plant'],
  [wb('experiment|observe|microscope|conclusion|excavate|erode|preserve'), 'act-lab'],
  [wb('launch|orbit|telescope|space'), 'act-space'],
  [wb('camouflage|hatch|glide|bask|soar|hover|spin|chirp|sting|graze|hibernate|forage|poach|migrate|adapt'), 'act-wildlife'],
  [wb('conserve|cut emissions|switch to renewables|recycle|compost'), 'act-eco'],
  [wb('run|jog|sprint|dribble|serve|score|pass|tie|dive|warm up|stretch|work out|pace|beat|rerack|push on the swing'), 'act-run-sport'],
  [wb('swim|snorkel|surf|catch a wave|wade|carve|ski|glide on ice|kayak|sail'), 'act-water-snow'],
  [wb('frame|zoom|exposure|photo|play an instrument|sing|hum|binge|spoil|ovation'), 'act-photo-music'],
  [wb('celebrate|decorate|make a wish|blow out|unwrap|raise a toast|throw a party|toss graduation|walk across the stage|turn the tassel'), 'act-celebrate'],
];

const MOTIF_TO_ACTIONS: Record<VisualMotif, ConcreteActionKey[]> = {
  'wave-greeting': ['act-greet', 'act-talk', 'act-team', 'act-celebrate'],
  'id-form': ['act-write', 'act-check', 'act-read', 'act-work'],
  'school-building': ['act-read', 'act-write', 'act-team', 'act-check'],
  'study-books': ['act-read', 'act-write', 'act-check', 'act-talk'],
  'graduation-cap': ['act-celebrate', 'act-read', 'act-team', 'act-check'],
  'speech-bubbles': ['act-talk', 'act-greet', 'act-team', 'act-phone'],
  'weather-sun': ['act-navigate', 'act-eco', 'act-water-snow', 'act-dress'],
  'telephone': ['act-phone', 'act-talk', 'act-work', 'act-check'],
  'numbers-calc': ['act-work', 'act-check', 'act-write', 'act-shop'],
  'ruler-measure': ['act-repair', 'act-check', 'act-write', 'act-dress'],
  'clock-time': ['act-work', 'act-check', 'act-transit', 'act-run-sport'],
  'calendar-date': ['act-check', 'act-write', 'act-celebrate', 'act-work'],
  'shapes-colors': ['act-photo-music', 'act-dress', 'act-write', 'act-check'],
  'compass-position': ['act-navigate', 'act-drive', 'act-transit', 'act-check'],
  'money-wallet': ['act-shop', 'act-work', 'act-check', 'act-write'],
  'shopping-bag': ['act-shop', 'act-dress', 'act-check', 'act-talk'],
  'family-people': ['act-team', 'act-greet', 'act-celebrate', 'act-talk'],
  'portrait-face': ['act-greet', 'act-talk', 'act-dress', 'act-care'],
  'baby-care': ['act-care', 'act-team', 'act-clean', 'act-wash'],
  'document-seal': ['act-write', 'act-check', 'act-read', 'act-work'],
  'heart-emotion': ['act-care', 'act-greet', 'act-celebrate', 'act-talk'],
  'house-home': ['act-clean', 'act-repair', 'act-celebrate', 'act-shop'],
  'key-lease': ['act-shop', 'act-write', 'act-check', 'act-greet'],
  'apartment-building': ['act-clean', 'act-repair', 'act-team', 'act-check'],
  'garden-yard': ['act-plant', 'act-eco', 'act-clean', 'act-navigate'],
  'dining-table': ['act-eat', 'act-cook', 'act-celebrate', 'act-greet'],
  'sofa-living': ['act-clean', 'act-read', 'act-talk', 'act-photo-music'],
  'bath-tub': ['act-wash', 'act-clean', 'act-care', 'act-repair'],
  'bed-bedroom': ['act-clean', 'act-care', 'act-wash', 'act-read'],
  'broom-clean': ['act-clean', 'act-wash', 'act-repair', 'act-check'],
  'wrench-repair': ['act-repair', 'act-check', 'act-clean', 'act-work'],
  'fruit-basket': ['act-eat', 'act-shop', 'act-cook', 'act-plant'],
  'vegetables': ['act-cook', 'act-plant', 'act-shop', 'act-eat'],
  'meat-protein': ['act-cook', 'act-eat', 'act-shop', 'act-check'],
  'fish-seafood': ['act-cook', 'act-eat', 'act-shop', 'act-water-snow'],
  'grocery-cart': ['act-shop', 'act-check', 'act-eat', 'act-clean'],
  'package-jar': ['act-shop', 'act-clean', 'act-cook', 'act-check'],
  'cooking-pot': ['act-cook', 'act-eat', 'act-clean', 'act-check'],
  'knife-utensil': ['act-cook', 'act-eat', 'act-clean', 'act-repair'],
  'burger-fastfood': ['act-eat', 'act-shop', 'act-cook', 'act-talk'],
  'restaurant-plate': ['act-eat', 'act-talk', 'act-shop', 'act-cook'],
  'tshirt-casual': ['act-dress', 'act-wash', 'act-shop', 'act-clean'],
  'winter-coat': ['act-dress', 'act-shop', 'act-water-snow', 'act-wash'],
  'pajamas-sleep': ['act-dress', 'act-wash', 'act-care', 'act-clean'],
  'hardhat-uniform': ['act-dress', 'act-repair', 'act-work', 'act-check'],
  'shoes-bag': ['act-dress', 'act-run-sport', 'act-navigate', 'act-shop'],
  'fabric-pattern': ['act-dress', 'act-shop', 'act-wash', 'act-write'],
  'sewing-needle': ['act-dress', 'act-repair', 'act-check', 'act-work'],
  'laundry-wash': ['act-wash', 'act-clean', 'act-dress', 'act-check'],
  'body-anatomy': ['act-care', 'act-run-sport', 'act-wash', 'act-check'],
  'toothbrush-hygiene': ['act-wash', 'act-care', 'act-clean', 'act-check'],
  'thermometer-symptom': ['act-care', 'act-check', 'act-talk', 'act-phone'],
  'stethoscope-clinic': ['act-care', 'act-check', 'act-talk', 'act-write'],
  'pill-pharmacy': ['act-care', 'act-shop', 'act-check', 'act-read'],
  'firstaid-cross': ['act-care', 'act-check', 'act-phone', 'act-clean'],
  'tooth-dental': ['act-wash', 'act-care', 'act-check', 'act-talk'],
  'hospital-bed': ['act-care', 'act-check', 'act-team', 'act-phone'],
  'city-skyline': ['act-navigate', 'act-transit', 'act-shop', 'act-talk'],
  'traffic-light': ['act-drive', 'act-navigate', 'act-check', 'act-transit'],
  'mall-store': ['act-shop', 'act-dress', 'act-eat', 'act-talk'],
  'bank-vault': ['act-shop', 'act-work', 'act-write', 'act-check'],
  'library-books': ['act-read', 'act-write', 'act-check', 'act-talk'],
  'mail-post': ['act-write', 'act-shop', 'act-check', 'act-work'],
  'car-license': ['act-drive', 'act-write', 'act-check', 'act-read'],
  'gavel-law': ['act-talk', 'act-read', 'act-check', 'act-write'],
  'shield-safety': ['act-check', 'act-care', 'act-dress', 'act-phone'],
  'alert-disaster': ['act-check', 'act-phone', 'act-care', 'act-navigate'],
  'bus-transit': ['act-transit', 'act-navigate', 'act-shop', 'act-eco'],
  'road-sign': ['act-drive', 'act-navigate', 'act-check', 'act-transit'],
  'map-pin': ['act-navigate', 'act-drive', 'act-transit', 'act-photo-music'],
  'car-sedan': ['act-drive', 'act-repair', 'act-navigate', 'act-shop'],
  'car-engine': ['act-repair', 'act-drive', 'act-check', 'act-work'],
  'airplane-travel': ['act-transit', 'act-navigate', 'act-check', 'act-shop'],
  'briefcase-job': ['act-work', 'act-talk', 'act-write', 'act-team'],
  'laptop-office': ['act-work', 'act-write', 'act-read', 'act-check'],
  'factory-gear': ['act-repair', 'act-work', 'act-check', 'act-drive'],
  'plant-farm': ['act-plant', 'act-eco', 'act-care', 'act-wildlife'],
  'hotel-key': ['act-greet', 'act-shop', 'act-check', 'act-clean'],
  'hammer-tool': ['act-repair', 'act-work', 'act-check', 'act-clean'],
  'helmet-construction': ['act-repair', 'act-dress', 'act-check', 'act-work'],
  'essay-pen': ['act-write', 'act-read', 'act-check', 'act-work'],
  'math-formula': ['act-work', 'act-write', 'act-check', 'act-read'],
  'science-flask': ['act-lab', 'act-read', 'act-write', 'act-check'],
  'globe-history': ['act-read', 'act-talk', 'act-write', 'act-eco'],
  'computer-web': ['act-work', 'act-read', 'act-write', 'act-check'],
  'planet-space': ['act-space', 'act-lab', 'act-read', 'act-navigate'],
  'tree-flower': ['act-plant', 'act-eco', 'act-wildlife', 'act-care'],
  'animal-wildlife': ['act-wildlife', 'act-care', 'act-photo-music', 'act-eco'],
  'solar-energy': ['act-eco', 'act-repair', 'act-plant', 'act-check'],
  'park-bench': ['act-run-sport', 'act-navigate', 'act-team', 'act-eat'],
  'beach-wave': ['act-water-snow', 'act-navigate', 'act-care', 'act-clean'],
  'camp-outdoor': ['act-navigate', 'act-clean', 'act-cook', 'act-wildlife'],
  'ball-sport': ['act-run-sport', 'act-team', 'act-dress', 'act-check'],
  'camera-photo': ['act-photo-music', 'act-check', 'act-navigate', 'act-work'],
  'music-note': ['act-photo-music', 'act-team', 'act-talk', 'act-celebrate'],
  'gift-holiday': ['act-celebrate', 'act-greet', 'act-eat', 'act-shop'],
  'action-talk': ['act-talk', 'act-greet', 'act-team', 'act-phone'],
  'action-move': ['act-run-sport', 'act-navigate', 'act-drive', 'act-water-snow'],
  'action-write': ['act-write', 'act-read', 'act-work', 'act-check'],
  'action-check': ['act-check', 'act-work', 'act-repair', 'act-read'],
};

const ALL_OBJECT_POOL: ConcreteObjectKey[] = [
  'book-stack', 'wall-clock', 'smartphone', 'wallet-cash', 'compass-pin',
  'trophy-chart', 'world-globe', 'oak-tree', 'sun-clouds', 'briefcase-resume',
  'shopping-bag', 'heart-mood', 'family-group', 'office-laptop', 'shield-badge',
];

const ALL_ACTION_POOL: ConcreteActionKey[] = [
  'act-talk', 'act-write', 'act-check', 'act-work', 'act-team',
  'act-navigate', 'act-shop', 'act-read', 'act-care', 'act-celebrate',
];

export function resolveConcreteObjectsForTopic(objects: TopicVocabDraft[]): ConcreteObjectKey[] {
  const slice = objects.slice(0, 8);
  const assigned: Array<ConcreteObjectKey | null> = slice.map(() => null);
  const used = new Set<ConcreteObjectKey>();

  // Phase A: Claim ALL exact word-boundary matches first so earlier fallback slots
  // can NEVER steal a later slot's exact literal illustration (e.g., telescope / rocket / eclipse).
  slice.forEach((item, idx) => {
    const wordText = item.word.toLowerCase();
    for (const [pattern, candidate] of OBJECT_KEYWORD_RULES) {
      if (pattern.test(wordText) && !used.has(candidate)) {
        used.add(candidate);
        assigned[idx] = candidate;
        return;
      }
    }
  });

  // Phase B: Fill remaining slots strictly within the topic's domain motif family first,
  // then collocation with word boundaries, then global unique fallback.
  return slice.map((item, idx) => {
    if (assigned[idx]) return assigned[idx]!;

    const family = MOTIF_TO_CANDIDATES[item.motif] ?? ALL_OBJECT_POOL;
    for (const candidate of family) {
      if (!used.has(candidate)) {
        used.add(candidate);
        return candidate;
      }
    }

    const collocationText = item.collocation.toLowerCase();
    for (const [pattern, candidate] of OBJECT_KEYWORD_RULES) {
      if (pattern.test(collocationText) && !used.has(candidate)) {
        used.add(candidate);
        return candidate;
      }
    }

    for (const candidate of ALL_OBJECT_POOL) {
      if (!used.has(candidate)) {
        used.add(candidate);
        return candidate;
      }
    }
    return 'book-stack';
  });
}

export function resolveConcreteActionsForTopic(actions: TopicVocabDraft[]): ConcreteActionKey[] {
  const slice = actions.slice(0, 4);
  const assigned: Array<ConcreteActionKey | null> = slice.map(() => null);
  const used = new Set<ConcreteActionKey>();

  // Phase A: Claim exact verb matches first across all 4 action slots
  slice.forEach((item, idx) => {
    const wordText = item.word.toLowerCase();
    for (const [pattern, candidate] of ACTION_KEYWORD_RULES) {
      if (pattern.test(wordText) && !used.has(candidate)) {
        used.add(candidate);
        assigned[idx] = candidate;
        return;
      }
    }
  });

  // Phase B: Fill remaining action slots from domain motif family
  return slice.map((item, idx) => {
    if (assigned[idx]) return assigned[idx]!;

    const family = MOTIF_TO_ACTIONS[item.motif] ?? ALL_ACTION_POOL;
    for (const candidate of family) {
      if (!used.has(candidate)) {
        used.add(candidate);
        return candidate;
      }
    }

    for (const candidate of ALL_ACTION_POOL) {
      if (!used.has(candidate)) {
        used.add(candidate);
        return candidate;
      }
    }
    return 'act-check';
  });
}
