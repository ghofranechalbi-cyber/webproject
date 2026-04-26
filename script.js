

'use strict';

/* 
   1. MASTERWORK DATABASE  (50+ artworks)
 */
const ARTWORKS = [
  {
    id:1, title:'La Joconde', artist:'Leonardo da Vinci', year:'c.1503–1519',
    era:'Renaissance', filter:'renaissance',
    img:'LaJoconde.jpg',
    palette:['#8b7355','#c4a882','#3d3020','#6b5a3e','#d4c4a0'],
    accentColor:'#c4a882',
    desc:'The Mona Lisa, also known as La Joconde in French, is one of the most famous paintings in the world, created by Leonardo da Vinci between 1503 and 1506. It portrays a woman with an enigmatic smile, often interpreted as both mysterious and inviting, which has fascinated viewers for centuries. The painting is celebrated for Leonardo’s use of the sfumato technique, blending colors and tones seamlessly to create lifelike softness and depth. Today, the Mona Lisa is housed in the Louvre Museum in Paris, where millions of visitors come each year to admire its artistry and aura. Beyond its technical brilliance, the Mona Lisa has become a cultural icon, symbolizing the enduring power of art to intrigue, inspire, and connect humanity across time.',
  },
  {
    id:2, title:'La Création d\'Adam', artist:'Michelangelo Buonarroti', year:'c.1512',
    era:'Renaissance', filter:'renaissance',
    img:'creationadam.jpg',
    palette:['#c8a96e','#8b6f47','#d4c4a8','#4a3b2a','#e8dcc0'],
    accentColor:'#c8a96e',
    desc:'A fingertip\'s gap between mortal flesh and divine will. Michelangelo collapsed the infinite distance between God and Man into a single suspended moment — painting not the moment of touch, but the electric tension before it.The Creation of Adam is one of the nine frescoes inspired by the Book of Genesis, painted by Michelangelo on the central part of the vault of the Sistine Chapel ceiling, in the Vatican Museums in Rome, commissioned by Pope Julius II. It constitutes the fourth story in this series of nine, preceded by The Separation of the Land from the Waters, and followed by The Creation of Eve. Although evoked relatively early in Genesis, therefore in the sequence of frescoes adorning the vault, The Creation of Adam was only completed by Michelangelo late, around 1511, while the execution of the central vault lasted from 1508 to 1512.',
  },
  {
    id:3, title:'La Jeune Fille à la Perle', artist:'Johannes Vermeer', year:'c.1665',
    era:'Baroque', filter:'baroque',
    img:'laperla.jpg',
    palette:['#2c3d52','#c8b560','#8fa8c0','#3d2e1e','#e8d8b0'],
    accentColor:'#c8b560',
    desc:'She turns. That is all. Yet in that half-glance over the shoulder, Vermeer captures an entire interior life — desire, surprise, complicity. The pearl earring catches light but her eyes hold everything worth knowing.Girl with a Pearl Earring (Dutch: Meisje met de parel) is an oil painting by Dutch Golden Age painter Johannes Vermeer, dated c. 1665. Going by various names over the centuries, it acquired its present title towards the end of the 20th century.[3] The work has been in the collection of the Mauritshuis in The Hague since 1902 and has been the subject of various literary and cinematic treatments.The painting is a tronie, the Dutch 17th-century description of a head that was not meant to be a portrait. It depicts a European girl wearing exotic dress, an oriental turban, and what appears to be a very large pearl as an earring.The identity of the subject is unknown. She may have been real or imagined, or she might represent a Sibyl or a biblical figure. She has also been said to be the artist s eldest daughter, Maria, though some art historians dismiss this speculation as an anachronism. The work is oil on canvas and is 44.5 cm (17.5 in) tall by 39 cm (15 in) wide. It is signed "IVMeer" but not dated. It is estimated to have been painted around 1665.',
  },
  {
    id:4, title:'La Nuit Étoilée', artist:'Vincent van Gogh', year:'1889',
    era:'Modern', filter:'modern',
    img:'starynight.jpg',
    palette:['#1a2744','#2e4a8c','#c8a832','#3d6060','#e8c840'],
    accentColor:'#c8a832',
    desc:'The Starry Night, a moderately abstract landscape painting (1889) of an expressive night sky over a small hillside village, one of Dutch artist Vincent van Gogh’s most celebrated works.The oil-on-canvas painting is dominated by a night sky roiling with chromatic blue swirls, a glowing yellow crescent moon, and stars rendered as radiating orbs. One or two cypress trees, often described as flame-like, tower over the foreground to the left, their dark branches curling and swaying to the movement of the sky that they partly obscure. Amid all this animation, a structured village sits in the distance on the lower right of the canvas. Straight controlled lines make up the small cottages and the slender steeple of a church, which rises as a beacon against rolling blue hills. The glowing yellow squares of the houses suggest the welcoming lights of peaceful homes, creating a calm corner amid the painting’s turbulence.Van Gogh painted The Starry Night during his 12-month stay at the Saint-Paul-de-Mausole asylum near Saint-Rémy-de-Provence, France, several months after suffering a breakdown in which he severed a part of his own ear with a razor. While at the asylum, he painted during bursts of productivity that alternated with moods of despair. As an artist who preferred working from observation, van Gogh was limited to the subjects that surrounded him—his own likeness, views outside his studio window, and the surrounding countryside that he could visit with a chaperone.'
  },
  {
    id:5, title:'Guernica', artist:'Pablo Picasso', year:'1937',
    era:'Modern', filter:'modern',
    img:'guernica.jpg',
    palette:['#2a2a2a','#8c8c8c','#d4d0c8','#1a1a1a','#c0b8a8'],
    accentColor:'#c0b8a8',
    desc:'There is no color in horror. Picasso\'s response to the Nazi bombing of a Basque village became the century\'s most devastating anti-war statement — a fractured scream of bodies, animals, and electric light, all of them asking why.',
  },
  {
    id:6, title:'Le Baiser', artist:'Gustav Klimt', year:'1907–1908',
    era:'Modern', filter:'modern',
    img:'thekiss.jpg',
    palette:['#c8a832','#8b6914','#3d2e14','#d4b840','#e8d090'],
    accentColor:'#c8a832',
    desc:'Two figures dissolve into gold — indistinguishable from each other, indistinguishable from the divine. Klimt encrusted love itself in Byzantine luxury, asking whether tenderness is sacred or whether the sacred is simply tender.',
  },
  {
    id:7, title:'Le Jardin des Délices', artist:'Hieronymus Bosch', year:'c.1490–1510',
    era:'Renaissance', filter:'renaissance',
    img:'jardin.jpg',
    palette:['#4a7c3f','#8b4a2e','#2e5a8c','#6b8c3f','#c4a064'],
    accentColor:'#6b8c3f',
    desc:'Paradise, debauchery, and damnation unfold across three panels like a fever dream that refuses daylight. Bosch\'s imagination has never been fully decoded — a medieval riddle in tempera, still unsolved after five centuries.',
  },
  {
    id:8, title:'Infinity Mirror Room', artist:'Yayoi Kusama', year:'1965–present',
    era:'Contemporary', filter:'contemporary',
    img:'Yayoi Kusama _ Infinity Mirrored Room.jpg',
    palette:['#1a0a2a','#8b2a8c','#d460d4','#2a1440','#f040f0'],
    accentColor:'#d460d4',
    desc:'Step inside and you become infinite. Kusama\'s obsessive dots multiply into galaxies of self-reflection, transforming anxiety into wonder. The mirrors dissolve the boundaries of self — an act of obliteration that feels like liberation.',
  },
  {
    id:9, title:'Le Cri', artist:'Edvard Munch', year:'1893',
    era:'Modern', filter:'modern',
    img:'lecri.jpg',
    palette:['#c83c14','#e87840','#2a3a6b','#8b5030','#e8b060'],
    accentColor:'#e87840',
    desc:'The blood-red sky is not sunset — it is the externalization of a psyche at the edge of collapse. Munch painted existential dread before the word existed, and every human alive has felt this figure\'s voiceless dissolution.',
  },
  {
    id:10, title:'Les Nymphéas', artist:'Claude Monet', year:'1896–1926',
    era:'Impressionism', filter:'impressionism',
    img:'lesnympheas.jpg',
    palette:['#2a4a3a','#4a7c6a','#8cb4a0','#3a6054','#b8d8c8'],
    accentColor:'#8cb4a0',
    desc:'Painted half-blind, Monet\'s water garden became the meditation of a lifetime. The surface and reflection merge until neither is more real — a painting about the impossibility of separating seeing from feeling, world from mind.',
  },
  {
    id:11, title:'La Persistance de la Mémoire', artist:'Salvador Dalí', year:'1931',
    era:'Modern', filter:'modern',
    img:'lapersistance.jpg',
    palette:['#8c7a3a','#c4b060','#4a6080','#2a3a50','#d4c878'],
    accentColor:'#c4b060',
    desc:'Time melts. Clocks drape over furniture like exhausted flesh. Dalí collapsed linear time into dream-logic — a painting that insists the unconscious is more real than any clock face, and that decay is simply memory in slow motion.',
  },
  {
    id:12, title:'La Grande Jatte', artist:'Georges Seurat', year:'1884–1886',
    era:'Impressionism', filter:'impressionism',
    img:'grandejatte.jpg',
    palette:['#5a8c4a','#8cbf60','#d4c878','#3a6030','#e8d890'],
    accentColor:'#8cbf60',
    desc:'Three million dots of pure color coalesce into bourgeois leisure. Seurat invented pointillism to prove that light itself was built from particles — yet his figures stand so rigidly that the Sunday feels more like waiting than rest.',
  },
  {
    id:13, title:'La Liberté Guidant le Peuple', artist:'Eugène Delacroix', year:'1830',
    era:'Baroque', filter:'baroque',
    img:'La liberté guidant le peuple (1830).jpg',
    palette:['#c83c14','#2a3a70','#d4a84c','#1a2a50','#e8c060'],
    accentColor:'#c83c14',
    desc:'A bare-breasted woman holds the tricolor above the dead and the desperate — Liberty is not a symbol here, she is a body, living and advancing. Delacroix painted revolution as a woman who does not stop for mourning.',
  },
  {
    id:14, title:'La Naissance de Vénus', artist:'Sandro Botticelli', year:'c.1484–1486',
    era:'Renaissance', filter:'renaissance',
    img:'venus.jpg',
    palette:['#c4b4a0','#8cc4d4','#4a90a8','#e8d4b8','#6aacbf'],
    accentColor:'#8cc4d4',
    desc:'Beauty arrives on a shell, carried by wind-gods, received by spring. Botticelli made pagan mythology feel like theology — Venus is not nude but transcendent, not exposed but eternal, born not from water but from the desire to worship.',
  },
  {
    id:15, title:'Les Demoiselles d\'Avignon', artist:'Pablo Picasso', year:'1907',
    era:'Modern', filter:'modern',
    img:'avigon.jpg',
    palette:['#8c7060','#c4a080','#4a3830','#d4b898','#3c3428'],
    accentColor:'#c4a080',
    desc:'The faces are African masks and Iberian fragments stitched into confrontation. Picasso broke the Western picture plane here — not as vandalism but as excavation, revealing that representation had always been a kind of violence dressed as beauty.',
  },
  {
    id:16, title:'Les Tournesols', artist:'Vincent van Gogh', year:'1888',
    era:'Modern', filter:'modern',
    img:'Sunflowers by Vincent Van Gogh, 1887.jpg',
    palette:['#d4a832','#e8c840','#8b6014','#c89020','#f0d860'],
    accentColor:'#e8c840',
    desc:'Fourteen suns in a vase. Van Gogh painted sunflowers as portraits — each face tilted with its own personality, yellows ranging from lemon to ochre to rust. They were meant to welcome Gauguin; they outlasted the friendship by centuries.',
  },
  {
    id:17, title:'La Ronde de Nuit', artist:'Rembrandt van Rijn', year:'1642',
    era:'Baroque', filter:'baroque',
    img:'ronde.jpg',
    palette:['#3a2a14','#8b6a30','#c4a050','#1a1408','#d4b868'],
    accentColor:'#c4a050',
    desc:'Darkness and a single shaft of light — Rembrandt invented cinematic drama before cinema. The militia company erupts from shadow in mid-movement, and the mysterious girl in yellow glows like a memory that doesn\'t belong to the scene.',
  },
  {
    id:18, title:'Unequal Marriage' , artist:'Vasily Vladimirovich Pukirev', year:'1862',
    era:'Baroque', filter:'baroque',
    img:'Unequal Marriage.jpg',
    palette:[' #4B3A2A ','#F5F5F0','#D4AF37',' #2C2C2C','#F2C1C'],
    accentColor:'#c4907a',
    desc:'The Unequal Marriage" by Vasily Pukirev is according to the most popular theory, a scene deeply personal for the painter due to the fact that the painting represent the woman he love, marrying another man.The painting caused a huge societal reaction in 1862. Indeed, the painting is aa critic a the social inequalities that existed in Russia in the 19th century, especially in the institution of marriage.The man at the right of the bride is aa self-insertion of Vasily Pukirev, who was in love with the bride.There s two ghosts of the groom s ex-wives, disapproving the union.The crown flower of the bride isn t blooming. She look like a bright angel, innocent and young.The groom is looking down at the bride, he has an Order of Saint Vladimir on his suit, that represent weaalth and respect.',
  },
  {
    id:19, title:'American Gothic', artist:'Grant Wood', year:'1930',
    era:'Modern', filter:'modern',
    img:'American Gothic.jpg',
    palette:['#6a7840','#8c9454','#c4bc80','#4a5030','#d8d0a0'],
    accentColor:'#8c9454',
    desc:'A pitchfork, a window, two faces that have weathered everything. Wood\'s painting became a mirror America could not stop making faces at — satire or celebration, no one has decided, and perhaps that is precisely the point.',
  },
  {
    id:20, title:'Las Meninas', artist:'Diego Velázquez', year:'1656',
    era:'Baroque', filter:'baroque',
    img:'Las meninas- Diego Velázquez.jpg',
    palette:['#3a3028','#8b7058','#c4b090','#2a2018','#d4c0a8'],
    accentColor:'#c4b090',
    desc:'Who is looking at whom? Velázquez painted the act of painting, the royal court watching themselves being watched, and the viewer caught in the mirror\'s ambush. It is the most philosophically complex room in art history.',
  },
  {
    id:21, title:'La Femme au Chapeau', artist:'Henri Matisse', year:'1905',
    era:'Modern', filter:'modern',
    img:'La femme au chapeau _ Henri Matisse 1905.jpg',
    palette:['#c83c50','#d46a30','#8c3c4a','#2a2040','#e87860'],
    accentColor:'#c83c50',
    desc:'The critics called it a "pot of paint flung in the public\'s face." The colors are wrong on purpose — green flesh, vermillion shadows, orange highlights on a nose. Matisse painted feeling over fact, and feeling won.',
  },
  {
    id:22, title:'Ivan the Terrible and His Son Ivan on November 16, 1581', artist:' Ilya Repin', year:'1885',
    era:'Modern', filter:'modern',
    img:'Ivan the Terrible and His Son Ivan on November 16, 1581.jpg',
    palette:['#2B1B12','#F2E6D8','#A41C1C','#D9CBA7','#3C2F23'],
    accentColor:'#c83c30',
    desc:'This painting by Ilya Repin depicts the tragic moment when Tsar Ivan the Terrible, in a fit of rage, fatally wounded his own son. The scene shows the Tsar cradling his dying son, overwhelmed by grief and horror at his own act. The composition emphasizes despair and violence, with blood visible on the son’s head and the father’s anguished expression. The richly decorated interior, patterned walls, and scattered sword highlight the dramatic intensity of the event. The work is both a historical representation and a psychological study of guilt, rage, and sorrow..',
  },
  {
    id:23, title:'Saturn Devorant son Fils', artist:'Francisco Goya', year:'1819–1823',
    era:'Baroque', filter:'baroque',
    img:'Saturn Devorant son Fils.jpg',
    palette:['#1a1210','#4a3020','#8b5030','#c4704a','#2a1a14'],
    accentColor:'#8b5030',
    desc:'Painted on the walls of Goya\'s own home, Saturn\'s white eyes bulge with terrified compulsion. This is power that fears its children — a mythological frame for political horror, for every despot who consumes what he created.',
  },
  {
    id:24, title:'The Hay Wain', artist:'John Constable', year:'1821',
    era:'Baroque', filter:'baroque',
    img:'The Hay Wain.jpg',
    palette:['#4a7830','#7cac58','#c4b460','#3a6028','#d4cc88'],
    accentColor:'#7cac58',
    desc:'A cart fords a stream beneath gathering clouds in Suffolk. Constable looked at English countryside and saw dynamism — clouds that move, grasses that bend, reflections that shimmer. He invented the kind of looking we now call photography.',
  },
  {
    id:25, title:'L\'Angélus', artist:'Jean-François Millet', year:'1857–1859',
    era:'Impressionism', filter:'impressionism',
    img:'LAngélus.jpg',
    palette:['#8c7050','#c4a870','#4a5838','#d4bc88','#3a4828'],
    accentColor:'#c4a870',
    desc:'Two peasants pause their work at the sound of the distant church bell. The flat earth and vast sky hold them in profound stillness — Millet elevated manual labor to devotion, the field itself becoming a cathedral of ordinary life.',
  },
  {
    id:26, title:'Bal du Moulin de la Galette', artist:'Pierre-Auguste Renoir', year:'1876',
    era:'Impressionism', filter:'impressionism',
    img:'Bal du Moulin de la Galette.jpg',
    palette:['#4a6880','#8cb4d0','#c4a870','#3a5068','#d4c090'],
    accentColor:'#8cb4d0',
    desc:'Sunlight fractures through the leaves onto dancing Parisians, dissolving into dappled patches of bliss. Renoir painted the sensation of joy — not happiness as a state but as a physical condition of the body in light, in motion, in company.',
  },
  {
    id:27, title:'La Montagne Sainte-Victoire', artist:'Paul Cézanne', year:'c.1904–1906',
    era:'Impressionism', filter:'impressionism',
    img:'La Montagne Sainte-Victoire.jpg',
    palette:['#7090c0','#8c9888','#c4b898','#5070a8','#d4c8b0'],
    accentColor:'#7090c0',
    desc:'The same mountain, sixty times. Cézanne was not painting a place but the structure of seeing itself — every brushstroke a decision about how solid matter meets light. He broke open the door that Cubism walked through.',
  },
  {
    id:28, title:'L\'Étoile', artist:'Edgar Degas', year:'1878',
    era:'Impressionism', filter:'impressionism',
    img:'Degas The Star LEtoile.jpg',
    palette:['#1a1830','#4a4068','#8c78a8','#c4b0d0','#d4c8e0'],
    accentColor:'#8c78a8',
    desc:'The dancer holds her pose in an explosion of pastel tulle while a dark-suited man lurks in the wings. Degas gave ballet its shadow — the beauty of movement coexisting with the grim economics of its making.',
  },
  {
    id:29, title:'Impression, Soleil Levant', artist:'Claude Monet', year:'1872',
    era:'Impressionism', filter:'impressionism',
    img:'Impression, Soleil Levant.jpg',
    palette:['#2a3850','#c84020','#4a6880','#e05030','#6090a8'],
    accentColor:'#c84020',
    desc:'A critic used the word "impression" as an insult and gave a movement its name. The small orange disk on gray water holds the scene together with impossible authority — a moment of light so fleeting it became permanent.',
  },
  {
    id:30, title:'Olympia', artist:'Édouard Manet', year:'1863',
    era:'Baroque', filter:'baroque',
    img:'Olympia.jpg',
    palette:['#3a3028','#c4b090','#8b7060','#2a2018','#d4c0a0'],
    accentColor:'#c4b090',
    desc:'She looks back without shame or apology. Manet\'s Olympia caused riots because she broke the contract — nude women were allowed in painting only if they looked away. Her direct gaze accused every viewer of exactly what they were doing.',
  },
  {
    id:31, title:'The King s Jester (often interpreted as a fantastical allegory)', artist:'Mikhail Vrubel', year:'1906',
    era:'Impressionism', filter:'impressionism',
    img:'theking.jpg',
    palette:['#1E2A4A','#C41E3A','- #F5E6C8','#- 7A5C3E ','#D9D9D9'],
    accentColor:'#7a1212',
    desc:'This painting by Mikhail Vrubel combines tragedy and fantasy in a theatrical composition. At the center, a crowned woman in a richly decorated robe cradles a pale child, symbolizing grief and loss. Beside her sits a jester in red costume, his downcast expression and discarded mask reflecting despair and disillusionment. Surreal elements such as a dog with a human-like face, scattered toys and playing cards, and an owl perched nearby add layers of symbolism. The work explores themes of sorrow, wisdom, and the fragility of innocence, blending realism with fantastical imagery to create a deeply emotional scene.',
  },
  {
    id:32, title:'Café Terrace at Night', artist:'vincent van gogh', year:'1888',
    era:'Baroque', filter:'baroque',
    img:'Café Terrace at Night.jpg',
    palette:['#FFD700','#1A2A6C','#FFFFFF','#8B4513','#87CEEB'],
    accentColor:'#1f0761',
    desc:'his painting by Vincent van Gogh depicts a lively café scene in Arles at night. The composition is remarkable for its use of bold colors and dynamic brushstrokes. Van Gogh represents the night sky filled with stars without using black, instead relying on deep blues and vibrant yellows. The café terrace glows warmly under a bright awning, contrasting with the darker street beyond. Figures seated at tables and a waiter serving guests add life to the scene, while the empty chairs in the foreground invite the viewer into the composition. The work reflects Van Gogh’s fascination with light, atmosphere, and emotional depth.',
  },
  {
    id:33, title:'Judith Slaying Holofernes', artist:'Artemisia Gentileschi', year:'1614–1620',
    era:'Baroque', filter:'baroque',
    img:'Judith Slaying Holofernes.jpg',
    palette:['#1a1208','#8b3020','#c45040','#2a1a10','#d48060'],
    accentColor:'#c45040',
    desc:'She is not averting her eyes. Gentileschi painted a Judith with locked jaw and steeled muscles — a survivor\'s revenge rendered in Caravaggio\'s dramatic light. The painting is both an act of justice and an act of art.',
  },
  {
    id:34, title:'The School of Athens', artist:'Raphael', year:'1509–1511',
    era:'Renaissance', filter:'renaissance',
    img:'The School of Athens.jpg',
    palette:['#7090b8','#4a70a0','#c4b898','#2a4878','#d4c8b0'],
    accentColor:'#7090b8',
    desc:'All of philosophy gathered beneath one arch — Plato pointing up, Aristotle gesturing outward. Raphael made the history of ideas spatial, and placed himself in the crowd. The greatest gathering of minds ever painted in a room that never existed.',
  },
  {
    id:35, title:'Self-Portrait with Thorn Necklace', artist:'Frida Kahlo', year:'1940',
    era:'Modern', filter:'modern',
    img:'Self-Portrait with Thorn Necklace.jpg',
    palette:['#2a4030','#4a6848','#8cb080','#1a3020','#c0d8b0'],
    accentColor:'#4a6848',
    desc:'Thorns pierce her neck; a hummingbird hangs from the necklace like a charm. Kahlo painted physical pain as psychological symbol, turning her body into a landscape of meaning. She is both subject and object, seer and seen, wound and witness.',
  },
  {
    id:36, title:'The Birth of the World', artist:'Joan Miró', year:'1925',
    era:'Modern', filter:'modern',
    img:'The Birth of the World.jpg',
    palette:['#c8c0a8','#3a3828','#8c8470','#2a2820','#d4ccb8'],
    accentColor:'#8c8470',
    desc:'Against a stained field of ochre and gray, black shapes drift like proto-organisms at the moment of creation. Miró invented a private mythology of signs — a language before language, painting the world before anyone had decided what things were.',
  },
  {
    id:37, title:'The Treachery of Images', artist:'René Magritte', year:'1929',
    era:'Modern', filter:'modern',
    img:'The Treachery of Images.jpg',
    palette:['#8c7a58','#c4b080','#3a3020','#d4c090','#6a5840'],
    accentColor:'#c4b080',
    desc:'"This is not a pipe." Magritte painted the gap between image and reality into a philosophical trap. It looks exactly like a pipe. It is a painting of a pipe. You cannot smoke it. And that impossible distinction is everything.',
  },
  {
    id:38, title:'Campbell\'s Soup Cans', artist:'Andy Warhol', year:'1962',
    era:'Contemporary', filter:'contemporary',
    img:'Cans.jpg',
    palette:['#c83020','#e84030','#d4c8b8','#f0f0f0','#8c2018'],
    accentColor:'#c83020',
    desc:'Thirty-two identical cans, one for each variety. Warhol asked why soup was not as worthy of reverence as a Madonna. He answered his own question by giving it the same treatment — repetition as both worship and erasure of meaning.',
  },
  {
    id:39, title:'Nighthawks', artist:'Edward Hopper', year:'1942',
    era:'Modern', filter:'modern',
    img:'Nighthawks.jpg',
    palette:['#1a3020','#4a7840','#c4a840','#0a1a10','#d4b848'],
    accentColor:'#c4a840',
    desc:'Four people under fluorescent light in an all-night diner — no one looks at anyone. Hopper painted the loneliness of modern urban life as a physical condition: abundance of light, scarcity of warmth. Every city is full of this diner.',
  },
  {
    id:40, title:'Water Lilies — Clouds', artist:'Claude Monet', year:'1914–1926',
    era:'Impressionism', filter:'impressionism',
    img:'Water Lilies — Clouds.jpg',
    palette:['#304858','#6090b0','#8cb8d0','#203848','#b0d0e0'],
    accentColor:'#6090b0',
    desc:'In his final decade, near blind, Monet scaled up until a painting could surround you like sky. The cloud reflections and lily pads lost their edges — he was painting the space between perception and dissolution, the last thing a great eye sees.',
  },
  {
    id:41, title:'Untitled (Basquiat Crown)', artist:'Jean-Michel Basquiat', year:'1982',
    era:'Contemporary', filter:'contemporary',
    img:'Untitled (Basquiat Crown).jpg',
    palette:['#c83820','#d46020','#2a2020','#e08040','#8c3018'],
    accentColor:'#d46020',
    desc:'The three-pointed crown marks territory — identity, survival, royalty reclaimed. Basquiat wrote his way across canvases like a man who knew the city would try to erase him. The words are evidence; the paintings are testimony.',
  },
  {
    id:42, title:'No. 61 (Rust and Blue)', artist:'Mark Rothko', year:'1953',
    era:'Contemporary', filter:'contemporary',
    img:'No. 61 (Rust and Blue).jpg',
    palette:['#2a3858','#4a5888','#8090b8','#1a2848','#a0b0d0'],
    accentColor:'#8090b8',
    desc:'Two rectangles of color tremble against each other without touching. Rothko said he wanted the viewer to weep. The paintings work — the colors breathe, the edges dissolve, and something without name moves in the space between them.',
  },
  {
    id:43, title:'Number 31', artist:'Jackson Pollock', year:'1950',
    era:'Contemporary', filter:'contemporary',
    img:'Number 31.jpg',
    palette:['#2a2420','#8c7858','#c4b090','#1a1810','#d4c8a8'],
    accentColor:'#c4b090',
    desc:'Paint dripped, poured, flung from a stick while the canvas lay on the floor. Pollock was inside the painting — his gesture its subject. The result is neither accident nor plan but something between them: pure process made visible, time crystallized.',
  },
  {
    id:44, title:'Girl with Balloon', artist:'Banksy', year:'2002',
    era:'Contemporary', filter:'contemporary',
    img:'Girl with Balloon.jpg',
    palette:['#c83020','#d0c8c0','#2a2828','#e04030','#a0988c'],
    accentColor:'#c83020',
    desc:'A girl reaches for a heart-shaped balloon floating beyond her grasp. Banksy put hope on a wall in London and refused to sign it properly. When Sotheby\'s auctioned it, the frame shredded the canvas — and the price doubled.',
  },
  {
    id:45, title:'Ophelia', artist:' Sir John Everett Millais', year:'1851-1852',
    era:'Modern', filter:'modern',
    img:'Ophelia.jpg',
    palette:['#3A5F0B','#87A96B','#C2B280','#8B0000 ','#4682B4'],
    accentColor:'#557a1a',
    desc:'This painting by Sir John Everett Millais portrays Ophelia from Shakespeare’s Hamlet at the moment of her tragic drowning. She floats serenely in the river, surrounded by lush vegetation and meticulously painted flowers. Her hands are gently raised, her face calm, suggesting surrender to fate. The richly detailed dress, weighed down by water, contrasts with the natural beauty around her. The work blends serenity and tragedy, capturing both the fragility of life and the Pre-Raphaelite fascination with nature and symbolism',
  },
  {
    id:46, title:'Composition VIII', artist:'Wassily Kandinsky', year:'1923',
    era:'Modern', filter:'modern',
    img:'Composition VIII.jpg',
    palette:['#2a3878','#c83020','#d4c820','#4a5890','#e0d840'],
    accentColor:'#2a3878',
    desc:'Circles, triangles, and lines collide in a silent score. Kandinsky believed painting could be heard — each shape a note, each color a chord. This is music made tangible: the most ambitious translation between art forms ever attempted.',
  },
  {
    id:47, title:'The Great Wave off Kanagawa', artist:'Katsushika Hokusai', year:'c.1831',
    era:'Modern', filter:'modern',
    img:'The Great Wave off Kanagawa.jpg',
    palette:['#2a4878','#4a70b0','#d4ccb8','#1a3060','#e8e0d0'],
    accentColor:'#4a70b0',
    desc:'The wave is not a wave — it is a claw. Fuji sits small and permanent beneath it, the eternal unmoved by the momentary. Hokusai held nature\'s violence and nature\'s serenity in a single frame, and the balance has never been surpassed.',
  },
  {
    id:48, title:'Wanderer above a Sea of Fog', artist:'Caspar David Friedrich', year:'c.1818',
    era:'Baroque', filter:'baroque',
    img:'Wanderer above a Sea of Fog.jpg',
    palette:['#4a5878','#8090b0','#c8c0b0','#3a4868','#d8d0c8'],
    accentColor:'#8090b0',
    desc:'A man stands on a rock crest, back to us, facing endless mist. Friedrich invented Romantic awe — the sublime as a personal confrontation with the infinite. We do not see his face because we are meant to stand in his place.',
  },
  {
    id:49, title:'A Bar at the Folies-Bergère', artist:'Édouard Manet', year:'1882',
    era:'Impressionism', filter:'impressionism',
    img:'A Bar at the Folies-Bergère.jpg',
    palette:['#3a3830','#8c8070','#c4b898','#2a2820','#d4c8a8'],
    accentColor:'#8c8070',
    desc:'The barmaid stares into nothing while the whole glittering world reflects in the mirror behind her. Manet made the reflection impossible — she cannot be where geometry says she is. The painting is a study in professional invisibility.',
  },
  {
    id:50, title:'The Swing', artist:'Jean-Honoré Fragonard', year:'1767',
    era:'Impressionism', filter:'impressionism',
    img:'The Swing.jpg',
    palette:['#FFB6C1','#3A5F0B','#F5DEB3','#8B4513','#87CEFA'],
    accentColor:'#7098b0',
    desc:'This Rococo masterpiece by Jean-Honoré Fragonard depicts a young woman in a flowing pink dress swinging joyfully in a lush garden. She is pushed by an older man hidden in the shadows, while a young admirer gazes up at her from below. The playful motion is emphasized by her shoe flying off, adding a sense of flirtation and spontaneity. The ornate details of statues, flowers, and foliage create a romantic and whimsical atmosphere. The painting is often interpreted as a scene of hidden desire and playful seduction, characteristic of the Rococo style.',
  },
  {
    id:51, title:'Spiral Jetty', artist:'Robert Smithson', year:'1970',
    era:'Contemporary', filter:'contemporary',
    img:'Spiral Jetty.jpg',
    palette:['#c83020','#8c5030','#3a2820','#d06040','#604030'],
    accentColor:'#c83020',
    desc:'Six thousand tons of basalt and earth coiled into a spiral in the Great Salt Lake. Smithson made art from geology and time — the jetty disappears when the water rises, reappears when it retreats. The earth itself is the gallery.',
  },
  {
    id:52, title:'The Last Supper', artist:'Leonardo da Vinci', year:'1495–1498',
    era:'Renaissance', filter:'renaissance',
    img:'The Last Supper.jpg',
    palette:['#8090b8','#4a6090','#c4b890','#3a5080','#d4c8a8'],
    accentColor:'#8090b8',
    desc:'Thirteen men react in the moment of announcement — "One of you will betray me." Da Vinci made betrayal into choreography, grief into geometry. The vanishing point rests on Christ\'s head, making him the axis of all perspective and all meaning.',
  },
  {
    id:53, title:'Self-Portrait with Death Playing the Violin', artist:'Arnold Böcklin', year:'1872',
    era:'Baroque', filter:'baroque',
    img:'Self-Portrait with Death Playing the Violin.jpg',
    palette:['#2C2C2C','#8B5A2B','#C0A060','#D9CBB5','#4878a0'],
    accentColor:'#9ab8d0',
    desc:'This symbolic painting by Arnold Böcklin portrays the artist with a paintbrush and palette, while Death, represented as a skeletal figure, looms behind him playing a violin. Death’s hand rests on the artist’s shoulder, reminding him of mortality even in the act of creation. The contrast between the living painter and the skeletal figure emphasizes the inevitability of death and the fragility of human life. The violin suggests a macabre ‘dance of death,’ blending art, music, and mortality. The work is a meditation on time, creativity, and the ever-present shadow of death.',
  },
  {
    id:54, title:'Girl Before a Mirror', artist:'Pablo Picasso', year:'1932',
    era:'Modern', filter:'modern',
    img:'Girl Before a Mirror.JPG',
    palette:['#c83878','#8c2060','#d4a0c0','#3a1830','#e8c0d8'],
    accentColor:'#c83878',
    desc:'Marie-Thérèse looks into her reflection and finds something different — darker, older, more knowing. Picasso painted the duality of self-perception: who we present and who we suspect ourselves to be, the public mask and the private shadow.',
  },
];

