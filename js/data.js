// =============================================
//  GYM WEBSITE DATA — All Exercises & Schedules
// =============================================

const GYM_DATA = {

  // ==================== SCHEDULES ====================
  schedules: {
    beginner: [
      {
        day: "MON",
        focus: "Chest & Triceps",
        emoji: "🏋️",
        rest: false,
        exercises: ["Bench Press", "Dumbbell Flyes", "Push-ups", "Tricep Pushdown"]
      },
      {
        day: "TUE",
        focus: "Back & Biceps",
        emoji: "💪",
        rest: false,
        exercises: ["Lat Pulldown", "Seated Row", "Dumbbell Curl", "Hammer Curl"]
      },
      {
        day: "WED",
        focus: "Rest Day",
        emoji: "😴",
        rest: true,
        exercises: ["Light stretching", "Walk 20-30 min"]
      },
      {
        day: "THU",
        focus: "Shoulders",
        emoji: "🔥",
        rest: false,
        exercises: ["Dumbbell Press", "Lateral Raise", "Front Raise", "Face Pull"]
      },
      {
        day: "FRI",
        focus: "Legs",
        emoji: "🦵",
        rest: false,
        exercises: ["Squats", "Leg Press", "Leg Extension", "Calf Raises"]
      },
      {
        day: "SAT",
        focus: "Abs & Cardio",
        emoji: "⚡",
        rest: false,
        exercises: ["Plank", "Crunches", "Leg Raises", "20 min Treadmill"]
      },
      {
        day: "SUN",
        focus: "Full Rest",
        emoji: "🌟",
        rest: true,
        exercises: ["Recovery", "Good sleep", "Eat well"]
      }
    ],
    intermediate: [
      {
        day: "MON",
        focus: "Chest (Push)",
        emoji: "💥",
        rest: false,
        exercises: ["Barbell Bench", "Incline DB Press", "Cable Flyes", "Dips", "Push-ups"]
      },
      {
        day: "TUE",
        focus: "Back (Pull)",
        emoji: "💪",
        rest: false,
        exercises: ["Deadlifts", "Pull-ups", "T-Bar Row", "Cable Row", "Face Pull"]
      },
      {
        day: "WED",
        focus: "Legs",
        emoji: "🦵",
        rest: false,
        exercises: ["Barbell Squat", "Romanian DL", "Leg Curl", "Leg Extension", "Calf Raises"]
      },
      {
        day: "THU",
        focus: "Rest / Light",
        emoji: "😴",
        rest: true,
        exercises: ["Stretching", "Foam Rolling", "15 min Walk"]
      },
      {
        day: "FRI",
        focus: "Shoulders + Arms",
        emoji: "🔥",
        rest: false,
        exercises: ["OHP", "Arnold Press", "Lateral Raise", "Barbell Curl", "Skull Crushers"]
      },
      {
        day: "SAT",
        focus: "Full Body + Core",
        emoji: "⚡",
        rest: false,
        exercises: ["Deadlift", "Push Press", "Pull-ups", "Plank", "Russian Twist"]
      },
      {
        day: "SUN",
        focus: "Full Rest",
        emoji: "🌟",
        rest: true,
        exercises: ["Recovery", "Meal prep", "Sleep 8hrs"]
      }
    ],
    advanced: [
      {
        day: "MON",
        focus: "Heavy Chest",
        emoji: "💥",
        rest: false,
        exercises: ["Flat Bench 5×5", "Incline Bench", "Cable Flyes", "Weighted Dips", "Machine Press"]
      },
      {
        day: "TUE",
        focus: "Heavy Back",
        emoji: "💪",
        rest: false,
        exercises: ["Deadlift 5×3", "Weighted Pull-ups", "Barbell Row", "Chest-Supported Row", "Shrugs"]
      },
      {
        day: "WED",
        focus: "Shoulders",
        emoji: "🔥",
        rest: false,
        exercises: ["OHP 5×5", "Arnold Press", "Rear Delt Fly", "Upright Row", "Lateral Raise Drop Set"]
      },
      {
        day: "THU",
        focus: "Heavy Legs",
        emoji: "🦵",
        rest: false,
        exercises: ["Barbell Squat 5×5", "Front Squat", "Leg Press", "Romanian DL", "Bulgarian Split Squat"]
      },
      {
        day: "FRI",
        focus: "Arms + Core",
        emoji: "⚡",
        rest: false,
        exercises: ["Barbell Curl 4×6", "Skull Crushers", "Preacher Curl", "Tricep Dips", "Weighted Planks"]
      },
      {
        day: "SAT",
        focus: "Cardio + Weak Points",
        emoji: "🏃",
        rest: false,
        exercises: ["HIIT 20 min", "Weak Muscle Focus", "Mobility Work", "Foam Rolling"]
      },
      {
        day: "SUN",
        focus: "FULL REST",
        emoji: "🌟",
        rest: true,
        exercises: ["Sleep 8-9 hrs", "High protein meal", "No training"]
      }
    ]
  },

  // ==================== EXERCISES ====================
  exercises: [
    // CHEST
    {
      id: 1,
      name: "Bench Press",
      muscle: "chest",
      level: "beginner",
      sets: "4",
      reps: "8-12",
      rest: "90 sec",
      equipment: "Barbell, Bench",
      img: "chest",
      videoId: "VmB1G1K7v94",
      shortDesc: "Chest ka sabse best compound exercise. Pura chest, tricep aur shoulders kaam karte hain.",
      desc: "Bench Press ek classic compound movement hai jo chest, triceps, aur anterior deltoids ko target karta hai. Ye beginner se advanced sab ke liye best exercise hai.",
      steps: [
        "Bench par lait jao, feet firmly floor par rakho",
        "Barbell ko shoulder-width grip se pakdo",
        "Bar ko chest tak neeche laao, elbows 45 degree angle pe",
        "Puri taaqat se bar ko upar push karo",
        "Arms ko lock na karo, movement smooth rakho",
        "Breathe in neeche aate hue, breathe out upar push karte hue"
      ],
      tips: "Back ko arch mat karo, chest squeeze karo top par"
    },
    {
      id: 2,
      name: "Incline Dumbbell Press",
      muscle: "chest",
      level: "beginner",
      sets: "3",
      reps: "10-12",
      rest: "75 sec",
      equipment: "Dumbbells, Incline Bench",
      img: "chest",
      videoId: "8iPEnn-ltC8",
      shortDesc: "Upper chest develop karne ke liye best exercise. Incline angle upper pecs ko target karta hai.",
      desc: "Incline Dumbbell Press upper chest ko develop karta hai. Flat bench se easier hai aur range of motion bhi zyada hoti hai.",
      steps: [
        "Bench ko 30-45 degree angle par set karo",
        "Dono haath mein dumbbell pakdo, shoulder ke barabar",
        "Dumbbells ko upar press karo, andar ki taraf laate hue",
        "Slowly neeche laao, elbow 90 degree tak",
        "Chest ko oopar feel karo squeeze karte hue",
        "4 sets mein complete karo"
      ],
      tips: "Wrist ko neutral rakho, zyada weight se injury hogi"
    },
    {
      id: 3,
      name: "Cable Flyes",
      muscle: "chest",
      level: "intermediate",
      sets: "3",
      reps: "12-15",
      rest: "60 sec",
      equipment: "Cable Machine",
      img: "chest",
      videoId: "Iwe6AmxVf7o",
      shortDesc: "Chest ko define aur isolate karne ke liye best. Inner chest ke liye ekdum perfect.",
      desc: "Cable Flyes constant tension provide karta hai jo dumbbells nahi kar sakte. Ye chest ke inner portion ko perfectly target karta hai.",
      steps: [
        "Cable machine ke beech mein kharo, cables shoulder height par",
        "Dono cables pakdo, thoda aage jhuko",
        "Elbows thodi si bend mein rakho",
        "Dono haath ko aage laao jaise hug karte hain",
        "Chest squeeze karo, 1 second hold karo",
        "Slowly return karo control mein"
      ],
      tips: "Elbows ko straight na rakho, slight bend zaroori hai"
    },
    {
      id: 4,
      name: "Push-ups",
      muscle: "chest",
      level: "beginner",
      sets: "3",
      reps: "15-20",
      rest: "60 sec",
      equipment: "No Equipment",
      img: "chest",
      videoId: "IODxDxX7oi4",
      shortDesc: "Ghar par bhi ho sakta hai. Chest, triceps, core sab ek sath kaam karte hain.",
      desc: "Push-ups bodyweight ka sabse effective exercise hai. Iska koi equipment nahi chahiye aur ye puri upper body develop karta hai.",
      steps: [
        "Hands shoulder-width se thoda baahar rakho, floor par",
        "Body ko ek seedhi line mein rakho sir se pair tak",
        "Chest ko neeche laao floor ke paas",
        "Upar uthao, arms almost straight par lock nahi",
        "Core tight rakho puri exercise mein",
        "Slow pace mein karo control ke saath"
      ],
      tips: "Hips ko sagging na hone do, tight core rakho throughout"
    },
    {
      id: 5,
      name: "Dips (Chest)",
      muscle: "chest",
      level: "intermediate",
      sets: "3",
      reps: "10-15",
      rest: "75 sec",
      equipment: "Parallel Bars",
      img: "chest",
      videoId: "2z8JmcrW-As",
      shortDesc: "Bodyweight chest exercise. Lower chest aur tricep ke liye excellent compound movement.",
      desc: "Parallel bar dips lower chest ko target karta hai. Thoda aage jhukne se chest more activated hota hai.",
      steps: [
        "Parallel bars pakdo, jump karke upar jao",
        "Thoda aage jhuko chest ke liye – 15-30 degree",
        "Slowly neeche jao jab tak upper arm floor ke parallel na ho",
        "Upar dhakelo, full extension tak",
        "Body ko swing mat karne do",
        "Beginners – bench dips se start karo"
      ],
      tips: "Aage jhukna important hai chest ke liye, seedha rahoge to tricep zyada kaam karega"
    },

    // BACK
    {
      id: 6,
      name: "Deadlift",
      muscle: "back",
      level: "intermediate",
      sets: "4",
      reps: "5-8",
      rest: "2 min",
      equipment: "Barbell",
      img: "back",
      videoId: "op9kVnSso6Q",
      shortDesc: "King of all exercises. Puri body ka compound movement. Back, legs, core sab ek sath.",
      desc: "Deadlift ek full-body compound exercise hai jo primarily lower back, glutes, hamstrings, aur traps ko target karta hai. Sabse powerful exercise hai.",
      steps: [
        "Barbell ke paas kharo, feet hip-width apart",
        "Jhuko aur overhand grip se barbell pakdo",
        "Back straight rakho, chest up, hips neeche rakho",
        "Legs se dhakelo, bar ko body ke paas rakho",
        "Hips ko aage laate hue upar kharo",
        "Slowly control mein neeche rakho, form mat todna"
      ],
      tips: "KABHI bhi rounded back se deadlift mat karo – serious injury hogi"
    },
    {
      id: 7,
      name: "Pull-ups",
      muscle: "back",
      level: "intermediate",
      sets: "4",
      reps: "6-12",
      rest: "90 sec",
      equipment: "Pull-up Bar",
      img: "back",
      videoId: "eGo4IYlbE5g",
      shortDesc: "Back ki width ke liye best exercise. Lat muscles ko perfectly target karta hai.",
      desc: "Pull-ups latissimus dorsi, rhomboids, aur biceps ko target karta hai. Upper body strength ke liye essential exercise hai.",
      steps: [
        "Bar ko overhand grip se pakdo, shoulder width par",
        "Dead hang se start karo, arms fully extended",
        "Chest ko bar ki taraf pull karo, elbows neeche laao",
        "Bar ke barabar chin aayi to 1 second hold karo",
        "Slowly neeche jao controlled motion mein",
        "Beginners – assisted machine se start karo"
      ],
      tips: "Kipping mat karo, strict form zyada effective hai"
    },
    {
      id: 8,
      name: "Lat Pulldown",
      muscle: "back",
      level: "beginner",
      sets: "4",
      reps: "10-12",
      rest: "75 sec",
      equipment: "Cable Machine",
      img: "back",
      videoId: "CAwf7n6Luuc",
      shortDesc: "Pull-ups nahi ho sakte? Lat Pulldown perfect alternative hai beginners ke liye.",
      desc: "Lat Pulldown machine exercise hai jo lats ko isolate karta hai. Pull-ups ne unable logo ke liye perfect exercise hai.",
      steps: [
        "Machine par baitho, thighs ko pad ke neeche rakho",
        "Wide overhand grip se bar pakdo",
        "Thoda peeche jhuko, chest uthao",
        "Bar ko upper chest tak pull karo, elbows neeche laao",
        "Lats squeeze karo bottom par",
        "Slowly return karo, arms fully extend karo"
      ],
      tips: "Momentum use mat karo, back swing se kaam nahi chalega"
    },
    {
      id: 9,
      name: "Barbell Row",
      muscle: "back",
      level: "intermediate",
      sets: "4",
      reps: "8-10",
      rest: "90 sec",
      equipment: "Barbell",
      img: "back",
      videoId: "G8l_8chR5BE",
      shortDesc: "Back thickness ke liye best exercise. Rhomboids, lats, aur rear delts sab kaam karte hain.",
      desc: "Bent-over Barbell Row back ki thickness banata hai. Ye mid and upper back muscles ko effectively target karta hai.",
      steps: [
        "Barbell ko hip-width grip se pakdo",
        "Hinge forward at hips, back straight rakho",
        "Floor ke almost parallel tak jhuko",
        "Bar ko belly button ke paas pull karo",
        "Elbows ko peeche rakho, squeez karo",
        "Slowly neeche laao, control maintain karo"
      ],
      tips: "Lower back ko protect karo – neutral spine zaroori hai"
    },
    {
      id: 10,
      name: "Seated Cable Row",
      muscle: "back",
      level: "beginner",
      sets: "3",
      reps: "12-15",
      rest: "60 sec",
      equipment: "Cable Machine",
      img: "back",
      videoId: "GZbfZ033f74",
      shortDesc: "Mid-back ke liye excellent cable exercise. Back tightness aur posture improve karta hai.",
      desc: "Seated Cable Row mid-back, rhomboids, aur lats ko target karta hai. Beginners ke liye safe aur effective hai.",
      steps: [
        "Cable machine par baitho, feet pad par rakho",
        "Handle pakdo, arms extended",
        "Slight lean back karo, then row karo",
        "Handle ko stomach tak pull karo",
        "Elbows body ke paas rahein, back straight rakho",
        "Control mein return karo"
      ],
      tips: "Sirf arms se row mat karo, back muscles engage karo"
    },

    // SHOULDERS
    {
      id: 11,
      name: "Overhead Press (OHP)",
      muscle: "shoulders",
      level: "intermediate",
      sets: "4",
      reps: "6-10",
      rest: "90 sec",
      equipment: "Barbell",
      img: "shoulders",
      videoId: "2yjwXTZbDtY",
      shortDesc: "Shoulder strength ka king. Front delts, side delts, aur triceps sab kaam karte hain.",
      desc: "Barbell Overhead Press shoulder compound exercise hai. Ye anterior aur lateral deltoids ke saath triceps ko bhi develop karta hai.",
      steps: [
        "Barbell ko shoulder height par rack mein rakho",
        "Slightly wider than shoulder grip pakdo",
        "Bar ko chin ke paas se upar push karo",
        "Bar ke peeche head thoda move karo",
        "Full extension par lock karo",
        "Slowly neeche laao chin level tak"
      ],
      tips: "Core tight rakho, aage mat jhuko – lower back protest karega"
    },
    {
      id: 12,
      name: "Dumbbell Lateral Raise",
      muscle: "shoulders",
      level: "beginner",
      sets: "4",
      reps: "12-15",
      rest: "60 sec",
      equipment: "Dumbbells",
      img: "shoulders",
      videoId: "3VcKaXpzqRo",
      shortDesc: "Wide shoulders ke liye best isolation exercise. Side delts ko directly target karta hai.",
      desc: "Lateral Raise side deltoids ko isolate karta hai aur shoulder width badhata hai. Ye shoulder ka most important shaping exercise hai.",
      steps: [
        "Kharo, dono haath mein dumbbell side mein",
        "Slight bend in elbows rakho",
        "Dono arms ko side mein shoulder level tak uthao",
        "Elbow ko wrist se thoda oopar rakho",
        "Top par 1 second hold karo",
        "Slowly neeche laao, mat drop karo"
      ],
      tips: "Zyada weight se swing aata hai – light weight, perfect form"
    },
    {
      id: 13,
      name: "Arnold Press",
      muscle: "shoulders",
      level: "intermediate",
      sets: "3",
      reps: "10-12",
      rest: "75 sec",
      equipment: "Dumbbells",
      img: "shoulders",
      videoId: "6Z15_WdXmVw",
      shortDesc: "Arnold Schwarzenegger ka favourite! Teen delt heads ko ek sath hit karta hai.",
      desc: "Arnold Press ek rotation-based shoulder press hai jo teen shoulder heads ko ek movement mein target karta hai. Regular press se zyada effective hai.",
      steps: [
        "Dumbbells pakdo, palms face karo, chin ke level par",
        "Press karte hue wrist rotate karo",
        "Top par palms aage ki taraf facing hongi",
        "Neeche aate hue reverse rotate karo",
        "Puri range of motion use karo",
        "Controlled movement – rush mat karo"
      ],
      tips: "Weight kam rakho kyunki rotation hard hota hai"
    },
    {
      id: 14,
      name: "Front Raise",
      muscle: "shoulders",
      level: "beginner",
      sets: "3",
      reps: "12-15",
      rest: "60 sec",
      equipment: "Dumbbells / Barbell",
      img: "shoulders",
      videoId: "hRjSMRp__C0",
      shortDesc: "Front delts ke liye dedicated exercise. Shoulder ke aage wale hisse ko develop karta hai.",
      desc: "Front Raise anterior deltoid ko isolate karta hai. Ye shoulder ka front portion develop karta hai.",
      steps: [
        "Dono haath mein dumbbell, palms neeche facing",
        "Ek ek haath aage shoulder level tak uthao",
        "Ya phir dono haath ek saath bhi kar sakte ho",
        "Top par brief pause karo",
        "Slowly neeche laao",
        "Core tight rakho puri movement mein"
      ],
      tips: "Swinging mat karo – isolated movement karo"
    },
    {
      id: 15,
      name: "Face Pull",
      muscle: "shoulders",
      level: "intermediate",
      sets: "3",
      reps: "15-20",
      rest: "45 sec",
      equipment: "Cable Machine, Rope",
      img: "shoulders",
      videoId: "rep-qVOkqgk",
      shortDesc: "Rear delts aur rotator cuff ke liye. Posture improve karta hai aur shoulder health ke liye must hai.",
      desc: "Face Pull rear deltoids aur external rotators ko target karta hai. Ye shoulder health aur posture improve karta hai.",
      steps: [
        "Cable ko head height par set karo, rope attachment lagao",
        "Rope ko dono haath se pakdo",
        "Peeche kheencho apne face ke level tak",
        "Elbows ko shoulder level se oopar rakho",
        "Rope ko dono taraf pull karo, external rotation karo",
        "Slowly return karo"
      ],
      tips: "Har push day ke baad face pulls karo – shoulders healthy rahenge"
    },

    // ARMS
    {
      id: 16,
      name: "Barbell Bicep Curl",
      muscle: "arms",
      level: "beginner",
      sets: "4",
      reps: "10-12",
      rest: "60 sec",
      equipment: "Barbell / EZ Bar",
      img: "arms",
      videoId: "kwG2ipFRgfo",
      shortDesc: "Bicep ka classic exercise. Peak bicep ke liye sabse effective movement.",
      desc: "Barbell Curl bicep brachii ko directly target karta hai. Heavy weight allow karta hai jo mass building ke liye helpful hai.",
      steps: [
        "Barbell ko shoulder-width underhand grip se pakdo",
        "Arms fully extended, kharo seedha",
        "Bar ko shoulder tak curl karo, sirf forearm move karo",
        "Top par poori tarah squeeze karo",
        "Slowly 2-3 seconds mein neeche laao",
        "Elbows ko body ke paas fixed rakho"
      ],
      tips: "Hips swing mat karo – cheat curls se injury hogi"
    },
    {
      id: 17,
      name: "Hammer Curl",
      muscle: "arms",
      level: "beginner",
      sets: "3",
      reps: "12-15",
      rest: "60 sec",
      equipment: "Dumbbells",
      img: "arms",
      videoId: "TwD-YGVP4Bk",
      shortDesc: "Brachialis aur brachioradialis ko target karta hai. Arm thickness badhata hai.",
      desc: "Hammer Curl neutral grip se kiya jata hai jo brachialis muscle ko target karta hai, jo bicep ke neeche hota hai aur arm girth badhata hai.",
      steps: [
        "Dono haath mein dumbbell, palms facing each other",
        "Ek haath curl karo, neutral grip maintain karo",
        "Shoulder level tak laao",
        "Squeeze karo top par",
        "Slowly neeche laao",
        "Alternate karo ya dono ek saath"
      ],
      tips: "Neutral grip (thumbs up) bilkul bhi change mat karo"
    },
    {
      id: 18,
      name: "Tricep Pushdown",
      muscle: "arms",
      level: "beginner",
      sets: "4",
      reps: "12-15",
      rest: "60 sec",
      equipment: "Cable Machine",
      img: "arms",
      videoId: "2-LAMcpzODU",
      shortDesc: "Tricep isolation ka best exercise. Arm ki 2/3 size tricep hai – inhe strong karo!",
      desc: "Tricep Pushdown triceps ko directly isolate karta hai. Ye cable machine se kiya jata hai aur elbow extension ko target karta hai.",
      steps: [
        "Cable machine par rope ya bar attachment lagao",
        "High position mein set karo",
        "Attachment pakdo, elbows body ke paas fixed",
        "Neeche push karo jab tak arms fully extended",
        "Triceps ko squeeze karo bottom par",
        "Slowly return karo – elbows ko move mat karo"
      ],
      tips: "Sirf forearms move karni chahiye, upper arm fixed rahe"
    },
    {
      id: 19,
      name: "Skull Crushers",
      muscle: "arms",
      level: "intermediate",
      sets: "3",
      reps: "10-12",
      rest: "75 sec",
      equipment: "EZ Bar / Barbell",
      img: "arms",
      videoId: "d_KZxkY_0cM",
      shortDesc: "Tricep long head ke liye best exercise. Serious arm size ke liye must-do.",
      desc: "Skull Crushers triceps ke long head ko target karta hai jo arm size mein sabse bada hissa hai.",
      steps: [
        "Bench par lait jao, EZ bar uthao arms straight",
        "Elbows ko fixed rakho – sirf forearms move karenge",
        "Bar ko forehead ke paas laao",
        "Ya phir bar ko head ke peeche neeche laao (French Press style)",
        "Triceps squeeze karke upar push karo",
        "Controlled motion – jaldi mat karo"
      ],
      tips: "Naam se darrna mat – controlled rakho to safe hai"
    },
    {
      id: 20,
      name: "Concentration Curl",
      muscle: "arms",
      level: "beginner",
      sets: "3",
      reps: "12-15",
      rest: "45 sec",
      equipment: "Dumbbell",
      img: "arms",
      videoId: "VMbDQ8UeSOU",
      shortDesc: "Bicep peak build karta hai. Ek haath pe focus karke max contraction milti hai.",
      desc: "Concentration Curl bicep peak ko develop karta hai. Ek samay ek haath se kiya jata hai maximum concentration ke saath.",
      steps: [
        "Bench par baitho, legs wide, curl karne wala haath ghutne ke andar rakho",
        "Dumbbell pakdo, underhand grip",
        "Ek touch karo floor ka phir curl karo",
        "Shoulder tak curl karo",
        "Top par squeeze karo, 1-2 second hold",
        "Slowly return karo, complete set karo, phir doosra haath"
      ],
      tips: "Core aur body ko move mat karo – sirf bicep kaam kare"
    },

    // LEGS
    {
      id: 21,
      name: "Barbell Squat",
      muscle: "legs",
      level: "beginner",
      sets: "4",
      reps: "8-12",
      rest: "2 min",
      equipment: "Barbell, Squat Rack",
      img: "legs",
      videoId: "Dy28eq2PjcM",
      shortDesc: "Leg exercises ka king! Quads, hamstrings, glutes aur core sab ek sath kaam karte hain.",
      desc: "Barbell Squat sabse important leg exercise hai. Ye lower body ka compound movement hai jo quads, hamstrings, glutes, aur core ko target karta hai.",
      steps: [
        "Barbell ko shoulder ke peeche upper traps par rakho",
        "Feet shoulder-width par, toes thode baahir",
        "Chest uthao, core tight karo",
        "Hip crease ghutne ke neeche aane tak baitho",
        "Heels se dhakelo upar wapas aao",
        "Ghutne toes ki line mein rakho"
      ],
      tips: "Heels floor par rehni chahiye – uthain to calf stretching karo"
    },
    {
      id: 22,
      name: "Leg Press",
      muscle: "legs",
      level: "beginner",
      sets: "4",
      reps: "10-15",
      rest: "90 sec",
      equipment: "Leg Press Machine",
      img: "legs",
      videoId: "IZxyjW7MPJQ",
      shortDesc: "Machine squat. Heavy weight use kar sakte ho safely. Quads pe great pressure deta hai.",
      desc: "Leg Press machine-based exercise hai jo primarily quadriceps ko target karta hai. Squat se safer aur beginner friendly hai.",
      steps: [
        "Machine par baitho, feet platform par shoulder-width",
        "Safety bars release karo",
        "Ghutne ko 90 degree tak bend karo",
        "Platform ko dhakelo, legs almost straight kar do",
        "Lock mat karo ghutne – thoda bend rakho",
        "Controlled motion mein neeche laao"
      ],
      tips: "Hips ko platform se mat uthao – lower back injury hogi"
    },
    {
      id: 23,
      name: "Romanian Deadlift",
      muscle: "legs",
      level: "intermediate",
      sets: "3",
      reps: "10-12",
      rest: "90 sec",
      equipment: "Barbell / Dumbbells",
      img: "legs",
      videoId: "JCXUYuzwNrM",
      shortDesc: "Hamstrings aur glutes ke liye best exercise. Posterior chain develop karta hai.",
      desc: "Romanian Deadlift hamstrings aur glutes ko stretch aur strengthen karta hai. Posterior chain development ke liye essential exercise hai.",
      steps: [
        "Barbell ko overhand grip se pakdo, hips ke saamne",
        "Slight bend in knees, ye throughout rahega",
        "Hips ko peeche kheencho, bar ko legs ke paas rakho",
        "Back flat rakho, hips stretch feel karo",
        "Mid-shin level tak jaao ya jitna flexibility allow kare",
        "Hips forward karke upar wapas aao"
      ],
      tips: "Ye squat nahi hai – knees minimize move karna chahiye"
    },
    {
      id: 24,
      name: "Leg Extension",
      muscle: "legs",
      level: "beginner",
      sets: "3",
      reps: "12-15",
      rest: "60 sec",
      equipment: "Leg Extension Machine",
      img: "legs",
      videoId: "YyvSfVjQeL0",
      shortDesc: "Quad isolation exercise. Patella ke aaspaas muscles ko strengthen karta hai.",
      desc: "Leg Extension machine exercise hai jo quadriceps ko isolate karta hai. Knee rehabilitation aur quad definition ke liye useful hai.",
      steps: [
        "Machine par baitho, pad ko ankle ke upar adjust karo",
        "Hands handles pakdo stabilization ke liye",
        "Legs ko upar extend karo fully",
        "Top par quad squeeze karo, 1 sec hold",
        "Slowly neeche laao",
        "Full range of motion use karo"
      ],
      tips: "Heavy weight mat daalo – knee injury ka risk hai"
    },
    {
      id: 25,
      name: "Calf Raises",
      muscle: "legs",
      level: "beginner",
      sets: "4",
      reps: "15-20",
      rest: "45 sec",
      equipment: "Calf Raise Machine / Step",
      img: "legs",
      videoId: "gwLzBJYoWlA",
      shortDesc: "Calf muscles ke liye. Ye stubborn muscles hain – high reps aur regular karna zaroori.",
      desc: "Calf Raises gastrocnemius aur soleus muscles ko target karta hai. Calves develop karne ke liye consistent high-rep training zaroori hai.",
      steps: [
        "Step ya machine par toe ball pe kharo",
        "Heels ko neeche – full stretch mehsoos karo",
        "Toe ball se upar uthao, maximum height tak",
        "Top par 1-2 second pause – squeeze karo",
        "Slowly neeche laao",
        "High reps karo – 15-20 minimum"
      ],
      tips: "Calves stubborn hain – proper stretch aur squeeze zaroori hai"
    },
    {
      id: 26,
      name: "Bulgarian Split Squat",
      muscle: "legs",
      level: "advanced",
      sets: "3",
      reps: "10-12",
      rest: "90 sec",
      equipment: "Bench, Dumbbells",
      img: "legs",
      videoId: "2C-uNgKwPLE",
      shortDesc: "Most effective unilateral leg exercise. Quad aur glute ko perfectly isolate karta hai.",
      desc: "Bulgarian Split Squat single-leg exercise hai jo balance, strength aur muscle development ke liye excellent hai.",
      steps: [
        "Ek pair chaliye aage bench ke saamne",
        "Peeche wala pair bench par rakho",
        "Aage wala pair forward rakho comfortable distance mein",
        "Neeche jao jab tak aage wala ghutna 90 degree ho",
        "Peeche wala ghutna almost floor ke paas aaye",
        "Upar dhakelo aage wali leg se full extension tak"
      ],
      tips: "Balance ke liye ek haath wall ya pole se pakad sakte ho"
    },

    // ABS
    {
      id: 27,
      name: "Plank",
      muscle: "abs",
      level: "beginner",
      sets: "3",
      reps: "30-60 sec",
      rest: "45 sec",
      equipment: "No Equipment",
      img: "chest",
      videoId: "pvIjChbXqz0",
      shortDesc: "Core stability ka best exercise. Pura core ek damm tight hota hai – back pain bhi kum hoता hai.",
      desc: "Plank isometric core exercise hai jo transverse abdominis, rectus abdominis, aur lower back ko ek saath target karta hai.",
      steps: [
        "Forearms floor par, elbows shoulders ke neeche",
        "Ya phir high plank – hands straight",
        "Body ko sir se pair tak ek seedhi line mein rakho",
        "Core, glutes, aur legs sab tight karo",
        "Saas lete raho – hold karo target time tak",
        "Hips ko sagging ya high mat karo"
      ],
      tips: "Quality over time – 30 sec perfect form > 60 sec sagging hips"
    },
    {
      id: 28,
      name: "Crunches",
      muscle: "abs",
      level: "beginner",
      sets: "3",
      reps: "20-25",
      rest: "45 sec",
      equipment: "No Equipment",
      img: "chest",
      videoId: "Xyd_fa5zoEU",
      shortDesc: "Classic ab exercise. Upper abs ko target karta hai. Beginners ke liye perfect starting point.",
      desc: "Crunches upper rectus abdominis ko target karta hai. Sit-ups se safer aur more effective hai.",
      steps: [
        "Floor par lait jao, ghutne mude hue, feet flat",
        "Haath sir ke peeche rakho ya chest ke saamne",
        "Core tight karo, oopar uthao",
        "Shoulders floor se uthe, lekin lower back niche rahe",
        "Top par abs squeeze karo",
        "Slowly neeche laao, repeat karo"
      ],
      tips: "Neck ko haath se pull mat karo – cervical injury hogi"
    },
    {
      id: 29,
      name: "Leg Raises",
      muscle: "abs",
      level: "beginner",
      sets: "3",
      reps: "15-20",
      rest: "45 sec",
      equipment: "No Equipment",
      img: "chest",
      videoId: "l4kQd9eWclE",
      shortDesc: "Lower abs ke liye best. Beginners ke liye tough but effective exercise.",
      desc: "Leg Raises lower rectus abdominis aur hip flexors ko target karta hai. Lower abs define karne ke liye excellent hai.",
      steps: [
        "Floor par lait jao, haath side mein ya kamar ke neeche",
        "Legs ko seedha rakho, feet ek saath",
        "Slowly legs ko 90 degree tak uthao",
        "1 second hold karo top par",
        "Slowly neeche laao – floor ko touch mat karo",
        "Repeat karo continuous tension maintain karte hue"
      ],
      tips: "Lower back ko floor se mat uthao – core engage rakho"
    },
    {
      id: 30,
      name: "Russian Twist",
      muscle: "abs",
      level: "intermediate",
      sets: "3",
      reps: "20-30",
      rest: "45 sec",
      equipment: "No Equipment / Weight Plate",
      img: "chest",
      videoId: "wkD8rjkodUI",
      shortDesc: "Obliques ke liye best. Waist ko define karta hai aur rotational strength badhata hai.",
      desc: "Russian Twist obliques ko target karta hai jo waist ke sides mein hote hain. Rotational core strength ke liye excellent hai.",
      steps: [
        "Floor par baitho, ghutne mude hue",
        "Peeche thoda jhuko V-shape banao",
        "Haath saamne rakho ya weight plate pakdo",
        "Rotate karo ek taraf, phir doosri taraf",
        "Ek rotation = 1 rep dono sides",
        "Peet straight rakho, core tight"
      ],
      tips: "Feet utha sakte ho difficulty badhane ke liye"
    },

    // CARDIO
    {
      id: 31,
      name: "Treadmill Run",
      muscle: "cardio",
      level: "beginner",
      sets: "1",
      reps: "20-30 min",
      rest: "N/A",
      equipment: "Treadmill",
      img: "cardio",
      videoId: "9L2b2khySLE",
      shortDesc: "Heart health aur calorie burn ke liye. Fat loss ke liye sabse easy cardio option.",
      desc: "Treadmill running cardiovascular fitness improve karta hai, calories burn karta hai aur overall health ke liye excellent hai.",
      steps: [
        "Warm-up: 5 min brisk walk se start karo",
        "Speed badhao comfortable jogging ke liye",
        "Incline ko 1-2% pe rakho – natural running simulate karta hai",
        "Heart rate ko 65-75% max pe maintain karo",
        "Cool down: last 5 min walk karo",
        "Haath rails se mat pakdo – posture bigad jata hai"
      ],
      tips: "Fat burn ke liye morning empty stomach cardio best hai"
    },
    {
      id: 32,
      name: "HIIT Training",
      muscle: "cardio",
      level: "advanced",
      sets: "8",
      reps: "20 sec on / 10 sec off",
      rest: "After circuit",
      equipment: "No Equipment",
      img: "cardio",
      videoId: "M0uO8X3_tEA",
      shortDesc: "High Intensity Interval Training – fat burn ka most efficient method. 20 minutes mein puri body.",
      desc: "HIIT alternating high-intensity bursts aur rest periods se fat burn karta hai. Regular cardio se zyada calories burn hoti hain kam time mein.",
      steps: [
        "5 min warm-up karke start karo",
        "20 sec full intensity – jumping jacks, burpees, high knees",
        "10 sec rest karo",
        "Ye cycle 8 baar repeat karo",
        "1 min rest karo circuit ke baad",
        "2-3 circuits total – 20-30 min session"
      ],
      tips: "Beginners 1 circuit se start karein aur gradually badhayein"
    },
    {
      id: 33,
      name: "Cycling",
      muscle: "cardio",
      level: "beginner",
      sets: "1",
      reps: "30-45 min",
      rest: "N/A",
      equipment: "Stationary Cycle",
      img: "cardio",
      videoId: "kSLBkXNYxBY",
      shortDesc: "Joint-friendly cardio. Running nahi ho sakti to cycling best option hai.",
      desc: "Stationary cycling low-impact cardio hai jo cardiovascular health improve karta hai aur joints par zyada pressure nahi dalta.",
      steps: [
        "Saddle height adjust karo – ghutna slightly bent rahe",
        "Resistance set karo moderate level par",
        "Steady pace se start karo – 80-90 RPM",
        "10 min baad resistance thoda badhao",
        "Interval training bhi kar sakte ho – 1 min hard, 2 min easy",
        "Cool down ke liye last 5 min reduce speed"
      ],
      tips: "Knees track karo – andar bahar mat jaayein"
    }
  ],

  // ==================== DETAILED WORKOUT PLANS ====================
  workoutPlan: [
    {
      title: "CHEST DAY",
      subtitle: "Monday – Push Day",
      emoji: "🏋️",
      exercises: [
        { name: "Flat Bench Press", sets: "4 × 8-12" },
        { name: "Incline DB Press", sets: "3 × 10-12" },
        { name: "Cable Flyes", sets: "3 × 12-15" },
        { name: "Chest Dips", sets: "3 × 10-15" },
        { name: "Push-ups (finisher)", sets: "3 × Failure" }
      ]
    },
    {
      title: "BACK DAY",
      subtitle: "Tuesday – Pull Day",
      emoji: "💪",
      exercises: [
        { name: "Deadlift", sets: "4 × 5-8" },
        { name: "Pull-ups / Lat Pulldown", sets: "4 × 8-12" },
        { name: "Barbell Row", sets: "3 × 10-12" },
        { name: "Seated Cable Row", sets: "3 × 12-15" },
        { name: "Face Pull", sets: "3 × 15-20" }
      ]
    },
    {
      title: "SHOULDER DAY",
      subtitle: "Thursday – Lateral Delts Focus",
      emoji: "🔥",
      exercises: [
        { name: "Overhead Press", sets: "4 × 6-10" },
        { name: "Arnold Press", sets: "3 × 10-12" },
        { name: "Lateral Raise", sets: "4 × 12-15" },
        { name: "Front Raise", sets: "3 × 12-15" },
        { name: "Shrugs", sets: "3 × 15-20" }
      ]
    },
    {
      title: "LEG DAY",
      subtitle: "Friday – Quads, Hams, Glutes",
      emoji: "🦵",
      exercises: [
        { name: "Barbell Squat", sets: "4 × 8-12" },
        { name: "Romanian Deadlift", sets: "3 × 10-12" },
        { name: "Leg Press", sets: "4 × 12-15" },
        { name: "Leg Extension", sets: "3 × 15" },
        { name: "Calf Raises", sets: "4 × 20" }
      ]
    },
    {
      title: "ARMS DAY",
      subtitle: "Saturday – Biceps & Triceps",
      emoji: "💥",
      exercises: [
        { name: "Barbell Curl", sets: "4 × 10-12" },
        { name: "Hammer Curl", sets: "3 × 12-15" },
        { name: "Concentration Curl", sets: "3 × 12" },
        { name: "Tricep Pushdown", sets: "4 × 12-15" },
        { name: "Skull Crushers", sets: "3 × 10-12" }
      ]
    },
    {
      title: "CORE & CARDIO",
      subtitle: "Wednesday – Abs & Heart",
      emoji: "⚡",
      exercises: [
        { name: "Plank", sets: "3 × 60 sec" },
        { name: "Crunches", sets: "3 × 25" },
        { name: "Leg Raises", sets: "3 × 20" },
        { name: "Russian Twist", sets: "3 × 30" },
        { name: "Treadmill / HIIT", sets: "1 × 20-30 min" }
      ]
    }
  ]
};

// Image mapping
const EXERCISE_IMAGES = {
  chest: "images/chest.png",
  back: "images/back.png",
  legs: "images/legs.png",
  shoulders: "images/shoulders.png",
  arms: "images/arms.png",
  cardio: "images/cardio.png"
};
