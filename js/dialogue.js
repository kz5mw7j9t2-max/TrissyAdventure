var dialogue = [
    {
        id: "test1",
        text: '"My mother was a sea-salt ice cream and so was her mother, and so on and so forth..."',
        next: "test2"
    },
    {
        id: "test2",
        text: '"...got it memorized?"',
        next: "test3"
    },
    {
        id: "test3",
        choices: [
            {
                text: "Close"
            },
            {
                text: "Close and beep the console",
                activate: function(){console.log("beep!");}
            },
            {
                text: "Show these choices again",
                next: "test3"
            }
        ]
    },
    {
        id: "campusEdge",
        text: 'Leaving the castle grounds would be a *key* mistake... the cicadas are screaming out there.',
        next: "campusEdgeChoice"
    },
    {
        id: "campusEdgeChoice",
        choices: [
            {
                text: "[Turn back]"
            },
            {
                text: "[Venture into the Woods]",
                next: "campusEdgeEnd1"
            }
        ]
    },
    {
        id: "campusEdgeEnd1",
        text: "You wander into the Hinamizawa Woods and get swarmed by cicadas and Shadow Heartless. Uso da!",
        next: "gameOver"
    },
    {
        id: "gameOver",
        text: "Game Over (Fragment Lost)",
        activate: function(){loadRoom(findRoom(-1,-1), 1,1);showDialogue("titlebuffer");}
    },
    {
        id: "titleScreen",
        choices: [
            {
                text: "Continue",
                activate: function(){loadGame();if(player.progress.sawIntro) loadRoom(findRoom(0,2),1,1); else loadRoom(findRoom(-2,-1),1,1);}
            },
            {
                text: "New Game",
                activate: function(){player = playerNew; loadRoom(findRoom(-2,-1),1,1);}
            }
        ]
    },
    {
        id: "storyIntro1",
        text: "Before falling asleep one evening, Trissy wished to be taken to another world... ",
        next: "storyIntro2",
        activate: function(){player.elem.attr("data-direction","sleep");}
    },
    {
        id: "storyIntro2",
        text: "A world of Keyblades, looping Fragments, and fantastical creatures...",
        next: "storyIntro3"
    },
    {
        id: "storyIntro3",
        text: "Little did she know, the cicadas were already crying—and Master Jareth-nort had his eyes on her Heart.",
        next: "storyIntro4",
        activate: function(){reloadRoomWithState(1);player.elem.attr("data-direction","sleep");}
    },
    {
        id: "storyIntro4",
        text: "And so he opened a Corridor of Darkness... to pull Trissy into Key-namizawa, the land of her dreams!",
        activate: function(){loadRoom(findRoom(0,2), 1,1);player.elem.attr("data-direction","awake");player.progress.sawIntro = true;}
    },
    {
        id: "titlebuffer",
        text: "",
        next: "titleScreen"
    },
    {
        id: "newbuffer",
        text: "",
        next: "storyIntro1"
    },

    {
        id: "pot",
        text: "A pot... No munny, no sea-salt ice cream, and definitely no needles inside."
    },
    {
        id: "bed",
        text: "This is no time to go back to sleep! Your Heart isn't even in the right Fragment yet.",
        next: "bedChoice1"
    },
    {
        id: "bedChoice1",
        choices: [
            {
                text: "[Leave it alone]"
            },
            {
                text: "But I'm tired...",
                next: "bedChoice2"
            }
        ]
    },
    {
        id: "bedChoice2",
        text: "Fine. You give up and sleep for 358/2 days straight.",
        next: "gameOver"
    },
    {
        id: "bookshelf",
        text: "These books are coated in dust! Probably Xehanort's old diaries.",
        next: "bookshelf2"
    },
    {
        id: "bookshelf2",
        text: "Let's be honest, nobody reads all the Secret Reports anyway."
    },
    {
        id: "commonBookshelf",
        text: "Wait—tucked between the dusty tomes is a handwritten recipe card!",
        next: "commonBookshelf2"
    },
    {
        id: "commonBookshelf2",
        text: "[Acquired Recipe for Sorrel with Ginger!]",
        activate: function(){player.inventory.hasRecipe = true;}
    },
    {
        id: "headmaster-statue",
        text: "What the heck is this thing? Looks like a cursed Watanagashi doll."
    },
    {
        id: "dresser",
        text: "It wouldn't be very nice to rummage through someone's dresser... what if Rena catches you?",
        next: "dresserChoice"
    },
    {
        id: "dresserChoice",
        choices: [
            {
                text: "[Leave it alone]"
            },
            {
                text: "[Do it anyway]",
                next: "dresserChoice2"
            }
        ]
    },
    {
        id: "dresserChoice2",
        text: "Unsurprisingly, it's just full of oversized zippers and plaid belts."
    },



    // ///////////////////////////////////////
    //
    // Best Friend
    //
    // ///////////////////////////////////////

    {
        id: "bfIntro",
        text: '"Nipah~! Hey there! I don\'t remember seeing you in this Fragment before."',
        next: "bfChoices1"
    },
    {
        id: "bfChoices1",
        choices: [
            {
                text: "What is this place?",
                next: "bfWhat1"
            },
            {
                text: "[Walk away]"
            }
        ]
    },
    {
        id: "bfWhat1",
        text: '"You don\'t know? You\'re at Twilight-mizawa Academy for Exceptional Nobodies."',
        next: "bfChoices2"
    },
    {
        id: "bfChoices2",
        choices: [
            {
                text: "Nobodies? Is Sora or Rika here?",
                next: "bfWhatHP1"
            },
            {
                text: "Wait, why is the school so empty?",
                next: "bfWhatP1"
            },
            {
                text: "[Walk away]"
            }
        ]
    },
    {
        id: "bfWhatHP1",
        text: '"Why do all the new students ask that? You\'re not even in the right crossover!"',
        next: "bfWhatHP2"
    },
    {
        id: "bfWhatHP2",
        text: '"No, Sora isn\'t here. And we\'re stuck in a loop right before the Watanagashi festival."',
        next: "bfChoices2"
    },
    {
        id: "bfWhatP1",
        text: '"Well, 90% of the student population are Nobodies!"',
        next: "bfWhatP2"
    },
    {
        id: "bfWhatP2",
        text: '"And the woods outside are swarming with cicadas and Heartless, so nobody can leave on foot."',
        next: "bfChoices3"
    },
    {
        id: "bfChoices3",
        choices: [
            {
                text: "I don't see any Nobodies...",
                next: "bfWhatP3"
            },
            {
                text: "[Walk away]"
            }
        ]
    },
    {
        id: "bfWhatP3",
        text: '"Well, it\'s the weekend. Literally, there is NO BODY here. Duh. Nipah~!"',
        next: "bfChoices2"
    },


    // Dorm Intro Girl
    {
        id: "girlIntro",
        text: '"Did you know you can Glide—uh, run faster—by holding Shift (or some controller button)?"',
        next: "girlIntro2"
    },
    {
        id: "girlIntro2",
        text: '"If you hear the cicadas getting louder, you\'ll definitely want to book it."'
    },



    // ///////////////////////////////////////
    //
    // Belle's House
    //
    // ///////////////////////////////////////

    // Bucciarati (Trapped in the turtle)
    {
        id: "lokiIntro",
        text: "*confused turtle noises*",
        next: "lokiChoices"
    },
    {
        id: "lokiChoices",
        choices: [
            {
                text: "[Walk away]"
            },
            {
                text: "Poke the turtle",
                next: "lokiTalk1"
            }
        ]
    },
    {
        id: "lokiTalk1",
        text: '"Hey! Watch where you\'re poking, idiota! Do I look like a regular pet to you?"',
        next: "lokiChoices2"
    },
    {
        id: "lokiChoices2",
        choices: [
            {
                text: "A talking turtle?!",
                next: "lokiTalk2"
            },
            {
                text: "Shut up, turtle.",
                next: "lokiMad"
            },
            {
                text: "[Walk away]"
            }
        ]
    },
    {
        id: "lokiMad",
        text: '"Hmph. I don\'t have time for an idiota who won\'t listen. Arrivederci."'
    },
    {
        id: "lokiTalk2",
        text: '"I\'m Bruno Bucciarati! One moment I was leading my squad, and the next, some villain trapped me inside this turtle!"',
        next: "lokiChoices3"
    },
    {
        id: "lokiChoices3",
        choices: [
            {
                text: "Sure, turtle.",
                next: "lokiMad"
            },
            {
                text: "How did you end up in a turtle?",
                next: "lokiTalk3"
            },
            {
                text: "[Walk away]"
            }
        ]
    },
    {
        id: "lokiTalk3",
        text: '"I wish I knew. I\'m not even sure if it was an enemy Stand or some kind of curse."',
        next: "lokiTalk4"
    },
    {
        id: "lokiTalk4",
        text: '"All I know is that Belle and whoever\'s running this place locked me down here before I could fight back."',
        next: "lokiTalk5"
    },
    {
        id: "lokiTalk5",
        text: '"I\'m trying to get back to my gang, so I need your help. Will you lend me a hand?"',
        next: "lokiChoice4"
    },
    {
        id: "lokiChoice4",
        choices: [
            {
                text: "Yes",
                next: "lokiTalk7"
            },
            {
                text: "No",
                next: "lokiMad"
            },
            {
                text: "Shut up, turtle.",
                next: "lokiMad"
            }
        ]
    },
    {
        id: "lokiTalk7",
        text: '"Grazie. Go up to the attic and talk to the guy up there who sits really weird—crouched on his chair like a gargoyle, eating sweets."',
        next: "lokiTalk8"
    },
    {
        id: "lokiTalk8",
        text: '"He\'s investigating this too. Here\'s the Attic Key—I zipped it out of Belle\'s pocket."',
        next: "lokiTalk9"
    },
    {
        id: "lokiTalk9",
        text: '[Attic Key acquired!]',
        next: "lokiChoice5",
        activate: function(){player.inventory.atticKey = true;}
    },
    {
        id: "lokiChoice5",
        choices: [
            {
                text: "I'm on it!",
                next: "lokiThanks"
            },
            {
                text: "Why not go up there yourself?",
                next: "lokiExplain"
            },
            {
                text: "Shut up, turtle.",
                next: "lokiMad"
            }
        ]
    },
    {
        id: "lokiThanks",
        text: '"I\'m counting on you. Now go... Arrivederci!"'
    },
    {
        id: "lokiExplain",
        text: '"I\'m a 18x16 pixel turtle with tiny legs, idiota. I can\'t climb stairs, and my Sticky Fingers won\'t reach the doorknob!"',
        next: "lokiChoice5"
    },
    {
        id: "lokiHappy",
        text: '"Go talk to that weird-sitting guy in the attic! Arrivederci!"'
    },


    // Belle
    {
        id: "belleIntro",
        text: '"I only allow my naughty students in when class isn\'t in session. You should leave."',
        next: "belleChoice"
    },
    {
        id: "belleChoice",
        choices: [
            {
                text: "Who are you?",
                next: "belleExplain1"
            },
            {
                text: "Okay. Bye."
            }
        ]
    },
    {
        id: "belleExplain1",
        text: '"Wouldn\'t you like to know, weather boy."',
        next: "belleChoice"
    },


    // L (from Death Note)
    {
        id: "beastIntro",
        text: '"I knew you would come up here. I\'m L."',
        next: "beastChoice1"
    },
    {
        id: "beastIntro2",
        text: '"Please spare me the small talk. I have a 40% increase in deductive speed when I sit like this, and I\'d rather not waste it."',
        next: "beastChoice1"
    },
    {
        id: "beastIntroV2",
        text: '"You haven\'t retrieved the black book from the basement yet. I suggest you hurry."',
        next: "beastChoice1alt"
    },
    {
        id: "beastChoice1",
        choices: [
            {
                text: "Who are you?",
                next: "beastExplain1"
            },
            {
                text: "Why are you sitting like that?",
                next: "beastIntro2"
            },
            {
                text: "What do you need me to do?",
                next: "beastHelp1"
            },
            {
                text: "[Walk away]",
                next: "beastNo"
            }
        ]
    },
    {
        id: "beastChoice1alt",
        choices: [
            {
                text: "Who are you?",
                next: "beastExplain1"
            },
            {
                text: "[Walk away]"
            }
        ]
    },
    {
        id: "beastNo",
        text: '"Walking away won\'t solve this case. You\'ll be back."'
    },
    {
        id: "beastHelp1",
        text: '"I\'ve been analyzing this school\'s anomalies. I\'m beginning to wonder if another god of death did all of this."',
        next: "beastHelp2"
    },
    {
        id: "beastHelp2",
        text: '"Before Belle locked this place down, I stashed a black book in the basement. Go down there and find it for me."',
        next: "beastHelp3"
    },
    {
        id: "beastHelp3",
        text: '"The stairs are hidden under the wooden planks on the floor. Move them aside and bring me that notebook."',
        activate: function(){player.progress.canGoDownstairs = true;}
    },
    {
        id: "beastExplain1",
        text: '"I am the world\'s greatest detective. Though at the moment, I\'m trapped in this attic investigating a rather bizarre case."',
        next: "beastExplainChoice"
    },
    {
        id: "beastExplainChoice",
        choices: [
            {
                text: "...you look like you need sleep.",
                next: "beastExplain1a"
            },
            {
                text: "...did a Shinigami do this?",
                next: "beastExplain1b"
            },
            {
                text: "...I'm bored. Bye!",
                next: "beastNo"
            }
        ]
    },
    {
        id: "beastExplain1a",
        text: '"Sleep is inefficient when there\'s a 94% chance a god of death is behind this."',
        next: "beastExplain2"
    },
    {
        id: "beastExplain1b",
        text: '"That is my leading hypothesis. Another god of death—not just Ryuk—must be pulling the strings here."',
        next: "beastExplain2"
    },
    {
        id: "beastExplain2",
        text: '"Belle and the Headmaster are hiding something."',
        next: "beastExplain3"
    },
    {
        id: "beastExplain3",
        text: '"I\'ve already accounted for the turtle downstairs. Bruno\'s cooperation was... predictable."',
        next: "beastExplain4"
    },
    {
        id: "beastExplain4",
        text: '"Now I just need the final piece of evidence from the basement."',
        next: "beastExplain6"
    },
    {
        id: "beastExplain6",
        text: '"..."',
        activate: function(){exitDialogue();if(player.progress.canGoDownstairs) showDialogue("beastChoice1alt"); else showDialogue("beastChoice1");}
    },
    {
        id: "beastHappy",
        text: '"Ah, you found it. Hand over The Death Note."',
        next: "beastHappy2"
    },
    {
        id: "beastHappy2",
        text: '[L takes The Death Note, pulls out a pen, and calmly scribbles inside it.]',
        activate: function(){reloadRoomWithState(1); player.progress.roseDestroyed = true; setRoomState(findRoom(1,0), 1);}
    },
    {
        id: "beastNormal",
        text: '"That settled it. The disguise protecting the Headmaster\'s office is broken."',
        next: "beastNormal2"
    },
    {
        id: "beastNormal2",
        text: '"Leave this house, head back to the castle, and go straight to the Headmaster\'s office. Confront Master Jareth-nort."'
    },
    {
        id: "beastSecretary",
        text: '"You used the Shinigami Eyes to get the secretary\'s real name? Tell me."',
        next: "beastSecretary2"
    },
    {
        id: "beastSecretary2",
        text: '[You tell L her name. He pulls out The Death Note and calmly scribbles it inside.]',
        next: "beastSecretary3",
        activate: function(){player.progress.secretaryDefeated = true; setRoomState(findRoom(2,0), 1);}
    },
    {
        id: "beastSecretary3",
        text: '"40 seconds... It\'s done. The way to the Headmaster\'s office is clear now."'
    },



    // ///////////////////////////////////////
    //
    // Lunch room
    //
    // ///////////////////////////////////////

    {
        id: "lunch1",
        text: '"Watch it! I\'m trying to eat my sea-salt ice cream before it melts."'
    },
    {
        id: "lunch2",
        text: '"You want me to move? Sorry, I\'m saving these seats for Axel and Roxas. Got it memorized?"'
    },
    {
        id: "lunch3",
        text: '"I need to get to the classrooms, but those Heartless bullies are blocking the hall."'
    },
    {
        id: "jukebox1",
        text: '"Want to hear a rockin\' tune? I take requests."',
        next: "jukeboxChoice"
    },
    {
        id: "jukeboxChoice",
        choices: [
            {
                text: "Dear You (Sad Piano)",
                next: "jukeboxLIG"
            },
            {
                text: "Hush Yuh Mouth (Kenny J)",
                next: "jukeboxWNP"
            },
            {
                text: "[Walk away]"
            }
        ]
    },
    {
        id: "jukeboxLIG",
        text: '"Not a chance! If I play that, everyone in here will start crying until the loop resets."'
    },
    {
        id: "jukeboxWNP",
        text: '"Aye ah feelin to put somethin in yuh mouth<br>and yuh know what i talking about"',
        next: "jukeboxWNP2"
    },
    {
        id: "jukeboxWNP2",
        text: '"like ah piece ah ham<br>ah piece ah pastelle"',
        next: "jukeboxWNP3"
    },
    {
        id: "jukeboxWNP3",
        text: '"like ah drink ah rum<br>ah drink ah sorrel"',
        next: "jukeboxWNP4"
    },
    {
        id: "jukeboxWNP4",
        text: '"aye ah feelin to put something in yuh mouth<br>yuh know damn well what ah talking about"',
        next: "jukeboxWNP17"
    },
    {
        id: "jukeboxWNP17",
        text: "...",
        next: "jukeboxDrivenAway"
    },
    {
        id: "jukeboxWNPStop",
        text: 'Okay okay. Want to pick another song?',
        next: "jukeboxChoice"
    },
    {
        id: "jukeboxDrivenAway",
        text: "It seems Kenny J's Hush Yuh Mouth drove everyone out of the lunchroom.",
        activate: function(){if(player.progress.timesPlayedWNP == 0) {reloadRoomWithState(1);showDialogue("jukeboxDrivenAway");} player.progress.timesPlayedWNP += 1;}
    },



    // ///////////////////////////////////////
    //
    // Ryuk
    //
    // ///////////////////////////////////////

    {
        id: "vladIntro",
        text: '"Kukuku... Oh, him? Don\'t mind the kid on the floor. Looks like his lifespan just ran out."',
        next: "vladIntro2"
    },
    {
        id: "vladIntro2",
        text: '"Man, the human world is so boring... unless you\'ve got an apple. Wait—you\'re interesting. What do you want?"',
        next: "vladChoice"
    },
    {
        id: "vladChoice",
        choices: [
            {
                text: "Who are you?",
                next: "vladWho"
            },
            {
                text: "Give me a Shinigami power so I can stop the Headmaster.",
                next: "vladSpell"
            },
            {
                text: "[Walk away]"
            }
        ]
    },
    {
        id: "vladWho",
        text: '"I\'m Ryuk, a Shinigami—a God of Death. And I\'m starving for some juicy red apples."',
        next: "vladChoice"
    },
    {
        id: "vladSpell",
        text: '"Hyuk hyuk... You\'ve got guts, kid! Normally this costs half your remaining lifespan, but I\'m bored, so it\'s on the house."',
        next: "vladSpell2"
    },
    {
        id: "vladSpell2",
        text: '[Acquired Shinigami Eyes!]',
        activate: function(){player.inventory.hasAvadaKedavra = true;}
    },
    {
        id: "vladDead",
        text: "He's out cold. You don't see a lifespan floating above his head... wait, maybe you shouldn't look too closely."
    },
    {
        id: "vladDone",
        text: '"Kukuku... Enjoy those Shinigami Eyes, kid! Let me know if you find any apples!"'
    },



    // ///////////////////////////////////////
    //
    // Professor Coco (Witch Hat Atelier)
    //
    // ///////////////////////////////////////

    {
        id: "excaliburIntro",
        text: '"Oh! A student! Welcome to my atelier! Look at this silver ink glyph I\'ve been drafting—isn\'t the line weight fascinating?"',
        activate: function(){if(player.inventory.hasRecipe) setTimeout(function(){showDialogue("excaliburChoice");},16); else setTimeout(function(){showDialogue("excaliburChoiceNoRecipe");},16);}
    },
    {
        id: "excaliburFool",
        text: '"Oh, leaving already? Come back anytime if you want to talk about magic or cooking!"'
    },
    {
        id: "excaliburChoiceNoRecipe",
        choices: [
            {
                text: "Keep listening",
                next: "excaliburWho"
            },
            {
                text: "[Walk away]",
                next: "excaliburFool"
            }
        ]
    },
    {
        id: "excaliburChoice",
        choices: [
            {
                text: "Keep listening",
                next: "excaliburWho"
            },
            {
                text: "Offer her a recipe for sorrel with ginger",
                next: "excaliburRecipe"
            },
            {
                text: "[Walk away]",
                next: "excaliburFool"
            }
        ]
    },
    {
        id: "excaliburWho",
        text: '"Ever since I grew up and became a professor, I\'ve been trying to show everyone that magic isn\'t something to fear—it\'s about drawing with care, like Qifrey taught me!"',
        activate: function(){if(player.inventory.hasRecipe) setTimeout(function(){showDialogue("excaliburChoice2");},16); else setTimeout(function(){showDialogue("excaliburChoice2NoRecipe");},16);}
    },
    {
        id: "excaliburChoice2NoRecipe",
        choices: [
            {
                text: "Uh-huh...",
                next: "excaliburWho2"
            },
            {
                text: "[Walk away]",
                next: "excaliburFool"
            }
        ]
    },
    {
        id: "excaliburChoice2",
        choices: [
            {
                text: "Uh-huh...",
                next: "excaliburWho2"
            },
            {
                text: "Offer her a recipe for sorrel with ginger",
                next: "excaliburRecipe"
            },
            {
                text: "[Walk away]",
                next: "excaliburFool"
            }
        ]
    },
    {
        id: "excaliburWho2",
        text: '"And don\'t even get me started on Pointed Caps versus Brimmed Caps! Agott and Tetia were arguing about it all morning, while Richeh just wanted more sweets..."',
        activate: function(){if(player.inventory.hasRecipe) setTimeout(function(){showDialogue("excaliburChoice3");},16); else setTimeout(function(){showDialogue("excaliburChoice3NoRecipe");},16);}
    },
    {
        id: "excaliburChoice3NoRecipe",
        choices: [
            {
                text: "Keep listening",
                next: "excaliburWho3"
            },
            {
                text: "[Walk away]",
                next: "excaliburFool"
            }
        ]
    },
    {
        id: "excaliburChoice3",
        choices: [
            {
                text: "Keep listening",
                next: "excaliburWho3"
            },
            {
                text: "Offer her a recipe for sorrel with ginger",
                next: "excaliburRecipe"
            },
            {
                text: "[Walk away]",
                next: "excaliburFool"
            }
        ]
    },
    {
        id: "excaliburWho3",
        text: '"Speaking of food, Qifrey\'s cooking is amazing, though I\'ve been dying to try new herbal dishes with bright, tangy flavors..."',
        activate: function(){if(player.inventory.hasRecipe) setTimeout(function(){showDialogue("excaliburChoice");},16); else setTimeout(function(){showDialogue("excaliburChoiceNoRecipe");},16);}
    },
    {
        id: "excaliburRecipe",
        text: '"Wait—a recipe for sorrel with ginger?! Really?! Let me see that!"',
        next: "excaliburRecipe2"
    },
    {
        id: "excaliburRecipe2",
        text: '"Oh, this is incredible! The citrusy sorrel with the warm ginger... I can\'t wait to make this for the whole atelier!"',
        next: "excaliburRecipe3"
    },
    {
        id: "excaliburRecipe3",
        text: '"I\'m so grateful! Here—in return, take this recipe for a Leon Potion. Drink it whenever you\'re facing someone truly intimidating!"',
        next: "excaliburSpell"
    },
    {
        id: "excaliburSpell",
        text: '[Acquired Leon Potion!]',
        activate: function(){player.inventory.hasStunningSpell = true;}
    },
    {
        id: "excaliburDone",
        text: '"Thank you again for the sorrel with ginger recipe! Don\'t forget to drink that Leon Potion when you need a boost!"'
    },



    // ///////////////////////////////////////
    //
    // Janitor's Closet
    //
    // ///////////////////////////////////////

    {
        id: "janitorDresser",
        text: "Not much in here... just a heavy-duty battery and some metal prongs. Weird.",
        next: "janitorDresser2"
    },
    {
        id: "janitorDresser2",
        text: '[Battery acquired!]<br>[Prongs acquired!]',
        activate: function() {player.inventory.hasHair = true; player.inventory.hasSnail = true;}
    },
    {
        id: "janitorEmpty",
        text: "There's nothing left in there."
    },
    {
        id: "janitorPot",
        text: "Mostly trash. Wait—what's this? A toggle switch? Okay...",
        next: "janitorPot2"
    },
    {
        id: "janitorPot2",
        text: '[Switch acquired!]',
        activate: function() {player.inventory.hasDogTail = true;}
    },



    // ///////////////////////////////////////
    //
    // Headmaster's Lobby
    //
    // ///////////////////////////////////////

    {
        id: "secretaryIntro",
        text: '"I\'m very sorry, but the Headmaster is busy contemplating Darkness right now."',
        activate: function(){
            if(player.inventory.hasAvadaKedavra && !player.progress.hasSecretaryName)
                setTimeout(function(){showDialogue("secretaryChoiceEyes");},16);
        }
    },
    {
        id: "secretaryChoice",
        choices: [
            {
                text: "[Use Stopza / Stunning Spell]",
                next: "secretaryStun"
            },
            {
                text: "[Walk away]"
            }
        ]
    },
    {
        id: "secretaryChoiceEyes",
        choices: [
            {
                text: "[Use Shinigami Eyes]",
                next: "secretaryEyes"
            },
            {
                text: "[Walk away]"
            }
        ]
    },
    {
        id: "secretaryChoiceBoth",
        choices: [
            {
                text: "[Use Stopza / Stunning Spell]",
                next: "secretaryStun"
            },
            {
                text: "[Use Shinigami Eyes]",
                next: "secretaryEyes"
            },
            {
                text: "[Walk away]"
            }
        ]
    },
    {
        id: "secretaryEyes",
        text: "You focus your Shinigami Eyes on her and read the true name floating above her head: 'Miyo Takano'.",
        next: "secretaryEyes2"
    },
    {
        id: "secretaryEyes2",
        text: "[Acquired Secretary's Name! Bring it to L in the attic.]",
        activate: function(){player.progress.hasSecretaryName = true;}
    },
    {
        id: "secretaryStun",
        text: "The secretary is frozen in time and drops to the floor. Got it memorized?",
        activate: function(){player.progress.secretaryDefeated = true; reloadRoomWithState(1);}
    },


    // ///////////////////////////////////////
    //
    // Headmaster's Office
    //
    // ///////////////////////////////////////

    {
        id: "headmasterIntro",
        text: '"Hello there, little lady. May your Heart be your guiding key. How can I help you?"',
        activate: function(){
            if(player.inventory.hasStunningSpell && player.inventory.hasAvadaKedavra)
                setTimeout(function(){showDialogue("headmasterChoiceBoth");},16);
            else if(player.inventory.hasStunningSpell)
                setTimeout(function(){showDialogue("headmasterChoiceLeon");},16);
            else if(player.inventory.hasAvadaKedavra)
                setTimeout(function(){showDialogue("headmasterChoiceAv");},16);
            else
                setTimeout(function(){showDialogue("headmasterChoice");},16);
        }
    },
    {
        id: "headmasterChoice",
        choices: [
            {
                text: "[Walk away]"
            }
        ]
    },
    {
        id: "headmasterChoiceLeon",
        choices: [
            {
                text: "[Drink Leon Potion]",
                next: "leonPotion1"
            },
            {
                text: "[Walk away]"
            }
        ]
    },
    {
        id: "headmasterChoiceAv",
        choices: [
            {
                text: "[Use Shinigami Eyes]",
                next: "headmasterAv"
            },
            {
                text: "[Walk away]"
            }
        ]
    },
    {
        id: "headmasterChoiceBoth",
        choices: [
            {
                text: "[Drink Leon Potion]",
                next: "leonPotion1"
            },
            {
                text: "[Use Shinigami Eyes]",
                next: "headmasterAv"
            },
            {
                text: "[Walk away]"
            }
        ]
    },
    {
        id: "leonPotion1",
        text: "You uncork the Leon Potion and drink it all in one gulp.",
        next: "leonPotion2"
    },
    {
        id: "leonPotion2",
        text: 'You hear a distant whisper: "It\'s okay baby."',
        next: "leonPotion3"
    },
    {
        id: "leonPotion3",
        text: "You are filled with confidence, strength, and a slight warmth between your legs.",
        next: "leonPotion4"
    },
    {
        id: "leonPotion4",
        text: "With your newfound strength, you deliver a devastating right hook to the Headmaster—knocking him out cold!",
        next: "bossSpell2"
    },
    {
        id: "headmasterStun",
        text: "The Headmaster deflects your spell with a Keyblade and expels you to the Realm of Darkness. No Fragment can save you now.",
        next: "gameOver"
    },
    {
        id: "headmasterAv",
        text: "You stare at the Headmaster with your Shinigami Eyes to read his name—leaving yourself wide open!",
        next: "headmasterAv2"
    },
    {
        id: "headmasterAv2",
        text: "He seizes the opening, slams his fist into you, and kills you on the spot.",
        next: "gameOver"
    },


    // Goblin King (Master Jareth-nort)
    {
        id: "bossIntro",
        text: '"This was your doing! You shattered my Fragment! Everything is Darkness—don\'t think I\'ll let you get away with this!"',
        activate: function(){
            if(player.inventory.hasStunningSpell && player.inventory.hasAvadaKedavra)
                setTimeout(function(){showDialogue("bossChoiceBoth");},16);
            else if(player.inventory.hasStunningSpell)
                setTimeout(function(){showDialogue("bossChoiceLeon");},16);
            else if(player.inventory.hasAvadaKedavra)
                setTimeout(function(){showDialogue("bossChoiceSpell");},16);
            else
                setTimeout(function(){showDialogue("bossChoiceNoSpell");},16);
        }
    },
    {
        id: "bossChoiceLeon",
        choices: [
            {
                text: "[Drink Leon Potion]",
                next: "leonPotion1"
            },
            {
                text: "[Attempt to defend yourself]",
                next: "bossDefend"
            },
            {
                text: "[Run away]",
                next: "bossRun"
            }
        ]
    },
    {
        id: "bossChoiceBoth",
        choices: [
            {
                text: "[Drink Leon Potion]",
                next: "leonPotion1"
            },
            {
                text: "[Use Shinigami Eyes]",
                next: "bossSpell"
            },
            {
                text: "[Attempt to defend yourself]",
                next: "bossDefend"
            },
            {
                text: "[Run away]",
                next: "bossRun"
            }
        ]
    },
    {
        id: "bossChoiceSpell",
        choices: [
            {
                text: "[Use Shinigami Eyes]",
                next: "bossSpell"
            },
            {
                text: "[Attempt to defend yourself]",
                next: "bossDefend"
            },
            {
                text: "[Run away]",
                next: "bossRun"
            }
        ]
    },
    {
        id: "bossChoiceNoSpell",
        choices: [
            {
                text: "[Attempt to defend yourself]",
                next: "bossDefend"
            },
            {
                text: "[Run away]",
                next: "bossRun"
            }
        ]
    },
    {
        id: "bossDefend",
        text: "You try to block Master Jareth-nort's meaty Darkness fists. Donald doesn't heal you in time. You die.",
        next: "gameOver"
    },
    {
        id: "bossRun",
        text: "You bolt for the exit, but you can't outrun the cicadas—or his Darkness. You die.",
        next: "gameOver"
    },
    {
        id: "bossSpell",
        text: "You stare at Master Jareth-nort with your Shinigami Eyes to read his name—leaving yourself wide open! He uses the opening to hit you with a lethal blow. You die.",
        next: "gameOver"
    },
    {
        id: "bossSpell2",
        text: "As the Darkness fades and the cicadas fall silent, the Fragment around you dissolves into light...",
        next: "bossSpell3"
    },
    {
        id: "bossSpell3",
        text: "The warmth of your bed greets you as you wake. Was it all a dream, or just another Fragment? Nipah~",
        next: "youWin"
    },
    {
        id: "youWin",
        text: "You Win!<br><br>I love you very very much <3",
        activate: function(){loadRoom(findRoom(-1,-1), 1,1);showDialogue("titlebuffer");}
    },



    // ///////////////////////////////////////
    //
    // Professor Shion Sonozaki
    //
    // ///////////////////////////////////////

    {
        id: "profUIntro",
        text: '"Hey there, kid! Want to help me out with a little personal... self-defense project?"',
        next: "profUIntroChoice"
    },
    {
        id: "profUIntroChoice",
        choices: [
            {
                text: "Yes",
                next: "profUIntroYes"
            },
            {
                text: "No",
                next: "profUIntroNo"
            },
            {
                text: "[Walk away]"
            }
        ]
    },
    {
        id: "profUIntroNo",
        text: '"Tch. Suit yourself. Come back if you change your mind."'
    },
    {
        id: "profUIntroYes",
        text: '"Nice! I\'m Shion Sonozaki. I\'m putting together a little stun gun—you know, for pesky club rivals and creepy villagers."',
        next: "profUIntroYes1"
    },
    {
        id: "profUIntroYes1",
        text: '"I\'m just missing three parts: a battery, some prongs, and a switch."',
        next: "profUIntroYes2"
    },
    {
        id: "profUIntroYes2",
        text: '"Get me those parts and I\'ll trade you this weird giant Keyblade I \'borrowed\' from some spiky-haired kid."',
        next: "profUIntroYes3"
    },
    {
        id: "profUIntroYes3",
        text: '"Trust me, it\'ll clear out those boys blocking the hallway in no time."',
        activate: function(){player.progress.startedRRB = true;}
    },
    {
        id: "profUIntroStarted",
        text: '"Still looking for that battery, prongs, and switch? Try checking the janitor\'s closet!"'
    },
    {
        id: "profUAllItems",
        text: '"Aha, you got all three! Battery, prongs, and a switch... *bzzzt!* Oh yeah, that\'s gonna sting."',
        next: "profUAllItems2"
    },
    {
        id: "profUAllItems2",
        text: '[Acquired Stolen Keyblade!]',
        activate: function(){player.inventory.hasRRBPotion = true;}
    },
    {
        id: "profUIntroPotion",
        text: '"Go swing that Keyblade at those boys blocking the hallway. Have fun!"'
    },



    // ///////////////////////////////////////
    //
    // Bully
    //
    // ///////////////////////////////////////

    {
        id: "bullyIntro",
        text: '"Organization Tunnel Snakes rule!"',
        next: "bullyIntro2"
    },
    {
        id: "bullyIntro2",
        text: '"We\'re the toughest Heartless gang in all of Key-namizawa! And we don\'t move for Nobody."',
        activate: function(){if(player.inventory.hasRRBPotion) setTimeout(function(){showDialogue("bullyChoice");},16); else setTimeout(function(){showDialogue("bullyNoOptions");},16);}
    },
    {
        id: "bullyChoice",
        choices: [
            {
                text: "[Use Stolen Keyblade]",
                next: "bullyUseRRB"
            },
            {
                text: "[Walk away]"
            }
        ]
    },
    {
        id: "bullyUseRRB",
        text: "You whip out the Stolen Keyblade and unleash a blinding flash of light!",
        next: "bullyUseRRB2"
    },
    {
        id: "bullyUseRRB2",
        text: "The boys scream, drop their snacks, and bolt out of the hallway.",
        activate: function(){reloadRoomWithState(1);}
    },
    {
        id: "bullyNoOptions",
        text: "It appears you can't get them to move right now. Maybe you need something with a little more... key-power?"
    },



    // ///////////////////////////////////////
    //
    // Misc
    //
    // ///////////////////////////////////////

    {
        id: "ronHer1",
        text: '"It\'s Key-vi-o-SA, not Key-vi-o-sa."',
        next: "ronHer2"
    },
    {
        id: "ronHer2",
        text: '"Stop it Ron, stop. You\'re gonna summon Oyashiro-sama."'
    },
    {
        id: "excaliburStudent",
        text: '"Professor Coco can be in two classrooms at once! She must have drawn a really advanced glyph!"'
    },
    {
        id: "treeIntro",
        text: '"What did the tree wear to the pool party?"',
        next: "treeIntroChoice"
    },
    {
        id: "treeIntroChoice",
        choices: [
            {
                text: "What?",
                next: "treeIntroAnswer"
            }
        ]
    },
    {
        id: "treeIntroAnswer",
        text: '"Swimming trunks."'
    },
    {
        id: "tree",
        text: '"You know, he never actually invited me to his pool party."'
    },
    {
        id: "doorLocked",
        text: "It's locked. If only you had a Key... blade."
    },
    {
        id: "unlockDoor",
        text: "You unlock the door with the Attic Key. *Click!* (No Keyblade beam required.)",
        activate: function(){reloadRoomWithState(1);}
    },
    {
        id: "dogWoof",
        text: "*bark* (Definitely not a Heartless.)",
        next: "dogChoice"
    },
    {
        id: "dogWhimper",
        text: "*whine*"
    },
    {
        id: "dogChoice",
        choices: [
            {
                text: "Woof!",
                next: "dogWoof"
            },
            {
                text: "Stupid dog!",
                next: "dogWhimper"
            },
            {
                text: "[Walk away]"
            }
        ]
    },
    {
        id: "planksIntro",
        text: "Just a bunch of wooden planks. Nothing suspiciously Hinamizawa-basement-like under here..."
    },
    {
        id: "planksMove",
        text: "You move the planks aside, revealing stairs into the basement.",
        activate: function(){reloadRoomWithState(1);}
    },
    {
        id: "belleDressers",
        text: "The dresser is filled with rope and cat ears.",
        next: "belleDressers2"
    },
    {
        id: "belleDressers2",
        text: "Nothing to see here."
    },
    {
        id: "bellePot",
        text: "There's a black notebook hidden inside... As you touch it, a cold, ominous presence washes over you.",
        next: "bellePot2"
    },
    {
        id: "bellePot2",
        text: '[Acquired The Death Note!]',
        activate: function(){player.inventory.hasRose = true;}
    },
    {
        id: "bird",
        text: '"Great. Everyone else is a Nobody off for the weekend, while I\'m stuck waiting for the Headmaster."',
        next: "bird2"
    },
    {
        id: "bird2",
        text: '"You drop one sea-salt ice cream on a guy\'s car and all the humans get mad at you."'
    }
];