/* 
   2. UTILITY
 */
const $ = id => document.getElementById(id);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* 
   3. CUSTOM CURSOR
 */
(function initCursor() {
  const outer = $('cursorOuter'), inner = $('cursorInner'), label = $('cursorLabel');
  let mx = -100, my = -100, ox = -100, oy = -100;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    inner.style.left = mx + 'px'; inner.style.top = my + 'px';
    label.style.left = mx + 'px'; label.style.top = my + 'px';
  });

  // Smoothly trail outer cursor
  function loop() {
    ox += (mx - ox) * 0.1;
    oy += (my - oy) * 0.1;
    outer.style.left = ox + 'px'; outer.style.top = oy + 'px';
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  document.addEventListener('mousedown', () => document.body.classList.add('cursor-click'));
  document.addEventListener('mouseup', () => document.body.classList.remove('cursor-click'));

  document.addEventListener('mouseover', e => {
    const el = e.target.closest('[data-label], a, button, .art-card, .filter-btn, .cal-day.available, .time-slot.available');
    if (el) {
      document.body.classList.add('cursor-hover');
      label.textContent = el.dataset.label || '';
    } else {
      document.body.classList.remove('cursor-hover');
      label.textContent = '';
    }
  });
})();

/* 
   4. HERO CANVAS (animated oil-painting-like background)
 */
