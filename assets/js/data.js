/* ==========================================================================
   SITE CONTENT — edit this file to add press articles and blog posts.
   No build step: save, re-upload to Netlify, done.
   ========================================================================== */

/* --------------------------------------------------------------------------
   PRESS — add an article by adding one object to this list.

   outlet    Name of the publication
   headline  Article headline
   date      "YYYY-MM-DD", or "YYYY-MM" if you only know the month, or ""
   url       Link to the article
   image     Photo, e.g. "assets/img/press-mayo-news.webp". If "", the card shows
             the outlet's logo on a colour tile instead.
   logo      The outlet's logo, e.g. "assets/img/logo-mayo-news.png" ("" = none yet).
             Square-ish PNG or SVG works best; it sits in a white tile.
   type      "national", "local", "official" or "social". Used by the
             "Show only" options and the "Type" sort.
   rank      Significance: 1 = most important. Used by "Most significant".
   words     Rough article length in words. Used by "Longest".
   copy      true = near-copy of a more reputable article in this list (same
             press release). Sits at the bottom of "Most significant", "Type"
             and the "Show only" views.
             (Numbers marked "est." are estimates: replace with real counts.)
   -------------------------------------------------------------------------- */
window.PRESS = [
  // words: estimate (site blocks reading)
  {
    outlet: "Irish Independent",
    headline: "Mayo students who developed AI-powered exam preparation platform receive national recognition",
    date: "2026-05-15",
    url: "https://www.independent.ie/county/mayo/mayo-students-who-developed-ai-powered-exam-preparation-platform-receive-national-recognition/a/151637166.html",
    image: "assets/img/press-independent-national.webp",
    logo: "assets/img/logo-independent.png",
    type: "national",
    rank: 2, words: 480
  },
  {
    outlet: "Microsoft Source EMEA",
    headline: "Celebrating the next generation of innovators at Microsoft Dream Space",
    date: "2026-04-01",
    url: "https://news.microsoft.com/source/emea/features/celebrating-the-next-generation-of-innovators-at-microsoft-dream-space/",
    image: "assets/img/grademate-microsoft-800.webp",
    logo: "assets/img/logo-microsoft.png",
    type: "national",
    rank: 4, words: 780
  },
  // words: estimate (site blocks reading)
  {
    outlet: "Irish Independent",
    headline: "Meet the Mayo students using AI to change the way English is taught in secondary school",
    date: "2026-03-05",
    url: "https://www.independent.ie/county/mayo/meet-the-mayo-students-using-ai-to-change-the-way-english-is-taught-in-secondary-school/a/139008554.html",
    image: "assets/img/press-independent-english.webp",
    logo: "assets/img/logo-independent.png",
    type: "national",
    rank: 1, words: 1150
  },
  //
  // TODO: post date. words: estimate
  {
    outlet: "@alex.on.ai on Instagram",
    headline: "4 students built an AI app, beating 30,000 competitors",
    date: "2026-05-15",
    url: "https://www.instagram.com/p/DYXGLEZiBwy/",
    image: "assets/img/press-instagram.webp",
    logo: "assets/img/logo-instagram.png",
    type: "social",
    rank: 5, words: 130
  },
  // words: estimate
  {
    outlet: "Alan Dillon TD",
    headline: "Mayo students praised for success at National Student Enterprise Awards",
    date: "2026-05-15",
    url: "https://alandillon.ie/mayo-students-praised-for-success-at-national-student-enterprise-awards/",
    image: "assets/img/press-alandillon.webp",
    logo: "assets/img/logo-alandillon.png",
    type: "official",
    rank: 3, words: 350
  },
  // Headline trimmed (original ends “at sixteen”).
  {
    outlet: "The Mayo News",
    headline: "Meet the Ballina boys who are solving AI’s shortcomings",
    date: "2026-04-11",
    url: "https://www.mayonews.ie/news/local-news/2058016/meet-the-ballina-boys-who-are-solving-ais-shortcomings-at-sixteen.html",
    image: "assets/img/press-mayonews-feature.webp",
    logo: "assets/img/logo-mayonews.png",
    type: "local",
    rank: 8, words: 700
  },
  {
    outlet: "Mayo County Council",
    headline: "National Award for Mayo Students at Enterprise Finals",
    date: "2026-05-14",
    url: "https://www.mayo.ie/news/sep-2026-mayo-awards",
    image: "assets/img/press-mayococo.webp",
    logo: "assets/img/logo-mayococo.png",
    type: "official",
    rank: 7, words: 620
  },
  //
  {
    outlet: "Midwest Radio",
    headline: "Success for St. Muredach’s College in Mullingar",
    date: "2026-05-08",
    url: "https://www.midwestradio.ie/news/success-for-st-muredachs-college-in-mullingar/",
    image: "assets/img/press-midwest.webp",
    logo: "assets/img/logo-midwest.png",
    type: "local",
    rank: 15, words: 60
  },
  // TODO: date. words: estimate (site blocks reading)
  {
    outlet: "The Mayo News",
    headline: "National Award for Mayo students at Enterprise Finals",
    date: "2026-05-16",
    url: "https://www.mayonews.ie/news/local-news/2083461/national-award-for-mayo-students-at-enterprise-finals.html",
    image: "assets/img/press-mayonews-award.webp",
    logo: "assets/img/logo-mayonews.png",
    type: "local",
    rank: 6, words: 620,
    copy: true
  },
  //. words: estimate
  //
  {
    outlet: "Connaught Telegraph",
    headline: "Mayo students praised for success at National Student Enterprise Awards",
    date: "2026-05-16",
    url: "https://www.con-telegraph.ie/2026/05/16/mayo-students-praised-for-success-at-national-student-enterprise-awards/",
    image: "assets/img/press-contelegraph-praised.webp",
    logo: "assets/img/logo-contelegraph.png",
    type: "local",
    rank: 10, words: 230
  },
  //. words: estimate
  {
    outlet: "Connaught Telegraph",
    headline: "Mayo students win county enterprise award with AI grading platform",
    date: "2026-04-10",
    url: "https://www.con-telegraph.ie/2026/04/10/mayo-students-win-county-enterprise-award-with-ai-grading-platform/",
    image: "assets/img/press-contelegraph.webp",
    logo: "assets/img/logo-contelegraph.png",
    type: "local",
    rank: 11, words: 400
  },
  //
  {
    outlet: "HiConnacht",
    headline: "Mayo Students Reach National Student Enterprise Final After County Success",
    date: "2026-03-16",
    url: "https://hiconnacht.ie/national-student-enterprise-final/",
    image: "assets/img/press-hiconnacht-map.webp",
    logo: "assets/img/logo-hiconnacht.png",
    type: "local",
    rank: 12, words: 480,
    copy: true
  },
  //
  {
    outlet: "Connaught Telegraph",
    headline: "Mayo students set for national entrepreneurship final",
    date: "2026-03-16",
    url: "https://www.con-telegraph.ie/2026/03/16/mayo-students-set-for-national-entrepreneurship-final/",
    image: "assets/img/press-contelegraph-final.webp",
    logo: "assets/img/logo-contelegraph.png",
    type: "local",
    rank: 13, words: 390
  },
  //
  {
    outlet: "The Mayo News",
    headline: "Mayo students to represent county at National Student Enterprise finals",
    date: "2026-03-26",
    url: "https://www.mayonews.ie/news/local-news/2039654/mayo-students-to-represent-county-at-national-student-enterprise-finals.html",
    image: "assets/img/press-mayonews-represent.webp",
    logo: "assets/img/logo-mayonews.png",
    type: "local",
    rank: 14, words: 350
  },
  // Original link.. words: estimate
  {
    outlet: "The Mayo News",
    headline: "Ballina students receive national recognition for TY enterprise project",
    date: "2026-05-14",
    url: "https://www.mayonews.ie/news/ballina/ballina-students-receive-national-recognition-for-ty-enterprise-project-8546667",
    image: "assets/img/press-mayonews-national.webp",
    logo: "assets/img/logo-mayonews.png",
    type: "local",
    rank: 9, words: 100
  }
];

