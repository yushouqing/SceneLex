import type { TopicVocabDraft, VisualMotif } from '@/data/topics/types';
import type { ConcreteActionKey, ConcreteObjectKey } from './types';

/**
 * High-precision keyword patterns mapping real English vocabulary terms to
 * unmistakable concrete full-color Ligne-Claire illustrations.
 */
const OBJECT_KEYWORD_RULES: ReadonlyArray<[RegExp, ConcreteObjectKey]> = [
  // Greetings, People, Family, Everyday
  [/handshake|greet|hello|welcome|introduce|farewell|handshake/, 'handshake'],
  [/conversation|small talk|speech|bubble|chat|compliment|apolog|all-hands|feedback|valedictorian|subtitles/, 'speech-chat'],
  [/passport|id card|driver|license|transcript|diploma|degree|amendment|constitution|certificate|document|form|signature|birth|marriage|invitation|rsvp/, 'id-passport'],
  [/school|campus|college|university|commencement|cafeteria|classroom|principal|dorm/, 'school-hall'],
  [/syllabus|textbook|book|novel|dictionary|notebook|curriculum|prerequisite|notes|bibliography|citation|plot|essay/, 'book-stack'],
  [/backpack|schoolbag|knapsack|daypack/, 'backpack'],
  [/sunscreen|sunlight|sunny|weather|forecast|golden hour|heat|warm|breeze|season|rainbow|climate/, 'sun-clouds'],
  [/rain|umbrella|storm|monsoon|thunder|flood|puddle|drizzle/, 'rain-umbrella'],
  [/snow|winter|frost|blizzard|ice skate|skating|rink|cold|freezing/, 'snow-flake'],
  [/phone|smartphone|voicemail|caller|text message|call|mobile|power bank|charger/, 'smartphone'],
  [/calculator|number|ordinal|decimal|percentage|fraction|inventory|budget|finance|scoreboard|math/, 'calculator'],
  [/ruler|measure|inch|meter|pound|ounce|tape|radius|diameter|dimension|size|hem/, 'ruler-tape'],
  [/clock|time|hour|minute|quarter|alarm|shift|overtime|deadline|schedule|version history/, 'wall-clock'],
  [/calendar|date|month|week|year|pto|appointment|holiday|anniversary|birthday/, 'wall-calendar'],
  [/color|shade|palette|crimson|navy|emerald|pastel|paint|pattern|stripe|plaid/, 'color-palette'],
  [/compass|preposition|between|behind|above|across|north|direction|overlook|landmark/, 'compass-pin'],
  [/wallet|cash|coin|money|bill|tuition|salary|paycheck|receipt|tip|price|discount|coupon|ticket|admission|credit card/, 'wallet-cash'],
  [/shopping|bag|checkout|sale|bargain|mall|boutique|return|refund|cart/, 'shopping-bag'],
  [/family|parent|relative|cousin|sibling|reunion|child|adult|toddler|teenager|senior|supervisor|hr|human resources|alumni|cast|tradition/, 'family-group'],
  [/portrait|face|smile|freckle|beard|mustache|tall|appearance|describe|age/, 'smiling-face'],
  [/hair|curly|braid|ponytail|bangs|barber|salon|shampoo|comb/, 'hair-style'],
  [/baby|stroller|diaper|crib|daycare|nanny|childcare|pediatric/, 'baby-stroller'],
  [/feeling|emotion|happy|anxious|proud|grateful|empathy|calm|yoga|stamina|sportsmanship|kind/, 'heart-mood'],
  // Housing
  [/house|yard|porch|roof|chimney|lawn|patio|suburb|home|mailbox|fence/, 'house-yard'],
  [/key|lease|rent|landlord|tenant|deposit|mortgage|lock|doorknob/, 'house-keys'],
  [/apartment|condo|balcony|elevator|lobby|floor|hallway|high-rise/, 'apartment-tower'],
  [/dining|table|chair|buffet|feast|potluck|thanksgiving|toast/, 'dining-table'],
  [/sofa|couch|living room|armchair|coffee table|rug|curtain|cushion/, 'plush-sofa'],
  [/bath|tub|shower|towel|sink|faucet|mirror|soap|toilet|bathroom/, 'bathtub-spa'],
  [/bed|pillow|blanket|mattress|bedroom|bunk|closet|nightstand|sheet/, 'cozy-bed'],
  [/lamp|light|bulb|ceiling|switch|outlet|lantern/, 'floor-lamp'],
  [/broom|vacuum|mop|dust|sweep|chore|housework/, 'broom-vacuum'],
  [/spray|sponge|detergent|bleach|bucket|wipe|cleaner|sanitize/, 'spray-bucket'],
  [/wrench|hammer|screwdriver|drill|pliers|nail|screw|leak|pipe|repair|plumber|tool|hardware/, 'wrench-hammer'],
  // Food
  [/apple|peach|pear|cherry|plum|fruit/, 'red-apple'],
  [/banana|mango|pineapple|papaya/, 'yellow-banana'],
  [/strawberr|blueberr|raspberr|berry/, 'strawberry'],
  [/watermelon|melon|cantaloupe/, 'watermelon'],
  [/grape|orange|lemon|lime|citrus|avocado/, 'grapes-citrus'],
  [/carrot|broccoli|spinach|lettuce|celery|cabbage|vegetable|produce|salad|herb/, 'carrot-broccoli'],
  [/tomato|corn|pepper|onion|garlic|potato|mushroom|cucumber|eggplant/, 'tomato-corn'],
  [/meat|beef|steak|chicken|poultry|turkey|pork|lamb|sausage|bacon/, 'steak-poultry'],
  [/seafood|salmon|fish|shrimp|crab|lobster|tuna|deli|sushi|oyster/, 'salmon-shrimp'],
  [/grocery|aisle|market|supermarket|cart|basket|organic|farmers/, 'grocery-cart'],
  [/milk|carton|jar|bottle|can|box|package|container|bag|loaf|dozen/, 'milk-jar'],
  [/scale|weight|gram|kilogram|cup|tablespoon|teaspoon|liter|gallon|thermometer/, 'kitchen-scale'],
  [/pot|pan|skillet|oven|stove|boil|simmer|saucepan|kettle|bake/, 'cooking-pot'],
  [/knife|cutting board|utensil|spatula|whisk|peeler|colander|ladle|tongs|bowl|prep/, 'chef-knife'],
  [/burger|fries|fast food|sandwich|hot dog|combo|drive-thru|soda/, 'burger-fries'],
  [/pizza|slice|cheese|pasta|taco|noodle/, 'pizza-slice'],
  [/restaurant|menu|waiter|server|appetizer|entree|dessert|reservation|check|plate|napkin/, 'restaurant-dish'],
  // Clothing
  [/t-shirt|shirt|sweater|hoodie|jeans|pants|shorts|casual|jersey|everyday/, 'tshirt-casual'],
  [/coat|jacket|parka|scarf|gloves|beanie|raincoat|boots|seasonal|wetsuit/, 'winter-coat'],
  [/suit|blazer|tie|dress|skirt|formal|tuxedo|blouse/, 'suit-dress'],
  [/pajama|sleepwear|robe|underwear|socks|slippers/, 'pajamas-robe'],
  [/vest|uniform|apron|scrubs|coverall|workplace cloth/, 'safety-vest'],
  [/shoe|sneaker|boot|sandal|heel|cleat|hiking boot|loafer/, 'sneakers-shoes'],
  [/handbag|purse|belt|sunglass|hat|watch|jewelry|scarf|accessory|glove/, 'handbag-hat'],
  [/fabric|cotton|wool|silk|denim|stripe|plaid|floral|fit|size|zipper|button|collar/, 'fabric-swatch'],
  [/sew|needle|thread|spool|tailor|alteration|hem|pattern|stitch|scissors/, 'sewing-spool'],
  [/laundry|washer|dryer|iron|stain|bleach|detergent|fold|hanger/, 'washing-machine'],
  // Health
  [/body|arm|leg|shoulder|knee|ankle|heart|lung|stomach|brain|muscle|bone|skin|organ/, 'body-silhouette'],
  [/toothbrush|toothpaste|floss|hygiene|deodorant|soap|wash|shave|lotion/, 'toothbrush-soap'],
  [/fever|cough|sore|headache|symptom|rash|sprain|bruise|allergy|thermometer|sick leave/, 'thermometer'],
  [/stethoscope|doctor|clinic|checkup|nurse|blood pressure|exam|vet|veterinarian|medical/, 'stethoscope'],
  [/pharmacy|pill|prescription|medicine|capsule|tablet|ointment|syrup|dosage|refill|vitamin/, 'medicine-pills'],
  [/first aid|bandage|gauze|antiseptic|splint|ice pack|kit|cpr/, 'firstaid-kit'],
  [/tooth|dental|dentist|cavity|braces|crown|gum|filling/, 'dental-tooth'],
  [/ambulance|911|emergency|paramedic|siren|urgent|er/, 'ambulance'],
  [/hospital|ward|x-ray|surgery|patient|wheelchair|iv|recovery/, 'hospital-bed'],
  // City, Civic, Transit, Work
  [/downtown|skyline|plaza|headquarters|district|tower|skyscraper/, 'city-buildings'],
  [/street|sidewalk|crosswalk|curb|lane|avenue|block|intersection|pedestrian/, 'crosswalk-street'],
  [/traffic light|signal|red light|green light|crosswalk signal/, 'traffic-light'],
  [/stop sign|yield|speed limit|sign|detour|one-way|no parking/, 'stop-sign'],
  [/mall|store|shop|escalator|food court|department store|kiosk/, 'mall-storefront'],
  [/bank|atm|vault|checking|savings|loan|deposit|teller|interest/, 'bank-atm'],
  [/library|shelf|librarian|catalog|archive|scholarly database|artifact/, 'library-shelf'],
  [/post office|mail|stamp|envelope|package|parcel|zip code|postcard|card|note/, 'mailbox-letter'],
  [/court|judge|jury|law|legal|gavel|attorney|lawyer|verdict|civil rights|abolition|bias/, 'judge-gavel'],
  [/police|safety|security|shield|guard|lifeguard|helmet|goggles|life jacket|crime|neighborhood watch/, 'shield-badge'],
  [/disaster|earthquake|hurricane|wildfire|alert|evacuate|shelter|misinformation|plagiarism|defect/, 'warning-alert'],
  [/bus|shuttle|fare|bus stop|route|commute/, 'city-bus'],
  [/subway|train|metro|rail|station|platform|ticket machine|ferry/, 'subway-train'],
  [/car|sedan|suv|taxi|rideshare|ev|electric vehicle|dashboard|trunk|hood/, 'sedan-car'],
  [/truck|van|pickup|freight|shipment|forklift|pallet|cargo/, 'delivery-truck'],
  [/tire|wheel|engine|battery|brake|oil|windshield|headlight|mirror|mechanic|wiper/, 'car-tire-engine'],
  [/gas|fuel|pump|station|mileage|charging|fossil/, 'gas-pump'],
  [/map|gps|route|highway|exit|bridge|tunnel|trailhead|trade route/, 'road-map'],
  [/airplane|airport|flight|boarding|runway|jet|airline|luggage/, 'airplane-jet'],
  [/briefcase|resume|cv|interview|career|job|occupation|application|offer|conference room|org chart|networking/, 'briefcase-resume'],
  [/laptop|computer|keyboard|shortcut|spreadsheet|email|printer|desk|file format|folder|software/, 'office-laptop'],
  [/headset|customer support|call center|microphone|receptionist/, 'office-headset'],
  [/factory|assembly|warehouse|machinery|manufacturing|gear|raw material|operations|quality/, 'factory-robot'],
  [/farm|tractor|barn|crop|harvest|livestock|ranch|landscap|lawnmower|soil|seed|compost/, 'farm-tractor'],
  [/hotel|bell|concierge|front desk|room key|check-in|suite|housekeeping/, 'hotel-bell'],
  [/chef|waitstaff|tray|kitchen staff|barista|food service|catering|bussing/, 'chef-tray'],
  [/crane|construction|scaffold|blueprint|concrete|lumber|beam|site/, 'crane-beam'],
  [/hard hat|helmet|ppe|earplug|protective|job safety/, 'hard-hat'],
  [/fire extinguisher|smoke|alarm|exit sign|hazard|spill/, 'fire-extinguisher'],
  [/trophy|promotion|bonus|goal|award|milestone|honors/, 'trophy-chart'],
  // Science, Nature, Animals, Sports, Culture
  [/graduation|cap and gown|tassel|major|academic|college/, 'graduation-cap'],
  [/equation|variable|algebra|geometry|formula|math|calculus/, 'math-board'],
  [/graph|chart|bar graph|line chart|probability|data|analytics|statistics/, 'bar-line-chart'],
  [/microscope|cell|biology|specimen|lens/, 'microscope'],
  [/flask|beaker|test tube|experiment|hypothesis|molecule|atom|chemistry|science|r&d|photosynthesis/, 'science-flask'],
  [/globe|world|continent|equator|civilization|dynasty|empire|renaissance|history|immigration|colony|cultural heritage|humanities|carbon footprint/, 'world-globe'],
  [/vase|artifact|pottery|archaeologist|museum|gallery|primary source/, 'museum-vase'],
  [/cloud|browser|bookmark|website|domain|search query|internet|digital|streaming|podcast|wifi/, 'cloud-browser'],
  [/saturn|planet|solar system|galaxy|orbit|gravity|universe|comet|asteroid/, 'ringed-saturn'],
  [/rocket|astronaut|spacecraft|launch|mission/, 'space-rocket'],
  [/telescope|observatory|star|constellation/, 'telescope'],
  [/eclipse|moon|twilight|shadow/, 'solar-eclipse'],
  [/glacier|mountain|canyon|valley|peak|cliff|waterfall|volcano/, 'glacier-peak'],
  [/cactus|desert|oasis|succulent|sand/, 'desert-cactus'],
  [/tree|oak|pine|evergreen|trunk|bark|branch|root|rainforest|forest|canopy|woods|wildlife sanctuary/, 'oak-tree'],
  [/leaf|leaves|autumn|maple|seed|acorn|sprout/, 'autumn-leaf'],
  [/rose|bouquet|petal|stem|thorn|bud|blossom/, 'red-rose'],
  [/sunflower|daisy|marigold|pollen|nectar/, 'sunflower'],
  [/tulip|lavender|lily|orchid|flower/, 'tulip-lavender'],
  [/whale|dolphin|shark|stingray|coral|marine|aquarium/, 'blue-whale'],
  [/octopus|jellyfish|squid|crab|reef/, 'orange-octopus'],
  [/turtle|lizard|chameleon|crocodile|snake|reptile/, 'sea-turtle'],
  [/frog|tadpole|amphibian|pond/, 'green-frog'],
  [/eagle|hawk|bird|beak|wing|feather|nest|rooster|hen|duck/, 'golden-eagle'],
  [/owl|hummingbird|robin|nocturnal/, 'wide-owl'],
  [/butterfly|caterpillar|honeybee|bee|hive|ant|dragonfly|insect/, 'butterfly-bee'],
  [/spider|web|arachnid/, 'spider-web'],
  [/puppy|dog|kitten|cat|leash|collar|hamster|guinea pig|squirrel|chipmunk|pet/, 'cute-puppy'],
  [/sheep|cow|goat|horse|stable|flock|herd|pasture/, 'farm-sheep'],
  [/elephant|kangaroo|koala|gorilla|chimpanzee|mammal/, 'gray-elephant'],
  [/lion|tiger|cheetah|bear|cub|wolf|fox|deer|moose|wildlife|habitat/, 'lion-bear'],
  [/solar panel|solar|photovoltaic|renewable|conservation|energy/, 'solar-panel'],
  [/wind turbine|turbine|wind|windmill|recycling/, 'wind-turbine'],
  [/park|bench|swing|slide|seesaw|jungle gym|playground|picnic|fountain|amusement/, 'park-swing'],
  [/beach|shoreline|tide|wave|rip current|seashell|sandcastle|boardwalk|wetland|peninsula|island/, 'beach-umbrella'],
  [/tent|campsite|sleeping bag|camping|trail|hiking|headlamp|bug spray/, 'camping-tent'],
  [/campfire|s'mores|s’mores|bonfire|firewood/, 'campfire'],
  [/kayak|paddle|surfboard|surfing|snorkeling|scuba|swimming|sailing|sailboat|pool|goggles/, 'kayak-surf'],
  [/ski|snowboard|ice hockey|hockey|sled|slope/, 'skis-board'],
  [/soccer|football|kick|cleat|goal|pitch|dribble/, 'soccer-ball'],
  [/basketball|volleyball|baseball|softball|hoop|rebound|bounce|referee|coach|bat|ball pump/, 'basketball-hoop'],
  [/tennis|badminton|racket|shuttlecock|serve|golf|archery|ping-pong/, 'tennis-racket'],
  [/bicycle|cycling|bike|track|marathon|sprint|hurdle|jogging/, 'road-bicycle'],
  [/dumbbell|kettlebell|yoga mat|jump rope|gym|martial arts|boxing|gymnastics|climbing|dive|block/, 'dumbbells-mat'],
  [/camera|lens|tripod|shutter|aperture|sd card|memory card|photo/, 'mirrorless-camera'],
  [/headphone|speaker|bluetooth|audio guide|playlist|earbuds/, 'headphones-speaker'],
  [/cinema|movie|film|theater|stage|musical|trailer|genre|applause|entertainment/, 'cinema-theater'],
  [/piano|keyboard|orchestra|choir|melody|lyrics|concert/, 'grand-piano'],
  [/guitar|acoustic|electric guitar|ukulele/, 'acoustic-guitar'],
  [/violin|cello|drum|rhythm|percussion|trumpet|flute/, 'violin-drums'],
  [/fireworks|lantern|parade|lunar new year|new year|festival|sparkler/, 'fireworks-lantern'],
  [/birthday cake|cake|candle|cupcake|frosting/, 'birthday-cake'],
  [/balloon|streamer|gift|wrapping|surprise party|party game|ribbon/, 'balloons-gift'],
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
  [/greet|shake hands|wave|introduce|welcome|hug/, 'act-greet'],
  [/call|phone|dial|leave a message|hang up|text/, 'act-phone'],
  [/ask|talk|say|chat|discuss|apolog|thank|compliment|negotiate|advocate|recommend|interview|congratulate|cheer/, 'act-talk'],
  [/write|fill out|sign|draft|cite|paraphrase|chronicle|plot|formulate|record|resume|apply|submit|take notes|edit/, 'act-write'],
  [/read|study|research|verify|cross-check|analyze|audit|enroll|review|search|filter|browse/, 'act-read'],
  [/buy|shop|pay|budget|save|deposit|withdraw|bargain|order|tip|book|reserve|rent|exchange/, 'act-shop'],
  [/cook|boil|bake|chop|stir|fry|grill|slice|roast|simmer|preheat|measure|prepare/, 'act-cook'],
  [/eat|dine|taste|sip|drink|serve|host|feast/, 'act-eat'],
  [/clean|sweep|mop|vacuum|wipe|rinse|dust|tidy|sort|pack out|declutter/, 'act-clean'],
  [/fix|repair|tighten|hammer|install|replace|assemble|operate|build|inspect|inflate|tune/, 'act-repair'],
  [/wear|put on|try on|zip|button|lace up|strap on|dress|hem|sew|alter/, 'act-dress'],
  [/wash|laundry|fold|iron|dry|brush|floss|shower/, 'act-wash'],
  [/treat|checkup|prescribe|bandage|vaccinate|adopt|groom|feed|rest|recover|hydrate|sunscreen/, 'act-care'],
  [/drive|park|brake|merge|yield|pull over|refuel|load/, 'act-drive'],
  [/board|transfer|catch the bus|commute|ride/, 'act-transit'],
  [/navigate|turn|cross|follow|wander|hike|hit the trail|pitch a tent|put out|explore/, 'act-navigate'],
  [/work|clock in|delegate|escalate|report|back up|export|share|compress|unzip|pair|solve|multiply|round/, 'act-work'],
  [/collaborate|team|cover a shift|take turns|rehearse|mentor|network|volunteer|vote/, 'act-team'],
  [/plant|water|prune|mow|harvest|sprout|shed|pollinate|trim|arrange|wilt|bloom|restore/, 'act-plant'],
  [/experiment|observe|microscope|conclusion|excavate|erode|preserve/, 'act-lab'],
  [/launch|orbit|telescope|space/, 'act-space'],
  [/camouflage|hatch|glide|bask|soar|hover|spin|chirp|sting|graze|hibernate|forage|poach|migrate|adapt/, 'act-wildlife'],
  [/conserve|cut emissions|switch to renewables|recycle|compost/, 'act-eco'],
  [/run|jog|sprint|dribble|serve|score|pass|tie|dive|warm up|stretch|work out|pace|beat|rerack|push on the swing/, 'act-run-sport'],
  [/swim|snorkel|surf|catch a wave|wade|carve|ski|glide on ice|kayak|sail/, 'act-water-snow'],
  [/frame|zoom|exposure|photo|play an instrument|sing|hum|binge|spoil|ovation/, 'act-photo-music'],
  [/celebrate|decorate|make a wish|blow out|unwrap|raise a toast|throw a party|toss graduation|walk across the stage|turn the tassel/, 'act-celebrate'],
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
  const used = new Set<ConcreteObjectKey>();
  return objects.slice(0, 8).map((item) => {
    const haystack = `${item.word} ${item.collocation}`.toLowerCase();

    // 1. Try exact keyword rules first
    for (const [pattern, candidate] of OBJECT_KEYWORD_RULES) {
      if (pattern.test(haystack) && !used.has(candidate)) {
        used.add(candidate);
        return candidate;
      }
    }

    // 2. Fall back to motif-family distinct concrete subjects
    const family = MOTIF_TO_CANDIDATES[item.motif] ?? ALL_OBJECT_POOL;
    for (const candidate of family) {
      if (!used.has(candidate)) {
        used.add(candidate);
        return candidate;
      }
    }

    // 3. Final unique guarantee across global pool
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
  const used = new Set<ConcreteActionKey>();
  return actions.slice(0, 4).map((item) => {
    const haystack = `${item.word} ${item.collocation}`.toLowerCase();

    for (const [pattern, candidate] of ACTION_KEYWORD_RULES) {
      if (pattern.test(haystack) && !used.has(candidate)) {
        used.add(candidate);
        return candidate;
      }
    }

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
