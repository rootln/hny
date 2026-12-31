/* Everything you might want to edit lives here: news, inventions, months, captions.
   Photos sit in assets/photos/. To swap one, change its "src". */

const NEWS = [
  { text: "Psst, Maakdi. Before I say anything, here is what the world did in 2026.", detail: "" },
  { mood: "The good", text: "Four people flew farther from Earth than anyone ever has.", detail: "Artemis II went around the Moon in April, 252,756 miles from home." },
  { mood: "The bad", bad: 1, text: "A super El Niño arrived, and Western Europe had its hottest summer on record.", detail: "The planet ran a fever this year." },
  { mood: "The good", text: "India won the T20 World Cup. Again.", detail: "First team ever to defend the men’s title, and a record third." },
  { mood: "The good", text: "Our women won Asian Games hockey gold after 44 years.", detail: "Some waits are worth it." },
  { mood: "The bad", bad: 1, text: "Voyager 1 went silent for weeks, a light-day away from home.", detail: "The farthest thing we ever sent out stopped talking." },
  { mood: "The good", text: "Then, on 8 December, it called back.", detail: "So distance isn’t the end of a conversation." }
];

const INVENTIONS = [
  { big: "100×", text: "wider view than Hubble. The Roman Space Telescope left Earth on 30 August." },
  { big: "Vikram‑I", text: "India’s first private rocket to reach orbit from Indian soil." },
  { big: "1 cell", text: "built from scratch in a lab, and it learned to grow and divide." },
  { big: "2×", text: "A new pill nearly doubled survival in pancreatic cancer." },
  { big: "⚡ › ⛽", text: "Electric cars outsold petrol ones across the EU for a whole year." }
];

const P = "assets/photos/";
const STORY = [
  { id: "jan", m: "Jan", title: "January", tint: "jan", line: "Starting off 2026 with a trip. Let’s recreate this one this year too.", items: [
    { src: "jan-1.jpg" }, { src: "jan-2.jpg", ar: "1/1" },
    { src: "jan-video.mp4", video: 1 }, { src: "jan-3.jpg", cap: "Smile to die for" } ] },
  { id: "feb", m: "Feb", title: "February", tint: "feb", line: "Was a lil quiet.", quiet: 1, items: [ { src: "feb-1.jpg", ar: "16/9" } ] },
  { id: "mar", m: "Mar", title: "March", tint: "mar", line: "What more can I ask for on my bday? You beside me, that’s all!", items: [
    { src: "mar-1.jpg", cap: "My bday, and you" }, { src: "mar-2.jpg", cap: "Met again, I Love You", pos: "50% 38%" },
    { src: "mar-3.jpg", cap: "Another date, just you and me this time?", pos: "50% 62%" }, { src: "mar-4.jpg", cap: "Phool wearing Phool" },
    { src: "mar-5.jpg", cap: "Will throw the red teddy behind", ar: "590/1120" } ] },
  { id: "apr", m: "Apr", title: "April", tint: "apr", line: "My favourite month, tmr janamdin.", items: [
    { src: "apr-1.jpg", cap: "Jaan-e-Jaan, dhund ta fir rha…" }, { src: "apr-2.jpg", cap: "Sthiti k mor aadu, happy New Year, mui b karmi na message" },
    { src: "apr-3.jpg", small: 1 }, { src: "apr-4.jpg", cap: "Minudi k b HNY" } ] },
  { id: "bday", title: "26 April", tint: "bday", line: "Big day. Your birthday.", items: [
    { src: "bday-1.jpg", cap: "Issshhhhhhhh" }, { sub: "Kya khoob lagti ho, badi sundar dikhti ho" },
    { src: "bday-2.jpg" }, { src: "bday-3.jpg" }, { src: "bday-4.jpg" } ] },
  { scene: "zoom", src: "bday-5.jpg", text: "Be Mine Forever", tint: "bday" },
  { id: "may", m: "May", title: "May", tint: "may", line: "Hello May.", items: [
    { src: "may-1.jpg" }, { sub: "Another meet, yayyyy" },
    { src: "may-2.jpg", pos: "50% 45%" }, { src: "may-3.jpg" }, { src: "may-4.jpg" }, { sub: "Queen" },
    { src: "queen-1.jpg" }, { src: "queen-2.jpg", ar: "5/4" } ] },
  { scene: "infinity", id: "jun", m: "Jun", tint: "jun" },
  { title: "June", tint: "jun", line: "24 June 2026, and a tiny blue cake.", items: [
    { src: "jun-1.jpg" }, { src: "jun-2.jpg" }, { src: "jun-3.jpg", small: 1 }, { src: "jun-4.jpg", ar: "4/3" } ] },
  { id: "jul", m: "Jul", title: "July", tint: "jul", line: "Hi July, bye July.", items: [ { src: "jul-1.jpg" }, { src: "jul-2.jpg" }, { src: "jul-3.jpg" } ] },
  { id: "aug", m: "Aug", title: "August", tint: "aug", line: "Another one 😘❤️ Our last trip of the year.", items: [ { src: "aug-1.jpg" }, { src: "aug-2.jpg" }, { src: "aug-3.jpg" } ] },
  { scene: "apart", text: "Then GGV happened.", tint: "ggv" },
  { id: "sep", m: "Sep", title: "September", tint: "sep", line: "Learning to love you from here.", items: [
    { src: "sep-1.jpg", pos: "50% 60%" }, { src: "sep-2.jpg", cap: "Missing you rn", ar: "2/3" } ] },
  { id: "oct", m: "Oct", title: "October", tint: "oct", line: "Just went online.", chat: ["Sed", "Sed", "Sed"], items: [] },
  { id: "nov", m: "Nov", title: "November", tint: "nov", line: "Happy Diwali.", items: [
    { src: "nov-1.jpg", pos: "50% 60%" }, { src: "nov-2.jpg", cap: "My Fuljadi", ar: "9/16", spark: [.87, .69] } ] },
  { id: "dec", m: "Dec", title: "December", tint: "dec", line: "Who’s the hottest girl in the house? My Dhana, my Dhana.", items: [
    { src: "dec-1.jpg", ar: "2/3" }, { src: "dec-2.jpg", pos: "50% 70%" }, { src: "dec-3.jpg", ar: "2/3" } ] }
];

const TOGETHER_SINCE = "2024-06-24T00:00:00+05:30";