/* --------------------------------------------------------------------------
   WRITING — to publish a post:
     1. Duplicate a file in /blog/ (e.g. why-i-started-building-businesses-at-14.html), rename it,
        and write your post inside <div class="article__body">.
     2. Add one object to the top of this list. "file" is the file name.
   The homepage shows the first 2 posts. /blog/ shows all of them.
   -------------------------------------------------------------------------- */
window.POSTS = [
  {
    title: "Why I Started Building Businesses at 14",
    date: "2026-11-15",
    excerpt: "From dropshipping at 14 to the idea that finally stuck in Transition Year, and what I’ve learned along the way.",
    file: "why-i-started-building-businesses-at-14.html"
  }
];

/* --------------------------------------------------------------------------
   LINKEDIN — posts and reposts shown in the Writing section, newest first.
   Text is copied word for word from LinkedIn. To add one: copy an entry to
   the top and fill it in.

   kind       "post" (yours) or "repost"
   author     Who wrote it · headline: their LinkedIn headline
   avatar     Their LinkedIn profile picture link ("" = initials instead)
   date       "YYYY-MM"
   url        Link to the post on LinkedIn
   images     The post's photos, in order: LinkedIn's own image links (right-click
              a photo in the post → Copy image address) or files in
              assets/img/linkedin/. [] = text-only card. 2+ photos get arrows.
   reactions  Likes etc. · comments: comment count
   text       The full post (the card shows the opening lines; "see more" expands it)
   -------------------------------------------------------------------------- */