(function initCanvas() {
  const canvas = $('heroCanvas');
  const ctx = canvas.getContext('2d');
  let W, H, t = 0;
  const circles = [];

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  // Create ambient oil-painting blobs
  const COLORS = [
    '#1a1208','#3a2a18','#2a1c10','#4a3828','#0a0806',
    '#c9a84c22','#8b691408','#1c1408'
  ];
  for (let i = 0; i < 18; i++) {
    circles.push({
      x: Math.random(), y: Math.random(),
      r: 0.15 + Math.random() * 0.28,
      vx: (Math.random() - .5) * 0.0002,
      vy: (Math.random() - .5) * 0.0002,
      col: COLORS[Math.floor(Math.random() * COLORS.length)],
      phase: Math.random() * Math.PI * 2,
    });
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    // Dark base
    ctx.fillStyle = '#0a0906';
    ctx.fillRect(0, 0, W, H);

    circles.forEach(c => {
      c.x += c.vx; c.y += c.vy;
      if (c.x < 0) c.x = 1; if (c.x > 1) c.x = 0;
      if (c.y < 0) c.y = 1; if (c.y > 1) c.y = 0;
      const pulse = 1 + 0.12 * Math.sin(t * 0.3 + c.phase);
      const gx = c.x * W, gy = c.y * H, gr = c.r * Math.min(W, H) * pulse;
      const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, gr);
      g.addColorStop(0, c.col);
      g.addColorStop(1, 'transparent');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(gx, gy, gr, gr * 0.6, t * 0.05 + c.phase, 0, Math.PI * 2);
      ctx.fill();
    });

    // Vignette
    const vg = ctx.createRadialGradient(W/2, H/2, H*0.2, W/2, H/2, H*0.8);
    vg.addColorStop(0, 'transparent');
    vg.addColorStop(1, 'rgba(5,4,3,0.7)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, W, H);

    t += 0.016;
    requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener('resize', resize);
  draw();
})();

/* 
   5. TYPEWRITER SEARCH HINTS
 */
(function initTypewriter() {
  const HINTS = [
    'Search La Joconde…',
    'Who painted Guernica?',
    'Explore Van Gogh\'s palette…',
    'Tell me about chiaroscuro…',
    'Find impressionist landscapes…',
    'Discover Klimt\'s golden phase…',
    'The Baroque masters of shadow…',
    'Kusama\'s infinity rooms…',
    'Botticelli and mythological art…',
    'Cézanne and the birth of Cubism…',
  ];
  const hint = $('typeHint');
  const input = $('aiSearch');
  let hIdx = 0, cIdx = 0, dir = 1, paused = 0;

  function tick() {
    if (input.value.length > 0) { setTimeout(tick, 300); return; }
    if (paused > 0) { paused--; setTimeout(tick, 80); return; }
    const h = HINTS[hIdx];
    if (dir === 1) {
      hint.textContent = h.slice(0, ++cIdx);
      if (cIdx >= h.length) { dir = -1; paused = 28; }
      setTimeout(tick, 68);
    } else {
      hint.textContent = h.slice(0, --cIdx);
      if (cIdx <= 0) { dir = 1; hIdx = (hIdx + 1) % HINTS.length; paused = 8; }
      setTimeout(tick, 38);
    }
  }
  tick();

  input.addEventListener('focus', () => hint.style.opacity = '0');
  input.addEventListener('blur', () => { if (!input.value) hint.style.opacity = '1'; });
})();

/* 
   6. AI-POWERED ARTWORK SEARCH
 */
(function initSearch() {
  const input = $('aiSearch');
  const result = $('searchResult');
  const btn = $('searchBtn');

  async function doSearch() {
    const q = input.value.trim();
    if (!q) return;
    result.textContent = 'Consulting the archive…';

    // Local match first
    const lower = q.toLowerCase();
    const match = ARTWORKS.find(a =>
      a.title.toLowerCase().includes(lower) ||
      a.artist.toLowerCase().includes(lower) ||
      a.filter.includes(lower) ||
      a.desc.toLowerCase().includes(lower)
    );

    if (match) {
      result.innerHTML = `<strong style="color:var(--accent)">${match.title}</strong> — ${match.artist}<br><em style="font-size:.78rem">${match.desc.slice(0,90)}…</em>`;
      // Scroll to and highlight that card
      setTimeout(() => {
        const card = document.querySelector(`[data-art-id="${match.id}"]`);
        if (card) { card.scrollIntoView({behavior:'smooth',block:'center'}); card.style.borderColor='var(--accent)'; setTimeout(()=>card.style.borderColor='',2000); }
      }, 400);
    } else {
      // Use Anthropic API as fallback
      try {
        const res = await fetch('https://api.anthropic.com/v1/messages', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            model: 'claude-sonnet-4-20250514',
            max_tokens: 1000,
            messages: [{
              role: 'user',
              content: `You are a museum curator at Atelier Lumière, a prestigious art gallery. The user searched: "${q}". Give a 2-sentence, evocative response about the artwork or concept they're asking about. Be concise, elegant, and insightful. Do not use markdown.`
            }]
          })
        });
        const data = await res.json();
        const text = data?.content?.[0]?.text || 'No result found.';
        result.textContent = text;
      } catch(e) {
        result.textContent = 'The archive is momentarily silent. Try a specific artwork title or artist name.';
      }
    }
  }

  btn.addEventListener('click', doSearch);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') doSearch(); });
})();

