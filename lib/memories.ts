/**
 * Memory Data Configuration
 *
 * Each memory entry represents a scrapbook card.
 * Add, edit, or remove memories here without touching page components.
 *
 * To add a new memory:
 *   1. Add a new object to the MEMORIES array below.
 *   2. Provide a unique `id`, a `title`, `date`, `description`, `caption`, and `image` path.
 *   3. Place the corresponding image file in `public/images/`.
 */

export interface Memory {
  id: string;
  title: string;
  date: string;
  description: string;
  caption: string;
  image: string;
}

export const MEMORIES_HEADING = "Our Beautiful Memories ❤️";
export const MEMORIES_SUBTITLE =
  "Every picture holds a little piece of our story.";
export const MEMORIES_CLOSING = "Every memory with you is my favorite. ❤️";
export const MEMORIES_BUTTON_TEXT = "Continue ❤️";

export const MEMORIES: Memory[] = [
  {
    id: "first-coffee",
    title: "First together pic",
    date: "September 3, 2025",
    description:
      "The day 3/9/2025 we clicked this picture. i think nama oru periyaa memories with love create panna porom nu theriyama click panna first together pic",
    caption: "The Best Image of My Life",
    image: "/images/1.3.jpeg",
  },
  {
    id: "couldnt-stop-laughing",
    title: "The Best day ever",
    date: "september 23, 2025",
    description:
      "The day 23rd september…aiyoo god naa v2 ku poituu i was thinking it was real ahh real ahh aiyooooo i was shocked that atha marii nee pic edupaa nuu…like na aga ukathuu iruthenn u asked my hand i aslo gave it aproooo pathaa eee photo snap eduthuraa enaku matuu nee kamichaa…i was likee ooo goddddd buterfliessss ahh iruthuchuuuuu serii okayy she wont save itt apadi thaa iruthenn but you saved itt and enaku oru 7.30 pola send panna evening…i was like epadii da alwin david ithu realll ahh nu iruthuchuuuu that was the story…”the day i placed my hand on your hand it was placed for destiny”.....it will be continued nuu apo enaku really theriyathuu…but it continued……",
    caption: "I'd choose this moment again.",
    image: "/images/5.1.jpg",
  },
  {
    id: "random-selfie",
    title: "The video Call",
    date: "october 19, 2024",
    description:
      "Then our first video call october 19 aiyooooooo………it wass soo fun daaa enaku shy uhh na camera on panna matenn nuu iruthenn but panni pesituu iruthommm…na songs ellam padunen…aiyoo shy uhh……..1and half hour kittta pesituu iruthomm nama then came the best sticker aiyoo ur smile killing me yarr…apo thaa nee sonna like i have to tell you something nuu heheheheh…the next day diwali dayyy hehhehe…apovumm nama video call pesunomm…..that day thaaa you wrote my name in your hands…aiyooooo na nenachu kooda paka theriyumaaa paniyaram…nee first send panna maruthanii nee hands laa veichirukenn nuu apo naa notice panala aproo nee send panna paruu aiyooo…..allwin the AD nuuu aiyooo what can i sayy you wrote it …little bit na worry panen what she is doing daa nuu aproo sonen ipadii ellam eluthaa koodathu maa nuuu aiyoo kadavuleyy then you showed ur diwali pics kadavuleyy i was being flatt evaloo alaga iruthaa theriyumaa that dayyy…….i was stunned athuu atha candle onnu veichituu oru pic uhh like na ..solirupenn diya veyy diya vaa veichituu ukathu irukuu nuu aiyoooo….beautifull day it wass un kooda laa na ipadii pesuven ahh nuu irutha time athuu i cant even belive my eyes hehehe….literally my first time every single second i spent with you…..atha saree aiyoo pink was perfect to you even with all the ornaments….nee sonna like nee vaa alwin vathu enaku pic eduthu kudu nuu…naa anga iruthaa naa eduthu kudukama irupen ah daa thangoo u was that muchh beautiful naneee atha day fulla unakuu camera mann ahh iruthurupenn heheheh……beautifull dayyy ladooooooo..",
    caption: "Still makes me smile.",
    image: "/images/11.1.jpeg",
  },
  {
    id: "movie-night",
    title: "No Words",
    date: "january 13, 2026",
    description:
      "Then days went uhh pongall vera varaa time uhh soo saree selection poituu iruthuchuu necklace enna order panrathuu saree enna podurathuu epaaaa oreyy funn thaaa ketuu ketuu blouse laa stritchh panni oreyy superaa iruthuchuu athaa arc laa…then the unforgettable day came uhh january 13th….ennoda gallery and system laa…if my love v2 ku theriyuu apadi nuu veii naa atha photo thaa dp and wallpaper and frame potuu kooda veichirupenn enaa that was that muchh beautiful yarr….really pre wedding shoot mariyea thaa iruthuchuu every single picture every single picture…na kooda viduu nee evaloo alagaa irukuraa theriyumaa…like how muchh beautiful you are aiyoooo kkadavuleyy na v2 ku poituu atha pics ellam thaa pathutu iruthenn nee en mela sanjutuu irukurathu every single small things makes mee happy…nee enn kooda eveloo happy ahh irukaa nuu atha pics ellam pathaa theriyuu you was like a baby to me…like a lost baby family ahh paku pothuu evaloo happy ahh irukumoo avalooo happy ahh iruthaa atha photo laa it wass tooo muchh cute uhh….even my family members said itt aiyoooo evalooo cute nuuu…..atha day laa evaloo nadathathu enaku leg laa adi patuchuu nee ennoda hands puduchutuu medicine nuu ketutu iruthaa i was like yaruu daa namakuu ipadii soluvaa…like en amma kooda ivalo care panirupangala nuu therila i sawed ur eyes nee avaloo kasata patta….i was really that i got you … by ending of that pongal day you said this line…like “Allwin na un kooda saree laa vandi laa poonu daa nuu”...aiyoo i will not forget that day line uhhh…in this day naa solrenn in this day it was 17th may im typing these…oru nall kandipaa oru nall we will go like nee saree laa nama vandilaa okayyyy dont worry hehehehehhe…like nama ukathuu pesituu iruthomm vandii laa it was raining also gentle breeze uhhh..kadavuleyyy beautiful daa thangameyy…i was thought like am i loosing a diamond nuu…..it was that muchh beautiful and mainly…you looked like an angle daaaa i will say..love u soo muchh atha day la…hehehehhehe",
    caption: "Itha photo pathi na solala na na manusaneyy kidayathuuu.",
    image: "/images/21.4.jpg",
  },
  {
    id: "sunset-walk",
    title: "Enna title veikirathu nu therila but MY WIFEYY FOREVER",
    date: "april 29, 2025",
    description:
      "na unaku propose panathu april 29 one of my core memory but images ethuu edukalaa but itha image athaa every tym replace pannu kandipaaaa...i was soooooo glad i took this picture like we took this picture never ever in my life i will forgrt this image my wifeyyy forever......etha tym na atha ring unnoda hands la poteyy noo thats decided u are my future nu...you are my past present future forever thangameyyyyyyyyyyyyyyyyyyyyyyyyyyyyyy",
    caption: "I never wanted it to end.",
    image: "/images/IMG_20260502_113133.jpg",
  },
];