window.LINKEDIN = [
  {"kind": "repost", "author": "Daniel Hyland", "headline": "15🇮🇪 Student Entrepreneur | Founder of SÓ | Product Development & Business Innovation | Interested in Sports and Entrepreneurship", "avatar": "https://media.licdn.com/dms/image/v2/D4E03AQE1Pw75fYRyGQ/profile-displayphoto-scale_400_400/B4EaFLNpEXH4Ak-/0/1792263230528?e=2147483647&v=beta&t=NIcnkvmrAU2ceUfHrVnyk1j1O59jiCsr0aybF4Hm970", "date": "2026-10", "url": "https://www.linkedin.com/feed/update/urn:li:activity:7517847227441078272/", "reactions": 13, "comments": 3, "images": ["https://media.licdn.com/dms/image/v2/D4E22AQGS36M2o1CfgQ/feedshare-image-high-res/B4EaFRBaq5KAAU-/0/1792360688585?e=2147483647&v=beta&t=6bZ1-MjNYULNqOVuK3hLH8MR8Yonf5Qm0JUCsGCvYOE"], "text": "Yesterday I had the pleasure of attending a networking event by Innovation Ireland and hosted by Sean Daly and Ultan Breslin.\n\nIt was a incredible day meeting insanely talented and inspiring young successful entrepreneurs like Gavin Brennan, Cathal Sweeney and many more. It was so insightful being able to hear their stories and listen to what they had to say.\n\nThrough out the day we learned a lot from the speakers who came in.\n\nFirstly, we had Ger O'Keeffe talking about the viability of a business or idea.\n\nThen Ray Ryan showed us how important mindset is for being successful in business.\n\nFinally Richard Mc Curry helped us improve our sales and pitching skills by getting us to base our pitch from our audience's point of view.", "order": 0},
  {"kind": "post", "author": "Gavin Brennan", "headline": "Founder | SL Microsoft Young Innovator of the Year 2026 | Patch x OpenAI ‘26", "avatar": "https://media.licdn.com/dms/image/v2/D4D03AQFHh3iS7gl1FQ/profile-displayphoto-scale_400_400/B4DZ7IGfEkK8Ak-/0/1781473604980?e=2147483647&v=beta&t=dAdJoqkh1cHPsjcR-KUmtc5WRahYRX_bGLz8xGV9cyM", "date": "2026-09", "url": "https://www.linkedin.com/feed/update/urn:li:ugcPost:7505592430692405248/", "reactions": 56, "comments": 16, "images": ["https://media.licdn.com/dms/image/v2/D4E22AQGdMzlbZsgrrw/feedshare-image-high-res/B4EaCk4cNvJwAY-/0/1789472654542?e=2147483647&v=beta&t=AkI1-_mnWpylSUFnUCF-Um1WzK5-Vn735w8yPIqT8FE", "https://media.licdn.com/dms/image/v2/D4E22AQFfNOsevzWLTQ/feedshare-shrink_800/B4EaCk4d91HMAc-/0/1789472663398?e=2147483647&v=beta&t=0iWGzysUibnGZlS646E_merjNKBGdp3G-z7Cx7MyH4c", "https://media.licdn.com/dms/image/v2/D4E22AQGwVmEyL5FLMA/feedshare-image-high-res/B4EaCk4cklIgAU-/0/1789472656977?e=2147483647&v=beta&t=t4kJ1RGcGn-1e8LJXGOYm2nuMp2P938Ame8LMlZGOXo", "https://media.licdn.com/dms/image/v2/D4E22AQF-xuYjbO2otQ/feedshare-shrink_800/B4EaCk4e.eJwAg-/0/1789472666528?e=2147483647&v=beta&t=dIrCoFnKqIa5rofGZJ5_DQC5pI-XPS1ydcKOqiRXhHU", "https://media.licdn.com/dms/image/v2/D4E22AQHktiDJpGSxmg/feedshare-shrink_800/B4EaCk4g7yKQAc-/0/1789472674903?e=2147483647&v=beta&t=1GdLubyIoCKFR-X9_LnUF9aLrwWDzBXriVspxGwwQvM"], "text": "It was my birthday last week. (Achievements less impressive now 😒)\nThis time last year I was getting up at 6am for my job.\n\nOne day my manager put me on break during a 9-hour shift. The boss came in and told me get up, and that I didn't deserve a break.\n\nThat day I decided I'd never work for someone else again.\n\nI decided to go all in on an idea that I had been thinking about for months...\n\n12 months later, and it's been the best year of my life:\n\n→ Built an AI EdTech startup (re-launching soon so watch this space 👀)\n\n→ Built an AI Legal software at PatchxOpenAI week to help my Dad, Paul Brennan, with contract automation, that is now demoing with solicitors across the country. (Cheers to OpenAI for taking the API cost 😉)\n\n→ Help small local businesses with digital solutions\n\nI work harder now than I did back then. Way harder.\nBut I work how I want to, when I want to and that’s all that matters to me.\n\nI’ve met people at the front of the technology that is about to change the world (or destroy it🫠), I’ve made like-minded friends and I’ve gotten life changing opportunities that I wouldn’t of had if I did give my idea a go.\n\nNow I’m trying to help people like me by setting up a branch of Johnathan Mcphilbin's Innovation Ireland here in Mayo.\n\nI’m 17. I turned down a shift schedule and built things that are mine instead.\n\nIf you’re on the fence about starting something,\nwhat are you actually waiting to feel ready for?\n\n(The AI destroying the world thing is a joke - sort of  😁)", "order": 1},
  {"kind": "repost", "author": "Hubert Kozłowski", "headline": "18 | Immersive Software Engineering @ UL", "avatar": "https://media.licdn.com/dms/image/v2/D4D03AQFDAMGnLEdTmw/profile-displayphoto-scale_400_400/B4DaEH9LQwIgAg-/0/1791134840663?e=2147483647&v=beta&t=jKkDFVv9wlt-XYlwrI3KNcMEiHfnYFKIh2Rs0Tu15zI", "date": "2026-07", "url": "https://www.linkedin.com/feed/update/urn:li:activity:7482154071186018304/", "reactions": 55, "comments": 2, "images": ["https://media.licdn.com/dms/image/v2/D4D22AQFzghAoODk-lg/feedshare-shrink_800/B4DZ9WQJ0rH0Ac-/0/1783858507311?e=2147483647&v=beta&t=F8_KpafbNrVw7ArcxDS67c6x85GF9aiWjK8Zt1jbkx4", "https://media.licdn.com/dms/image/v2/D4D22AQFp3oUdBUr6nA/feedshare-shrink_800/B4DZ9WQKJiJcAc-/0/1783858509415?e=2147483647&v=beta&t=Lbmekj75epHQ5ZUcefPTJHDUtKrdcrnlwaNR4aOetL4", "https://media.licdn.com/dms/image/v2/D4D22AQFH_KpLH7Ze4A/feedshare-image-high-res/B4DZ9WQJJ2KsAU-/0/1783858504885?e=2147483647&v=beta&t=VSj6zQUiRC7AbwNCcr8Zb8GOy5bhQZfY0-qEVg_O7qw", "https://media.licdn.com/dms/image/v2/D4D22AQG1QuW_anfLOg/feedshare-image-high-res/B4DZ9WQIcCGwAU-/0/1783858502371?e=2147483647&v=beta&t=w6Xe5UhkQqfue7uiR0UFg4JwICg5HtwnmclPBt17MN4"], "text": "spent yesterday in Drogheda w/ Give(a)Go helping out at the Codex Community Build Meetup\n\nthe energy at The Mill Enterprise Hub Drogheda was great. no long presentations, just two rooms full of developers, founders, and students with varying levels of experience helping eachother and actually shipping things with ai agents.\n\nhonestly amazing seeing the demos at the end. just shows how fast you can build when you actually sit down and focus without all the noise.\n\nglad I could jump in to mentor and give a helping hand to everyone building!", "order": 2},
  {"kind": "post", "author": "Gavin Brennan", "headline": "Founder | SL Microsoft Young Innovator of the Year 2026 | Patch x OpenAI ‘26", "avatar": "https://media.licdn.com/dms/image/v2/D4D03AQFHh3iS7gl1FQ/profile-displayphoto-scale_400_400/B4DZ7IGfEkK8Ak-/0/1781473604980?e=2147483647&v=beta&t=dAdJoqkh1cHPsjcR-KUmtc5WRahYRX_bGLz8xGV9cyM", "date": "2026-06", "url": "https://www.linkedin.com/feed/update/urn:li:ugcPost:7471598335565533184/", "reactions": 151, "comments": 35, "images": ["https://media.licdn.com/dms/image/v2/D4E22AQEwMgPlINv-XA/feedshare-shrink_800/B4EZ7BzFRNIAAc-/0/1781367854934?e=2147483647&v=beta&t=Pfuyvnmey9aEj6C7R8r7_MDquSeVCpcUDfH-Y6GHt-4", "https://media.licdn.com/dms/image/v2/D4E22AQGEyrwZ2HkGhg/feedshare-image-high-res/B4EZ7BzEWxKEAU-/0/1781367854692?e=2147483647&v=beta&t=4Qmd8_E0TLDrYjEO6dodnQ0GOZCJXqnj4JRE-x8PnJg", "https://media.licdn.com/dms/image/v2/D4E22AQFuz9dfZn-BBQ/feedshare-image-high-res/B4EZ7BzEYYHoAU-/0/1781367854340?e=2147483647&v=beta&t=1iVrmqwIdo1p5vaFR7fHNsBxkApj0g_o0V_YqlvZrNU", "https://media.licdn.com/dms/image/v2/D4E22AQHunACD3oHKxA/feedshare-image-high-res/B4EZ7BzEYJJMAU-/0/1781367852802?e=2147483647&v=beta&t=W0fMnW6IKQF1-dR6rdOyM1kWWCpg9cPvtswnLq0lxrU"], "text": "I’m 16 and I pitched in front of Emmanuel Marill, the man in charge of OpenAI for the whole of Europe in Dogpatch Labs. 9 months ago I didn’t know what a startup was.\n\nThis week at Patch x OpenAI Young Builders Week, I had the opportunity to build Kero, an AI-powered legal software platform, from idea to prototype in just a few days before showcasing it to OpenAI and industry leaders.\n\nWhat I’ll remember most though isn’t the pitch. It’s the people.\n\nThe conversations in between sessions. Seeing what everyone else was building. Sharing ideas, getting feedback and learning from them. These are the types of rooms I’ve always wanted to be in.\n\nFor most of the week, the days started at 7am and often didn’t end until 4am. Up having late night coding sessions. Running on three hours of sleep probably wasn’t ideal, but honestly, I wouldn’t have had it any other way.\n\nA special mention has to go to Pavit Gogia and his Roblox tournament, which somehow became one of the most competitive events of the week.\n\nMore than anything, this week reminded me that there are doors out there that you don’t even know exist until someone opens one for you. Dr Aghogho Okpara’s speech this week on seizing opportunities really resonated with me because of this. Nine months ago, I couldn’t have imagined being here. If you had told me then that I’d be building software with some of the most ambitious young people in Ireland and pitching to the head of OpenAI in Europe, I wouldn’t have believed you.\n\nA huge thank you to Lucy Daly, the Patch team, OpenAI, the mentors, engineers and everyone involved in making the week possible.\n\nExcited for what’s next.\n\nEve Kennedy Isabelle Davis Adam Bell Aideen Derwin Dana Carney Chidubem Uzoukwu Ultan Breslin Sean Daly Jack Cannon Louie Proctor  Cristian Rotariu Swasti Sahoo Cathal Sweeney", "order": 3},
  {"kind": "repost", "author": "Emmanuel Marill", "headline": "Managing Director Europe, Middle East & Africa, OpenAI", "avatar": "", "date": "2026-06", "url": "https://www.linkedin.com/feed/update/urn:li:activity:7471313435784495105/", "reactions": 340, "comments": 6, "images": ["https://media.licdn.com/dms/image/v2/D4E22AQFd7RJwhhX-9w/feedshare-image-high-res/B4EZ68wSmhKgAU-/0/1781283236568?e=2147483647&v=beta&t=pl4mmaKgoEHz2p4qzfrOiFODOsz8-Qa2BUcgTJZds3c"], "text": "This week, I had the chance to visit the Patch x OpenAI showcase at  Dogpatch Labs and spend time with some of Ireland’s most impressive young builders.\n\nWhat stood out wasn't just their technical ability. It was their curiosity, ambition, and willingness to tackle meaningful problems with AI.\n\nAcross the showcase, students demonstrated projects spanning everything from science and health to sports and entrepreneurship. They weren't building slide decks or theoretical concepts - they were shipping working prototypes, testing ideas and learning through iteration.\n\nThis is exactly what excites me about the future of AI: a democratising tool that enables more people to create, experiment and solve problems that matter.\n\nThe team at Patch has built something special - a community that identifies exceptional young talent and gives them the confidence, support, and environment to build. Their focus on responsibility, creativity, and real-world impact closely mirrors the values we believe are essential as AI becomes more capable and accessible.\n\nA huge thank you to special guest Lord Mayor Ray McAdam, Lucy Daly and the entire Patch team, mentors, educators, and all the students who shared their work and their vision for the future.\n\nThe next generation of builders is already here. They're thoughtful, ambitious and moving remarkably fast.\n\nI'm excited to see what they create next. Derek Nolan Emma Redmond Tom Duff Gordon Darren Connolly", "order": 4},
  {"kind": "repost", "author": "Liam Kenny", "headline": "Innovation Programmes Manager, Iarnród Éireann Irish Rail/ Board Member National Rehabilitation Hospital Foundation", "avatar": "https://media.licdn.com/dms/image/v2/D4E03AQG65Es9BvMmBg/profile-displayphoto-shrink_400_400/B4EZV8VY_qHMAg-/0/1741547737467?e=2147483647&v=beta&t=Lfq77pF9I64VNRkwhYu44OGaHpEvbCUikWLkYRo8u40", "date": "2026-06", "url": "https://www.linkedin.com/feed/update/urn:li:activity:7471313421314146305/", "reactions": 37, "comments": 0, "images": ["https://media.licdn.com/dms/image/v2/D4D22AQF5iulEGx9kXw/feedshare-shrink_1280/B4DZ68Mc3GI8AM-/0/1781273841389?e=2147483647&v=beta&t=qpqT6pV5N2u4UINB97E_o0l6DUEcsK6PBQ7rzwwFTjQ", "https://media.licdn.com/dms/image/v2/D4D22AQGaA4s8yVaCAw/feedshare-image-high-res/B4DZ68MczbIsAU-/0/1781273841096?e=2147483647&v=beta&t=kO9OtNwZM4pyRr0kmb-Sdym74CMhUvOckqzwj67SmPY", "https://media.licdn.com/dms/image/v2/D4D22AQHNwjEWEkTAPw/feedshare-image-high-res/B4DZ68Mc10IYAU-/0/1781273841248?e=2147483647&v=beta&t=rdvDPiJwWVBl6eLqvj77LNSxQsCzNRABEUbwzvgufZM", "https://media.licdn.com/dms/image/v2/D4D22AQGRARWCd7-DuQ/feedshare-shrink_1280/B4DZ68Mc0GGwAM-/0/1781273841122?e=2147483647&v=beta&t=jBfJtcZkCVeTJhHZcnXsVsosF2WKJI_NqzDQMsja09A", "https://media.licdn.com/dms/image/v2/D4D22AQHIwfMAY_cykw/feedshare-image-high-res/B4DZ68Mc2dI0AU-/0/1781273841304?e=2147483647&v=beta&t=l6MqfOTN5GJWZOTsKC-hO0w1lJlZsW4r5mMNR_dsqzg"], "text": "The future of technology in Ireland is bright\n\nI was delighted to attend today's Patch x Open AI Young Builders Week Showcase Day at Dogpatch Labs. The Showcase is a hands-on sprint for talented young technologists to develop and demo their AI projects.\n\nI had to keep reminding myself that presenters were 16 and 17 years of age. Well done to all 24 presenters on their highly engaging presentations, delivered with enthusiasm and confidence.\n\nThere were great words of encouragement and great advice from @Ray McAdam, Lord Mayor of Dublin and @Emmanuel Marill, Head of Open AI EMEA, to be ambitious, not to be afraid of failure, failure and then success are part of the cycle of innovation.\n\nKeep innovating.\n\nWell done to the entire Patch team on a great event.\n#innovation #patch #DogpatchLabs #OpenAI", "order": 5},
  {"kind": "repost", "author": "Patch", "headline": "3,797 followers", "avatar": "https://media.licdn.com/dms/image/v2/C4E0BAQETTDezq6Lxog/company-logo_100_100/company-logo_100_100/0/1630643737436?e=2147483647&v=beta&t=sj-MLmLXCKMoHsFZ-di1PpJnlxTDjNTrztzDZ8oXkVM", "date": "2026-06", "url": "https://www.linkedin.com/feed/update/urn:li:activity:7470058014033645568/", "reactions": 84, "comments": 2, "images": ["https://media.licdn.com/dms/image/v2/D4D22AQFyrcQORGKjNw/feedshare-shrink_800/B4DZ6ryjOiG4Ac-/0/1780998616476?e=2147483647&v=beta&t=IS565C7uaqmvg9kQUKegGevmL-s56UVRhZ5INmwevYk", "https://media.licdn.com/dms/image/v2/D4D22AQHc-_U9bmFkcQ/feedshare-image-high-res/B4DZ6ryjJQJsAU-/0/1780998616179?e=2147483647&v=beta&t=1GlIygt4WpyX5jWY0wDmcWDPz9M8coN263mMNkJ5utk", "https://media.licdn.com/dms/image/v2/D4D22AQH4yHMw9DSaNg/feedshare-image-high-res/B4DZ6ryjIxIYAU-/0/1780998616214?e=2147483647&v=beta&t=1W5sI6yLCzRZuse6-IZ1lJsrn-FHCFyiOQPHSukhPrw"], "text": "Yesterday we kicked off Patch × OpenAI Young Builders Week with an incredible session from Dr. Aghogho Okpara : medical doctor, founder of Achieve with Aghogho (AWA), content creator, and Forbes 30 Under 30 honouree.\n\nAghogho spoke about communicating your ideas with confidence, making the most of opportunities, and using your time intentionally to achieve ambitious goals. It was the perfect way to start the week as participants begin building projects that tackle problems they care deeply about using AI.\n\nIn the afternoon, we got hands-on with OpenAI tools and modern development workflows. They learned how to use Codex and ship their own personal websites. The results ranged from golf and racing games to terminal-inspired portfolios and colourful interactive experiences.\n\nThis week is all about going from idea to prototype, learning how to use AI as a co-builder, and shipping real projects fast.\n\nCome along this Friday and see what they've built 👇", "order": 6},
  {"kind": "post", "author": "Gavin Brennan", "headline": "Founder | SL Microsoft Young Innovator of the Year 2026 | Patch x OpenAI ‘26", "avatar": "https://media.licdn.com/dms/image/v2/D4D03AQFHh3iS7gl1FQ/profile-displayphoto-scale_400_400/B4DZ7IGfEkK8Ak-/0/1781473604980?e=2147483647&v=beta&t=dAdJoqkh1cHPsjcR-KUmtc5WRahYRX_bGLz8xGV9cyM", "date": "2026-06", "url": "https://www.linkedin.com/feed/update/urn:li:ugcPost:7469676586536087552/", "reactions": 18, "comments": 4, "images": ["https://media.licdn.com/dms/image/v2/D4D1FAQGcWqr8OtlERA/feedshare-document-cover-images_480/B4DZ5ki0YqIMBI-/0/1779803314077?e=2147483647&v=beta&t=NfDJSBMZdB-QkgXreghhz-tyBd_54wdY35mFkB5WlrE", "https://media.licdn.com/dms/image/v2/D4D1FAQGcWqr8OtlERA/feedshare-document-cover-images_480/B4DZ5ki0YqIMBI-/1/1779803314077?e=2147483647&v=beta&t=V7yW2vihVRslzMl7vQ-AHbq_zFO5xoZcGwoOS4M4hiA", "https://media.licdn.com/dms/image/v2/D4D1FAQGcWqr8OtlERA/feedshare-document-cover-images_480/B4DZ5ki0YqIMBI-/2/1779803314077?e=2147483647&v=beta&t=CDTF9v7Hvl7dOKIdOxDqKLXfscgAhAcsVEMLVAu-IYU"], "text": "Delighted to have been invited to take part in Patch x OpenAI Young builders week.\n\nExcited for the week ahead!", "order": 7},
  {"kind": "repost", "author": "Alan Brosnan", "headline": "Founder || MTMN || building the systems no one else can", "avatar": "https://media.licdn.com/dms/image/v2/D5603AQHH-r49dmTILA/profile-displayphoto-scale_400_400/B56Z77SR0ILAAk-/0/1782332335626?e=2147483647&v=beta&t=6kP3tSLdVh1gNFKrxvMeLwEMZrLAvqTNuhvBICS7xac", "date": "2026-06", "url": "https://www.linkedin.com/feed/update/urn:li:activity:7469127253008879616/", "reactions": 129, "comments": 24, "images": ["https://media.licdn.com/dms/image/v2/D4D22AQFH8MVXzAkKgg/feedshare-shrink_1280/B4DZ6dUcP9GwAM-/0/1780755842288?e=2147483647&v=beta&t=x9mS0WprRFe0G7CtgAMTtaF62y-i31npsTG2S6B0pmI"], "text": "Two Irish 🇮🇪 founders, 17 and 18 .\nSomeone asked us straight out: \"How do you expect anyone to take you seriously as teenagers?\"\n\nFair question. We don't have the grey hair, the decades of \"experience,\" or the corner office.\nWhat we have is output.\nWe build websites most agencies would take three months to deliver, and we do it in weeks, without dropping an ounce of quality. Then we go deeper: the digital infrastructure underneath, the systems that make a business run leaner and faster.\n\nThat's the part people don't expect. We don't just make it look good, we make the whole operation move quicker.\nWe're not asking anyone to take a chance on our age. We're asking them to look at what we build, and how fast we build it.\nThe work speaks for itself. It always will.\n\nMTMN - We Move The Needle.", "order": 8},
  {"kind": "post", "author": "Gavin Brennan", "headline": "Founder | SL Microsoft Young Innovator of the Year 2026 | Patch x OpenAI ‘26", "avatar": "https://media.licdn.com/dms/image/v2/D4D03AQFHh3iS7gl1FQ/profile-displayphoto-scale_400_400/B4DZ7IGfEkK8Ak-/0/1781473604980?e=2147483647&v=beta&t=dAdJoqkh1cHPsjcR-KUmtc5WRahYRX_bGLz8xGV9cyM", "date": "2026-06", "url": "https://www.linkedin.com/feed/update/urn:li:ugcPost:7467878255857913856/", "reactions": 98, "comments": 16, "images": ["https://media.licdn.com/dms/image/v2/D4E22AQGOiCUBEy-mdQ/feedshare-shrink_1280/B4EZ6M7srEK0AQ-/0/1780480920643?e=2147483647&v=beta&t=Ehp0omgYCjH0RBmQu9d_PD52ut6R92V3mt6g_fODFYk", "https://media.licdn.com/dms/image/v2/D4E22AQFNvyOKqbQnKg/feedshare-image-high-res/B4EZ6M7s1OKsAY-/0/1780480921238?e=2147483647&v=beta&t=tusYg9lxy1RnWumtN9AaZkycADCG1GowgT82saxxNaY", "https://media.licdn.com/dms/image/v2/D4E22AQHk5gOwEqOo7w/feedshare-image-high-res/B4EZ6M7s1NH4AU-/0/1780480921317?e=2147483647&v=beta&t=0YUS07zAR9kunj_qm7WFf5WVJde9m6N0e9O03ulVZpo"], "text": "The 5am train was worth it.\n\nVisited the lads’ in ACMR’s office in Dublin yesterday and wow.\n\nSafe to say it puts working from my room in Mayo to shame.\n\nFinally got to meet the wonderfully eccentric Mac OBrien in person, which was every bit as entertaining as expected. (Learnt that the odd power nap can be very beneficial)\n\nHad 5 Celsius thanks to Ryszard Mazur’s emergency stockpile. I’d never tried Celsius before, but I think I’m officially getting indoctrinated into REAL startup culture now.\n\nThe biggest takeaway wasn’t the office though. It was seeing how the lads operate up close.\n\nI watched Alex Shields book 4 calls with potential clients in about 10 minutes the day before his Leaving Cert started. No overthinking, no hesitation. It was just relentless execution.\n\nThe pace didn’t slow down all day. Calls, follow-ups, outreach, problem-solving. Everyone was moving with purpose.\n\nIt’s easy to see content online and assume success happens through a few big moments. Spending a day there reminded me that it’s usually the opposite. It’s the hundreds of small actions, repeated every day, that compound into something meaningful.\n\nCheers to Callum King for proving that startup founders do, in fact, exist west of the Shannon.\n\nLeft with a notebook full of ideas and a caffeine addiction I didn’t have that morning.\n\n(At one point I wasn’t sure whether the shaking was from excitement or the fifth Celsius.)", "order": 9},
  {"kind": "repost", "author": "GradeMate", "headline": "65 followers", "avatar": "https://media.licdn.com/dms/image/v2/D4E0BAQE66KT0U3TA2Q/company-logo_100_100/B4EZ6G9HECHoAI-/0/1780380627463/grademate_logo?e=2147483647&v=beta&t=s7PJyZpAdYIvPzNWQdiJbJoKpkqruGKJ60e1jqsWKks", "date": "2026-06", "url": "https://www.linkedin.com/feed/update/urn:li:activity:7467648022596988928/", "reactions": 3, "comments": 0, "images": [], "text": "Giving Back to the Planet: GradeMate's 1% Carbon Commitment\n\nAt GradeMate, we believe that building with AI comes with a responsibility to the world around us. AI-powered tools are transformative, but they're also energy-intensive, and we think it's only right to be honest about that footprint and do something meaningful about it. That's why we've committed to contributing 1% of all revenue to carbon removal through Stripe Climate, ensuring that every euro of growth also contributes to a healthier planet.\n\nBut we didn't want to just break even.\n\nFrom the outset, GradeMate's goal has been to go further than neutrality. It's to become actively carbon positive. Through Stripe Climate our contributions are directed toward a portfolio of the most promising carbon removal technologies available, from direct air capture to bio-oil sequestration and enhanced weathering.\n\nThese aren't offsets in the traditional sense. They're permanent, measurable carbon removal projects that take carbon out of the atmosphere for good, removing more than our AI operations produce.\n\nWe think of this not as a cost of doing business, but as a core part of what it means to build responsibly. Every invoice paid, every subscription renewed, every contract signed automatically triggers our Stripe Climate contribution.\n\nGradeMate's customers aren't just getting a great product. They're part of a loop that actively repairs the atmosphere. As we grow, our contribution grows with us, meaning our positive impact scales in lockstep with our ambitions.\n\nWe're proud to partner with Stripe Climate and to be transparent about this work. Because accountability isn't just good ethics. It's the only way this kind of commitment actually means something.", "order": 10},
  {"kind": "post", "author": "Gavin Brennan", "headline": "Founder | SL Microsoft Young Innovator of the Year 2026 | Patch x OpenAI ‘26", "avatar": "https://media.licdn.com/dms/image/v2/D4D03AQFHh3iS7gl1FQ/profile-displayphoto-scale_400_400/B4DZ7IGfEkK8Ak-/0/1781473604980?e=2147483647&v=beta&t=dAdJoqkh1cHPsjcR-KUmtc5WRahYRX_bGLz8xGV9cyM", "date": "2026-05", "url": "https://www.linkedin.com/feed/update/urn:li:ugcPost:7458495362928930816/", "reactions": 52, "comments": 11, "images": ["https://media.licdn.com/dms/image/v2/D4E22AQH4iRabY-EELg/feedshare-shrink_800/B4EZ4HmAFtJEAc-/0/1778243863399?e=2147483647&v=beta&t=cK2Qy-W1u33YuMoJ8J1p2hsEQqQJGIiihBBzU9bj40c", "https://media.licdn.com/dms/image/v2/D4E22AQH2ubrOpVAt1Q/feedshare-image-high-res/B4EZ4HmAigGkAY-/0/1778243865138?e=2147483647&v=beta&t=OXw0HDE-0XE-GpYqzCUpsgQL37gZrumWKijekQJ8tik", "https://media.licdn.com/dms/image/v2/D4E22AQGMNgX52KFwYw/feedshare-shrink_800/B4EZ4Hl_tPHYAc-/0/1778243861677?e=2147483647&v=beta&t=y_soUNPlkoQqGBAVs6gw-S6E2TUeHj2p4k992TqumO8"], "text": "3rd in Ireland out of over 30,000+ competitors.\n\nTop 0.01%.\n\nFirst team in Muredach’s history to place in the National Final.\n\nNot bad, huh?\n\nCongrats to our friends Rory O’Leary\nBill Palmer Benjamin Norton and Conor O Leary in Crius AI who grabbed 2nd. It was great to compete with ye in this competition and the Microsoft Young Innovator.", "order": 11},
  {"kind": "repost", "author": "David Dwane", "headline": "Chair of Ballina Credit Union; Director at Moy Valley Resources IRD (North Mayo-West Sligo CLG); Teacher, David Dwane Music; Western People Ballina Notes writer; ex-Recording Studio owner, Ballina.", "avatar": "https://media.licdn.com/dms/image/v2/D4E03AQFskLwm48Jnlw/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1680976499113?e=2147483647&v=beta&t=7LlBFG0ixm7WUfAmDX2fQSyAv0f_0y0bleYo2RKMSdg", "date": "2026-04", "url": "https://www.linkedin.com/feed/update/urn:li:activity:7442220062071181312/", "reactions": 25, "comments": 1, "images": ["https://media.licdn.com/dms/image/v2/D4E22AQH6H9d5Ryaahg/feedshare-shrink_800/B4EZ0SSTlnHUAc-/0/1774128282627?e=2147483647&v=beta&t=p65VWCC1gXKYJwsI77IMipoiblKFGX6LTuMmVfTTqqQ"], "text": "Businesses, entrepreneurs and remote workers came together in Ballina this week for an Ideas Over Coffee session focused on shaping future business supports.\nThis pilot initiative, delivered by Connected Hubs / Western Development Commission, and Local Enterprise Office Mayo, in collaboration with IQ Ballina, Moy Valley Resources IRD and Ballina Chamber, creates a space for open, conversation-led discussion, not presentations.\nParticipants set the agenda, share real challenges and help shape the supports they will later access themselves.\nKey themes from the IQ Ballina session included digitisation and AI, navigating funding programmes, and the importance of practical guidance and local networking.\nThe discussion also highlighted wider challenges around transport, skills development, recruitment and the role of hubs in supporting business growth.\nEngagement was strong, reinforcing the value of a bottom-up approach to designing relevant and responsive supports.\nInsights from Ballina – alongside other sessions in the pilot – will directly inform future mentoring, training and management development programmes.\nPictured are front row (L–R): John Magee (LEO Mayo), Gavin Brennan (GradeMate), Jacqueline Kinsella (Manager, IQ Ballina), Stephen Carolan (Connected Hubs/Western Development Commission), Hugh Rouse (Rouse Insurance).\nBack row (L–R): Liam Horan (Connected Hubs/Western Development Commission), Nicola Kennedy (LEO Mayo), Maria Padden (CEO, Ballina Credit Union), Pauline Leonard (Connected Hubs/Western Development Commission), David Dwane (Chair Moy Valley Resources and Ballina Credit Union).\n#ballinabusiness #IdeasOverCoffee #SmallBusiness #Entrepreneurship #RegionalDevelopment\nGradeMate Hugh Rouse Moy Valley Resources IRD Ballina Credit Union Aidan Gaughan", "order": 12},
  {"kind": "post", "author": "Gavin Brennan", "headline": "Founder | SL Microsoft Young Innovator of the Year 2026 | Patch x OpenAI ‘26", "avatar": "https://media.licdn.com/dms/image/v2/D4D03AQFHh3iS7gl1FQ/profile-displayphoto-scale_400_400/B4DZ7IGfEkK8Ak-/0/1781473604980?e=2147483647&v=beta&t=dAdJoqkh1cHPsjcR-KUmtc5WRahYRX_bGLz8xGV9cyM", "date": "2026-03", "url": "https://www.linkedin.com/feed/update/urn:li:ugcPost:7437505756150771712/", "reactions": 30, "comments": 2, "images": ["https://media.licdn.com/dms/image/v2/D5622AQFjOz964BzrGA/feedshare-image-high-res/B56ZzdRL6MHcA8-/0/1773238796188?e=2147483647&v=beta&t=QHQSrYDEknju1vwdIJqyOuu7aSjPXgfRjse5Q3rTdcU", "https://media.licdn.com/dms/image/v2/D5622AQGT5Os6TdZn6g/feedshare-image-high-res/B56ZzdRLNaIYAY-/0/1773238793374?e=2147483647&v=beta&t=kt0mEvVSCUO7-Kgj-DssL2ILXHButnYfRQFaEOBZIZs", "https://media.licdn.com/dms/image/v2/D5622AQGC7okonjRbpQ/feedshare-shrink_1280/B56ZzdRLMEHoAM-/0/1773238793222?e=2147483647&v=beta&t=-7kfZpcjjaz5CLrBImwRBOyaOrsVrVXE3lb-6UHZA6Y", "https://media.licdn.com/dms/image/v2/D5622AQGaaVLu0h43bQ/feedshare-shrink_1280/B56ZzdRK86HMAQ-/0/1773238792252?e=2147483647&v=beta&t=4ho-OqJ1cM66txBeRJjBFseqBJ7gt7XUQWebWEY21pY", "https://media.licdn.com/dms/image/v2/D5622AQGHE6mitCzcrA/feedshare-image-high-res/B56ZzdRLFqHUAU-/0/1773238792808?e=2147483647&v=beta&t=dtIDzy6HlOBF1z2W7si05_VX3IhFB94IZGsUNCP84Pc"], "text": "For anyone who wasn’t able to access the Irish Independent article due to the paywall, we’ve attached it here below.\n\nWe’re very grateful to the Irish Independent for the coverage and for highlighting the journey of GradeMate so far.\n\nThanks again to everyone for the continued support.", "order": 13},
  {"kind": "post", "author": "Gavin Brennan", "headline": "Founder | SL Microsoft Young Innovator of the Year 2026 | Patch x OpenAI ‘26", "avatar": "https://media.licdn.com/dms/image/v2/D4D03AQFHh3iS7gl1FQ/profile-displayphoto-scale_400_400/B4DZ7IGfEkK8Ak-/0/1781473604980?e=2147483647&v=beta&t=dAdJoqkh1cHPsjcR-KUmtc5WRahYRX_bGLz8xGV9cyM", "date": "2026-03", "url": "https://www.linkedin.com/feed/update/urn:li:ugcPost:7435634217859956736/", "reactions": 44, "comments": 10, "images": ["https://media.licdn.com/dms/image/v2/D4E22AQEzP1_ownywPw/feedshare-shrink_800/B4EZzCjWy4JEAg-/0/1772790574710?e=2147483647&v=beta&t=z6dSrh7qRzx2pf9UOpP5PpvLQmQ1aB65SFbMW5RE3g4", "https://media.licdn.com/dms/image/v2/D4E22AQEfpKMcXB4CQA/feedshare-image-high-res/B4EZzCjYwTHgAU-/0/1772790586151?e=2147483647&v=beta&t=pX-efBZ1rSONGngd7SuBLvSqCeCyAi3n7yKMFNQ9msI", "https://media.licdn.com/dms/image/v2/D4E22AQG8U_NtkUPzZg/feedshare-shrink_800/B4EZzCjVWzHMAk-/0/1772790568925?e=2147483647&v=beta&t=F_5O0Tne93YAG_DM9wuWa22wHqEfWUdN-zYRAqvWIIQ", "https://media.licdn.com/dms/image/v2/D4E22AQEoXaOXB4Xj2g/feedshare-image-high-res/B4EZzCjUhPIUAU-/0/1772790565273?e=2147483647&v=beta&t=BTuEUU-ioVWDR7IKpFNES7EX4shU8yExy08DfSwogTk", "https://media.licdn.com/dms/image/v2/D4E22AQH3Ea6a_MrksA/feedshare-shrink_1280/B4EZzCjVHlIMAc-/0/1772790567810?e=2147483647&v=beta&t=5XSwQwr535nLEk5FLg_O6IkDKsBU7GvMBNJjcNZZfoM"], "text": "Wow — where to begin?\n\nWhat started as just an idea back in September has turned into an incredible journey over the past few weeks.\n\nWe were successfully nominated for the Microsoft Young Innovators Award, had the opportunity to speak with Tommy Marren on Midwest Radio, and were featured in the Irish Independent. We also had the chance to pitch to Microsoft, and have since secured another pitch with another billion-dollar company. Unfortunately we’ve had to sign NDAs, so we can’t share details on that just yet.\n\nOn top of that, we were delighted to win the Mayo Student Enterprise Competition and will now be representing Mayo at the National Finals in May. We’ve also smashed our targets for February with over 100 sign-ups.\n\nThere’s probably more we’re forgetting because so much has happened in such a short space of time. We’re incredibly grateful for all the support and opportunities so far, and we’re excited for what’s still to come.\n\nThank you all.", "order": 14},
  {"kind": "post", "author": "Gavin Brennan", "headline": "Founder | SL Microsoft Young Innovator of the Year 2026 | Patch x OpenAI ‘26", "avatar": "https://media.licdn.com/dms/image/v2/D4D03AQFHh3iS7gl1FQ/profile-displayphoto-scale_400_400/B4DZ7IGfEkK8Ak-/0/1781473604980?e=2147483647&v=beta&t=dAdJoqkh1cHPsjcR-KUmtc5WRahYRX_bGLz8xGV9cyM", "date": "2026-03", "url": "https://www.linkedin.com/feed/update/urn:li:share:7432048424054689792/", "reactions": 27, "comments": 6, "images": ["https://media.licdn.com/dms/image/v2/D4E22AQF3CPiLH1-Gdg/feedshare-shrink_800/B4EZyPwqPDI4Ag-/0/1771938424757?e=2147483647&v=beta&t=26BEG20DkgbskESmQnIKPJjtejt12VbKk2wg6Q3VTIo"], "text": "Thanks very much to Tommy Marren in Midwest Radio for having my team and I in on Friday last for what was a very successful interview. We were very glad to discuss our project, our shortlisting for the Microsoft SEP Young Innovators award, the impact AI is having on education and many other interesting topics with him. Hopefully the first of many media days!", "order": 15}
];
window.LINKEDIN_PROFILE = "https://www.linkedin.com/in/gavinbrennanfounder";

/* --------------------------------------------------------------------------
   PHONE — stored scrambled so it never appears as plain text in the source.
   To change the number, open the site, open the browser console and run:
       encodePhone("+353 87 000 0000")
   then paste the result below.
   -------------------------------------------------------------------------- */
window.PHONE_PARTS = ["NDMxNSAyMTcg", "NzggMzUzKw=="];