/* 
   7. COUNTER ANIMATION
 */
(function initCounters() {
  const nums = $$('[data-target]');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.target);
      let cur = 0;
      const step = target / 60;
      const timer = setInterval(() => {
        cur = Math.min(cur + step, target);
        el.textContent = Math.floor(cur) + (target > 99 ? '+' : '');
        if (cur >= target) clearInterval(timer);
      }, 24);
      observer.unobserve(el);
    });
  }, { threshold: 0.3 });
  nums.forEach(n => observer.observe(n));
})();

/* 
   8. NAV SCROLL + PROGRESS
 */
(function initNav() {
  const nav = $('mainNav');
  const prog = $('navProgress');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
    const pct = window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100;
    prog.style.width = pct + '%';
  });
})();

/* 
   9. NEXT AVAILABLE DATE
 */
(function initNextDate() {
  const d = new Date();
  d.setDate(d.getDate() + 3 + Math.floor(Math.random() * 5));
  const opts = { weekday:'short', month:'long', day:'numeric' };
  $('nextDate').textContent = d.toLocaleDateString('en-GB', opts);
})();

/* 
   10. ART GRID
 */
(function initGrid() {
  const grid = $('artGrid');
  let active = 'all';

  function renderGrid(filter = 'all') {
    const list = filter === 'all' ? ARTWORKS : ARTWORKS.filter(a => a.filter === filter);
    grid.innerHTML = '';
    list.forEach((art, i) => {
      const delay = (i % 8) * 0.07;
      const el = document.createElement('div');
      el.className = 'art-card';
      el.dataset.artId = art.id;
      el.style.animationDelay = delay + 's';
      el.innerHTML = `
        <img class="art-card-img" src="${art.img}" alt="${art.title}" loading="lazy" />
        <div class="art-card-body">
          <div class="art-card-era">${art.era}</div>
          <div class="art-card-title">${art.title}</div>
          <div class="art-card-artist">${art.artist}</div>
          <div class="art-card-desc">${art.desc}</div>
        </div>
        <div class="art-palette">${art.palette.slice(0,5).map(c=>`<div class="palette-dot" style="background:${c}"></div>`).join('')}</div>
        <div class="art-card-footer">
          <span class="art-card-year">${art.year}</span>
          <span class="art-card-btn">Explore →</span>
        </div>`;
      el.addEventListener('click', () => openArtwork(art));
      el.addEventListener('mouseenter', () => {
        $('cursorLabel').textContent = art.title;
      });
      grid.appendChild(el);
    });
  }

  // Filter tabs
  $$('.filter-btn', $('filterTabs')).forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      active = btn.dataset.filter;
      renderGrid(active);
    });
  });

  renderGrid();
})();

