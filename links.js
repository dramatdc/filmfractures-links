/* ============================================================
   FILM FRACTURES — LINK PAGE CONFIG
   ------------------------------------------------------------
   This is the ONLY file you need to edit.
   - Change text/URLs between the quotes.
   - Keep the commas at the end of each { ... }, block.
   ============================================================ */

window.FF = {

  /* ---------- PROFILE ---------- */
  profile: {
    name: "Film Fractures",
    avatar: "assets/avatar.jpg",
    bio: [
      "📀 Building my physical media collection, one movie at a time",
      "🕵️ Movie facts, theories & hidden details",
      "🛒 Where I buy the best movies + deals ⬇️",
    ],
  },

  /* ---------- SOCIAL ICONS ----------
     platform: youtube, tiktok, instagram, facebook, letterboxd, email */
  socials: [
    { platform: "youtube",   url: "https://www.youtube.com/@filmfractures" },
    { platform: "tiktok",    url: "https://www.tiktok.com/@filmfracture" },
    { platform: "instagram", url: "https://www.instagram.com/filmfractures" },
    { platform: "facebook",  url: "https://www.facebook.com/profile.php?id=61578663930679" },
  ],

  /* ---------- THE SHELF (your Amazon picks) ----------
     NEWEST GOES AT THE TOP. To add a new movie, paste a new
     { ... }, block right under "items: [" — it becomes the big
     featured card and everything else moves down automatically.

     title  = movie name
     format = edition, e.g. "4K Ultra HD", "4K Steelbook", "Blu-ray"
     cover  = cover image in assets/covers/  (e.g. "assets/covers/dune.jpg")
     pitch  = one line on why it's worth buying (shown on the big card)
     url    = your Amazon affiliate link                                */
  shelf: {
    items: [
      {
        title: "Geostorm",
        format: "Blu-ray",
        cover: "assets/covers/geostorm.jpg",
        pitch: "Gerard Butler vs. a broken weather satellite network: tidal waves swallowing Dubai and flash-freezing deserts. Peak disaster-movie fun.",
        url: "https://link.amazon/B04OMNnXn",
      },
      {
        title: "A Quiet Place Part II",
        format: "4K Ultra HD + Blu-ray + Digital",
        cover: "assets/covers/a-quiet-place-part-ii.jpg",
        pitch: "Emily Blunt and the family step out into a silent world, and that opening Day 1 flashback is pure tension. Crank the Atmos and don't make a sound.",
        url: "https://link.amazon/B017peT1q",
      },
      {
        title: "Transformers: The Last Knight",
        format: "4K Ultra HD · Steelbook",
        cover: "assets/covers/transformers-the-last-knight.jpg",
        pitch: "Knights of the Round Table, Optimus gone rogue and Michael Bay going full IMAX. That moody blue-and-red Steelbook pairs perfectly with Age of Extinction.",
        url: "https://link.amazon/B0jiId8Dw",
      },
      {
        title: "Transformers: Age of Extinction",
        format: "Blu-ray · Steelbook",
        cover: "assets/covers/transformers-age-of-extinction.jpg",
        pitch: "Optimus Prime with a sword, riding a Dinobot through peak Michael Bay explosions. That fiery Steelbook art is a shelf showpiece.",
        url: "https://link.amazon/B0jcYqL8X",
      },
      {
        title: "The Spine of Night",
        format: "",
        cover: "assets/covers/the-spine-of-night.jpg",
        pitch: "Hand-rotoscoped dark fantasy with Richard E. Grant, Lucy Lawless and Patton Oswalt. Brutal, gorgeous and unlike any animated film on your shelf.",
        url: "https://link.amazon/B03z08KMp",
      },
      {
        title: "The Addams Family",
        format: "",
        cover: "assets/covers/the-addams-family.jpg",
        pitch: "Creepy, kooky and altogether ooky. Thing crawling across that blood-red cover makes this a perfect spooky-season pickup.",
        url: "https://link.amazon/B05iHnfK6",
      },
      {
        title: "Rampage",
        format: "Blu-ray · Steelbook",
        cover: "assets/covers/rampage.jpg",
        pitch: "The Rock vs. a giant albino gorilla, a flying wolf and a 70-foot crocodile tearing up Chicago. Pure popcorn chaos in steel.",
        url: "https://link.amazon/B00gmMliL",
      },
      {
        title: "Weapons",
        format: "4K Ultra HD + Digital",
        cover: "assets/covers/weapons.jpg",
        pitch: "Seventeen kids run into the night at 2:17 AM and vanish. Zach Cregger's creepiest mystery yet, and a must-own in 4K.",
        url: "https://www.amazon.com/Weapons-4K-Ultra-Digital-UHD/dp/B0FK8ZGMVQ?crid=3AVZPF1GU6RY9&dib=eyJ2IjoiMSJ9.ukig3u5jQLdi4NjgxZXCF6kbjAuJGY7LTr6zRvpe9r9RJ0TXGLbE7wcOuiuxjrCreJ7m-hhvGlY4lPv8qlxvgg8jza2bGalkNo-e_TVlrnewGlsFkIbAuTzTEuwpQEK-7_uxdR1izkNZELdIq9n0Vaiy51AgN5GBMYWJ1RmerPW6hrLzlfAwFj5TisIqk8cWc_-C6u03d8sNoHgsWm1usf9WTXkViP7joLQtypY7kjE.B2BTicredvUAkesRTsd74FSAc6mLRlJ_hoWaTNcUvps&dib_tag=se&keywords=weapons+4k&qid=1795568646&sprefix=weapons+4%2Caps%2C217&sr=8-1&linkCode=ll2&tag=filmfractures-20&linkId=9ccbec3c0c93ea48c5c2417f42bdaf3c&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl",
      },
      {
        title: "The Crow",
        format: "4K Ultra HD + Blu-ray + Digital",
        cover: "assets/covers/the-crow.jpg",
        pitch: "Bill Skarsgård takes on Eric Draven in a dark, rain-soaked revenge story. That moody gray case art looks killer on a shelf.",
        url: "https://www.amazon.com/dp/B0DD53CSK4?&linkCode=ll2&tag=filmfractures-20&linkId=23453cd04df4a7df170c074b78f3dd63&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl",
      },
      {
        title: "Imaginary",
        format: "4K Ultra HD + Blu-ray + Digital · Steelbook",
        cover: "assets/covers/imaginary.jpg",
        pitch: "Blumhouse's creepy teddy bear Chauncey, glowing on a neon Steelbook. Your childhood imaginary friend never looked this good.",
        url: "https://www.amazon.com/dp/B0D8N1HP7F?&linkCode=ll2&tag=filmfractures-20&linkId=de29e6e3cd4d0220b05b0801e5851db3&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl",
      },
      {
        title: "Dune: Part Two",
        format: "4K Ultra HD",
        cover: "assets/covers/dune-part-two.jpg",
        pitch: "Paul rides the sandworm, Austin Butler's Feyd-Rautha steals every scene, and the black-and-white arena fight is unreal in 4K.",
        url: "https://www.amazon.com/dp/B0CW3DTWNG?&linkCode=ll2&tag=filmfractures-20&linkId=a9213f6557cfc45ff0d79dd6d7d58f6b&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl",
      },
      {
        title: "Dune",
        format: "4K Ultra HD + Blu-ray",
        cover: "assets/covers/dune.jpg",
        pitch: "Arrakis in 4K with Hans Zimmer's score shaking the room. This is the disc you show off your setup with.",
        url: "https://link.amazon/B051ylfa1",
      },
      {
        title: "The Batman",
        format: "4K Ultra HD + Blu-ray",
        cover: "assets/covers/the-batman.jpg",
        pitch: "Rain-soaked Gotham, Pattinson's detective Batman, and a Riddler who actually scares you. This one was made for 4K.",
        url: "https://amzn.to/4yxURmZ",
      },
      {
        title: "Borderlands",
        format: "4K Ultra HD + Blu-ray + Digital",
        cover: "assets/covers/borderlands.jpg",
        pitch: "Cate Blanchett, Jack Black as Claptrap, and pure Pandora chaos. The Claptrap case art alone earns a spot on the shelf.",
        url: "https://amzn.to/3VWZxnM",
      },
      {
        title: "Obsession",
        format: "4K Ultra HD + Blu-ray · Collector's Edition",
        cover: "assets/covers/obsession.jpg",
        pitch: "One wish, one broken willow, and a crush that turns into a curse. Be careful what you wish for.",
        url: "https://amzn.to/4iQPaM2",
      },
      {
        title: "Everything Everywhere All at Once",
        format: "4K Ultra HD + Blu-ray",
        cover: "assets/covers/everything-everywhere.jpg",
        pitch: "Seven Oscars, one googly eye, and infinite universes. A wild, heartfelt must-own in 4K.",
        url: "https://amzn.to/4hpUqUg",
      },
    ],
  },

  /* ---------- FOOTER ---------- */
  // your message at the bottom of the page
  thanks: "🍿 Grabbing your movies through my links helps support the channel, and it costs you nothing extra. Thank you!",

  // tiny fine print. Amazon requires this exact sentence, so keep it.
  disclosure: "As an Amazon Associate I earn from qualifying purchases.",
};