/* 
   11. ARTWORK EXPAND
 */
function openArtwork(art) {
  const panel = $('artExpand');
  const inner = $('expandInner');
  inner.innerHTML = `
    <img class="expand-img" src="${art.img}" alt="${art.title}" />
    <div class="expand-text">
      <div class="expand-era">${art.era} · ${art.year}</div>
      <div class="expand-title">${art.title}</div>
      <div class="expand-artist">${art.artist}</div>
      <div class="expand-desc">${art.desc}</div>
      <div class="expand-palette">${art.palette.map(c=>`<div class="expand-palette-dot" style="background:${c}" title="${c}"></div>`).join('')}</div>
    </div>`;
  panel.classList.add('open');
  document.body.style.overflow = 'hidden';
}

$('expandClose').addEventListener('click', () => {
  $('artExpand').classList.remove('open');
  document.body.style.overflow = '';
});

$('artExpand').addEventListener('click', e => {
  if (e.target === $('artExpand')) {
    $('artExpand').classList.remove('open');
    document.body.style.overflow = '';
  }
});

/* 
   12. SCROLL ANIMATIONS (Intersection Observer)
 */
(function initScrollAnim() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  $$('.service-card, .about-quote-card').forEach(el => observer.observe(el));
})();

/* 
   13. BOOKING MODAL
 */
(function initBooking() {
  const modal = $('bookingModal');
  const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const DAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  let selectedDate = null, selectedTime = null;
  let calYear, calMonth;

  function openModal() { modal.classList.add('open'); buildCal(); }
  function closeModal() { modal.classList.remove('open'); resetModal(); }

  $('openBooking').addEventListener('click', openModal);
  $('openBooking2').addEventListener('click', openModal);
  $('modalClose').addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });

  // Calendar
  function buildCal() {
    const now = new Date();
    calYear = calYear || now.getFullYear();
    calMonth = calMonth !== undefined ? calMonth : now.getMonth();
    const cal = $('calendar');
    const first = new Date(calYear, calMonth, 1).getDay();
    const days = new Date(calYear, calMonth + 1, 0).getDate();

    cal.innerHTML = `
      <div class="cal-header">
        <button class="cal-nav" id="calPrev">←</button>
        <div class="cal-title">${MONTHS[calMonth]} ${calYear}</div>
        <button class="cal-nav" id="calNext">→</button>
      </div>
      <div class="cal-grid">
        ${DAYS.map(d=>`<div class="cal-dow">${d}</div>`).join('')}
        ${Array(first).fill('<div class="cal-day empty"></div>').join('')}
        ${Array.from({length:days},(_,i)=>{
          const d=i+1, dt=new Date(calYear,calMonth,d);
          const isPast = dt < new Date(now.getFullYear(),now.getMonth(),now.getDate());
          const isSelected = selectedDate && selectedDate.getDate()===d && selectedDate.getMonth()===calMonth && selectedDate.getFullYear()===calYear;
          const isToday = d===now.getDate() && calMonth===now.getMonth() && calYear===now.getFullYear();
          let cls = 'cal-day';
          if (isPast) cls += ' past';
          else if (isSelected) cls += ' selected';
          else cls += ' available';
          if (isToday) cls += ' today';
          return `<div class="${cls}" data-d="${d}">${d}</div>`;
        }).join('')}
      </div>`;

    cal.addEventListener('click', e => {
      const d = e.target.dataset.d;
      if (!d) return;
      selectedDate = new Date(calYear, calMonth, parseInt(d));
      const btn = $('toStep2');
      btn.textContent = 'Continue →';
      btn.disabled = false;
      buildCal();
    });
    $('calPrev').addEventListener('click', () => { calMonth--; if(calMonth<0){calMonth=11;calYear--;} buildCal(); });
    $('calNext').addEventListener('click', () => { calMonth++; if(calMonth>11){calMonth=0;calYear++;} buildCal(); });
  }

  // Time slots
  const TIMES = ['10:00','11:00','12:00','14:00','15:00','16:00','17:00','18:00','19:00'];
  const FULL = [1,4,7]; // pretend some are full

  function buildSlots() {
    const ts = $('timeSlots');
    ts.innerHTML = TIMES.map((t,i) => {
      const isFull = FULL.includes(i);
      return `<div class="time-slot ${isFull?'full':'available'}" data-t="${t}">${t}${isFull?' · Full':''}</div>`;
    }).join('');
    ts.addEventListener('click', e => {
      const t = e.target.dataset.t;
      if (!t) return;
      selectedTime = t;
      $$('.time-slot').forEach(s=>s.classList.remove('selected'));
      e.target.classList.add('selected');
      $('toStep3').disabled = false;
      $('toStep3').textContent = 'Continue →';
    });
  }

  // Steps
  function goStep(from, to) {
    $(from).classList.add('hidden');
    $(to).classList.remove('hidden');
  }

  $('toStep2').addEventListener('click', () => { buildSlots(); goStep('step1','step2'); });
  $('toStep1Back').addEventListener('click', () => goStep('step2','step1'));
  $('toStep3').addEventListener('click', () => {
    const opts = {weekday:'long',year:'numeric',month:'long',day:'numeric'};
    $('confirmSummary').innerHTML = `
      <strong>${selectedDate.toLocaleDateString('en-GB',opts)}</strong>
      at <strong>${selectedTime}</strong><br/>
      Atelier Lumière, 12 Rue de Rivoli, Paris`;
    goStep('step2','step3');
  });
  $('toStep2Back').addEventListener('click', () => goStep('step3','step2'));
  $('confirmBooking').addEventListener('click', () => {
    if (!$('bookName').value || !$('bookEmail').value) {
      $('bookName').style.borderColor = 'var(--accent)';
      return;
    }
    goStep('step3','stepDone');
  });

  function resetModal() {
    selectedDate = selectedTime = null;
    calYear = undefined; calMonth = undefined;
    $$('.modal-step').forEach(s => s.classList.add('hidden'));
    $('step1').classList.remove('hidden');
    $('toStep2').disabled = true;
    $('toStep2').textContent = 'Select a date first';
    $('toStep3').disabled = true;
    $('toStep3').textContent = 'Select a time first';
    $('bookName').value = ''; $('bookEmail').value = '';
  }
})();

/* 
   14. KEYBOARD / SWIPE NAVIGATION
 */
(function initNavigation() {
  const sections = ['hero','gallery','about','services','contact'];
  let cur = 0;

  function scrollTo(idx) {
    if (idx < 0 || idx >= sections.length) return;
    cur = idx;
    document.getElementById(sections[idx]).scrollIntoView({behavior:'smooth'});
  }

  document.addEventListener('keydown', e => {
    if (['ArrowDown','PageDown'].includes(e.key)) { e.preventDefault(); scrollTo(cur+1); }
    if (['ArrowUp','PageUp'].includes(e.key)) { e.preventDefault(); scrollTo(cur-1); }
  });

  // Swipe
  let ts = 0, ty = 0;
  document.addEventListener('touchstart', e => { ts = e.touches[0].clientY; });
  document.addEventListener('touchend', e => {
    ty = e.changedTouches[0].clientY;
    if (ts - ty > 50) scrollTo(cur+1);
    if (ty - ts > 50) scrollTo(cur-1);
  });

  // Update cur on scroll
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) cur = sections.indexOf(e.target.id);
    });
  }, {threshold: 0.5});
  sections.forEach(id => { const el = document.getElementById(id); if(el) obs.observe(el); });
})();

/* 
   15. PALETTE TRANSITIONS — apply artwork accent to UI
 */
(function initPaletteWatch() {
  const root = document.documentElement;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const id = parseInt(e.target.dataset.artId);
      const art = ARTWORKS.find(a => a.id === id);
      if (!art) return;
      root.style.setProperty('--accent', art.accentColor);
      // reset after 1.5s for gallery vibe
      clearTimeout(obs._timer);
      obs._timer = setTimeout(() => {
        root.style.setProperty('--accent', '#c9a84c');
      }, 1500);
    });
  }, {threshold: 0.7});

  // Observe every art card
  const gridObs = new MutationObserver(() => {
    $$('.art-card').forEach(c => obs.observe(c));
  });
  gridObs.observe($('artGrid'), {childList: true});
})();

/* 
   16. FORM SUBMIT FEEDBACK
 */
document.querySelector('.form-submit')?.addEventListener('click', function() {
  this.textContent = 'Sent ✓';
  this.style.background = '#4a8b5a';
  setTimeout(() => { this.textContent = 'Send Message →'; this.style.background = ''; }, 3000);
});

/* 
   17. ART TOOLTIP ON PALETTE DOTS
 */
(function initTooltip() {
  const tip = $('artTooltip');
  document.addEventListener('mouseover', e => {
    const dot = e.target.closest('.palette-dot, .expand-palette-dot');
    if (dot) {
      const col = dot.style.background;
      tip.textContent = col;
      tip.classList.add('visible');
    } else {
      tip.classList.remove('visible');
    }
  });
  document.addEventListener('mousemove', e => {
    tip.style.left = (e.clientX + 12) + 'px';
    tip.style.top = (e.clientY - 28) + 'px';
  });
})();

/* 
   18. AMBIENT PARALLAX ON HERO HEADLINE
*/
(function initParallax() {
  const hl = document.querySelector('.hero-headline');
  if (!hl) return;
  document.addEventListener('mousemove', e => {
    const dx = (e.clientX / window.innerWidth - .5) * 14;
    const dy = (e.clientY / window.innerHeight - .5) * 8;
    hl.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
  });
})();

console.log('%c ATELIER LUMIÈRE ', 'background:#c9a84c;color:#0a0906;font-family:Georgia,serif;font-size:18px;padding:8px 24px;font-style:italic;', '\nA Living Museum — built with craft and reverence.');
