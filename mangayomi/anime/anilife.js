const mangayomiSources=[{id:1468990317,name:"Anilife",lang:"ko",baseUrl:"https://anilife01.tv",version:"1.1.21",isNsfw:!1,itemType:1,isManga:!1}],USER_AGENT="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36",DEFAULT_SITE="https://anilife01.tv",PREF_POPULAR="anilife_popular_rule_v1",PREF_LATEST="anilife_latest_rule_v1",PREF_SESSION="anilife_playback_session_v1",DAYS=["\uc6d4","\ud654","\uc218","\ubaa9","\uae08","\ud1a0","\uc77c"],STATUSES=["\uc644\uacb0","\ubc29\uc601\uc911","\ubc29\uc601\uc608\uc815"],SORTS=["latest","popular","score","name"],SORT_LABELS=["\ucd5c\uc2e0\uc21c","\uc778\uae30\uc21c","\ud3c9\uc810\uc21c","\uc774\ub984\uc21c"],YEARS=Array.from({length:44},(e,t)=>String(2026-t)).concat(["1981","1979","1977"]),TAGS=["\uc804\uccb4","\ucf54\ubbf8\ub514","\uc561\uc158","\ud310\ud0c0\uc9c0","\ub4dc\ub77c\ub9c8","\ub85c\ub9e8\uc2a4","\uc77c\uc0c1","\ubaa8\ud5d8","SF","\ucd08\uc790\uc5f0","\ubbf8\uc2a4\ud130\ub9ac","\uc5d0\uce58","\uc2a4\ud3ec\uce20","\uc74c\uc545","\uba54\uce74","\uc2ec\ub9ac","\ud638\ub7ec","\ub9c8\ubc95\uc18c\ub140","\uc2a4\ub9b4\ub7ec","\uc18c\ub144","\ud559\uc6d0"],RULE_ACTIONS=["\uc800\uc7a5\ud558\uc9c0 \uc54a\uc74c (\ud544\ud130 \uacb0\uacfc\ub9cc \ubcf4\uae30)","\ud604\uc7ac \uc870\uac74\uc744 \uc778\uae30 \ud0ed\uc5d0 \uc800\uc7a5","\ud604\uc7ac \uc870\uac74\uc744 \ucd5c\uc2e0 \ud0ed\uc5d0 \uc800\uc7a5","\uc778\uae30 \ud0ed\uc744 \uae30\ubcf8\uac12\uc73c\ub85c \ubcf5\uc6d0","\ucd5c\uc2e0 \ud0ed\uc744 \uae30\ubcf8\uac12\uc73c\ub85c \ubcf5\uc6d0","\ub450 \ud0ed \ubaa8\ub450 \uae30\ubcf8\uac12\uc73c\ub85c \ubcf5\uc6d0"],GENRES="\ucf54\ubbf8\ub514|\uc561\uc158|\ud310\ud0c0\uc9c0|\ub0a8\uc131 \uc8fc\uc778\uacf5|\ub4dc\ub77c\ub9c8|\uc5ec\uc131 \uc8fc\uc778\uacf5|\ub85c\ub9e8\uc2a4|\uc77c\uc0c1|\ubaa8\ud5d8|\ud559\uad50|SF|\ucd08\uc790\uc5f0|\uc8fc\ub85c \uc5ec\uc131 \uce90\uc2a4\ud2b8|\uc774\uc131\uc560|\uc18c\ub144 \ub9cc\ud654|\ub9c8\ubc95|\uc559\uc0c1\ube14 \uce90\uc2a4\ud2b8|\ube44\uadf9|\uc8fc\ub85c \uccad\uc18c\ub144 \uce90\uc2a4\ud2b8|\ucfe0\ub370\ub808|\ubbf8\uc2a4\ud130\ub9ac|CGI|\uc8fc\ub85c \uc5b4\ub978 \uce90\uc2a4\ud2b8|\uc288\ud37c \ud30c\uc6cc|\uccad\ub144|\ub3c4\uc2dc \ud310\ud0c0\uc9c0|\uc131\uc7a5\uae30|\uc5d0\ud53c\uc18c\ub515|\uc8fc\ub85c \ub0a8\uc131 \uce90\uc2a4\ud2b8|\uadc0\uc5ec\uc6b4 \uc18c\ub140\ub4e4\uc758 \uadc0\uc5ec\uc6b4 \uc77c\uc0c1|\ub204\ub4dc|\uac80\uc220|\uc774\uc138\uacc4|\uc5ec\uc131 \ud558\ub818|\uc545\ub9c8|\ub3c4\uc2dc|\uace0\uc5b4|\uc5d0\uce58|\uc0ac\ub791\uc758 \uc0bc\uac01\ud615|\uce24\ub370\ub808|\ud559\uad50 \ud074\ub7fd|LGBTQ+ \uc8fc\uc81c|\ucd1d|\ud328\ub7ec\ub514|\uc2a4\ud3ec\uce20|\uc544\uc774\ub3cc|\uc804\uc7c1|\uc548\ud2f0 \ud788\uc5b4\ub85c|\uc77c|\uad70\uc0ac|\ucca0\ud559|\uc74c\uc545|\ub54c\ub9bc \uac1c\uadf8|\uc5ed\uc0ac|\ubcc0\uc2e0|\ubcf5\uc218|\uba54\uce74|\ub3d9\ubb3c|\uc2dc\uac04 \uc870\uc791|\uad34\uc0c1\ud55c \ucf54\ubbf8\ub514|\uc2ec\ub9ac|\uc815\uce58|\uc2dc\uac04 \uac74\ub108\ub6f0\uae30|\uc678\uad6d|\uba54\ud0c0|\uc2e0\ub4e4|\uc131\uc804\ud658|\uac00\uc815 \uc0dd\ud65c|\uc74c\ubaa8|\uc774\uc57c\uc2dc\ucf00\uc774|\uc678\uacc4\uc778|\uae30\uc5b5\uc0c1\uc2e4|\uce58\ube44|\ubc94\uc8c4|\uc2dc\uace8|\ub85c\ubd07|\ub9c8\uc774 \ud1b0\ubcf4\uc774|\ucc3e\uc740 \uac00\uc871|\uae30\uc5b5 \uc870\uc791|\ub3d9\ubb3c\uadc0 \uc778\uac04|\uc74c\uc2dd|\uc30d\ub465\uc774|\uc655\ub530|\uc5ec\ud589|\ud638\ub7ec|\ud658\uc0dd|\ubc14\ub514 \ud638\ub7ec|\uc6b0\uc8fc|\uc6a9|\uc18c\ub140 \ub9cc\ud654|\uc8fc\ub85c \uc544\uc774 \uce90\uc2a4\ud2b8|\uc778\uacf5 \uc9c0\ub2a5|\uad34\ubb3c \uc18c\ub140|\ud0d0\uc815|\uc5f0\ub839 \ucc28\uc774|\uc790\uc0b4|\ud3ec\uc2a4\ud2b8 \uc544\ud3ec\uce7c\ub9bd\ud2f1|\uc2e0\ud654|\ud615\ud0dc \ubcc0\ud658|\uc624\ud0c0\ucfe0 \ubb38\ud654|\ubcd1\ub82c \uc6b0\uc8fc|\uba54\uc774\ub4dc|\ube44\ub514\uc624 \uac8c\uc784|\uc720\ub839|\uc720\ub9ac|\uc580\ub370\ub808|\ubb34\uc220|BL|\uc0dd\uc874|\ub514\uc2a4\ud1a0\ud53c\uc544|\uacbd\ucc30|\uac08\uc0c9 \ud53c\ubd80|\ub9ac\uc5bc \ub85c\ubd07|\uc694\uad34|\ub9c8\ubc95\uc18c\ub140|\uad50\uc721|\uc804\uccb4 CGI|\uc5d8\ud504|\uc785\uc591|\uc624\uc870\uc6b0-\uc0ac\ub9c8|\uace0\uc544|\uc554\uc0b4\uc790|\uadc0\uc5ec\uc6b4 \uc18c\ub144\ub4e4\uc758 \uadc0\uc5ec\uc6b4 \uc77c\uc0c1|\ub2e4\uc911 \uc778\uaca9|\uc7a5\uc560|\uc288\ud37c \ub85c\ubd07|\uc2a4\ub9b4\ub7ec|\uc5b4\ub9b0\uc774|\uc778\uac04\ud654|\ubc40\ud30c\uc774\uc5b4|\uc5f0\ub839 \uac10\uc18c|\uc131\ubcc4 \ubcc0\ud658|\ud14c\ub7ec\ub9ac\uc998|\uc591\uc131\uc560\uc790|\ub300\ud615 \uad34\uc218|\ub9c8\ub140|\uc7ac\ud65c|\uace0\uc591\uc774\uadc0 \uc778\uac04|\uc5f0\uae30|\ub3c4\ub9dd\uc790|\ube44\uc2dc\uac04 \uc21c\uc11c|\ubc34\ub4dc|\uac00\uc0c1 \uc138\uacc4|\uc6b0\uc8fc \uacf5\ud3ec|\uc885\uad50|\uc0ac\ubb34\ub77c\uc774|\uc911\uc774\ubcd1|\uc9dd\uc0ac\ub791|\uc783\uc5b4\ubc84\ub9b0 \ubb38\uba85|\uac15\uac04|\ub2cc\uc790|\ubc30\ud2c0 \ub85c\uc584|\ubd88\ub7c9\ubc30|\uc288\ud37c\ud788\uc5b4\ub85c|\ud48d\uc790|\ub300\ud559|\ubba4\uc9c0\uceec|\uc591\uad81|\ub358\uc804|\uac04\ucca9|\uc120\ubc15|\uc880\ube44|\ud1a0\ucfe0\uc0ac\uce20|\ud788\ud0a4\ucf54\ubaa8\ub9ac|\uadc0\uc544\ub798|\uad50\uc0ac|\ub0a8\uc131 \ud558\ub818|\ub178\uc608 \uc81c\ub3c4|\ub9c8\uc57d|\ud3a8\ubcf4\uc774|\ub304\uc2f1|\uc0ac\ud6c4\uc138\uacc4|\uc804\ud30c|\ucc9c\uc0ac|\uae30\ucc28|\uc0ac\uc774\ubc84\ud391\ud06c|\uc18c\ub144|\ub4dc\ub85c\uc789|\uc655\uc2e4 \uc5c5\ubb34|\uac31\ub2e8|\uc57c\uc678|\ud658\uacbd|\uceec\ud2b8|\uc5b8\uc5b4 \uc7a5\ubcbd|\uacc4\uae09 \ud22c\uc7c1|\uadfc\uce5c\uc0c1\uac04|\uc2dc\ub300\ucc29\uc624\uc131|\uc6b4\ub3d9|\uc218\uc591|\uc57c\uad6c|\uc870\uc138\uc774|\uce74\ub4dc \uc804\ud22c|\uad34\ubb3c \uc18c\ub144|\ud574\uc548|\uc2e0\uccb4 \uad50\ud658|\uc2a4\ud300\ud391\ud06c|\uc624\ud1a0\ubc14\uc774|\ud559\uc6d0|\uc57c\ucfe0\uc790|\uacb0\ud63c|\ub3d9\ud654|\ubb34\ub140|\uc11c\uc2a4\ud39c\uc2a4|\uc694\uc815|\ud2b8\ub79c\uc2a4\uc820\ub354|\uc9d1\uc0ac|\ucf54\uc2a4\ud504\ub808|\ud074\ub860|\uc0ac\uc774\ubcf4\uadf8|\uc2a4\ucf08\ub808\ud1a4|\ud06c\ub85c\uc2a4\uc624\ubc84|\uacbd\uc81c|\ubc14|\ub9c8\ud53c\uc544|\uace0\ubb38|\ub18d\uc5c5|\uc758\ud559|\uc8fd\uc74c\uc758 \uac8c\uc784|\uc911\uc138\ud48d|\uc2a4\ud398\uc774\uc2a4 \uc624\ud398\ub77c|\uc790\ub3d9\ucc28|\uae30\uc219\ud559\uad50|\ud56d\uacf5|\ud574\uc801|\ub3c4\ubc15|\uc0ac\uc9c4|\uae00\uc4f0\uae30|\uc545\ub2f9|\uc18c\uc6d0\ud574\uc9c4 \uac00\uc871|\uc218\uc601|\uace0\ube14\ub9b0|\uc9c1\uc7a5 \uc5ec\uc131|\uc2dd\uc778\uc99d|\uc8fc\ub85c \ub3d9\ubb3c \ucd9c\uc5f0|\ub85c\ud1a0\uc2a4\ucf54\ud551|\uc2dc\uc810|\uc5d0\uc774\uc820\ub354|\uc815\ub7b5 \uacb0\ud63c|\uace0\uc804 \ubb38\ud559|\ucc3d\uc220|\uac15\ub839\uc220|\ub09a\uc2dc|\uc218\ub140|\uc655\uad6d \uacbd\uc601|\uac10\uc625|\ub300\uc720\ud589|\uc18c\ud504\ud2b8\uc6e8\uc5b4 \uac1c\ubc1c|\uc99d\uac15 \ud604\uc2e4|\ucd95\uad6c|\ub18d\uad6c|\uc0ac\ub9c9|\ud328\uc158|\ub291\ub300\uc778\uac04|\uc131\uc778 \uce90\uc2a4\ud2b8|\ud070 \uac00\uc2b4|\ud14c\ub2c8\uc2a4|\uc2dc\uac04 \ub8e8\ud504|\ub290\uc640\ub974|\uc778\uc5b4|\ucd08\ub2a5\ub825|\ub9c8\uc791|\ubbf8\uc2dd|\uc124\uacbd|\uc911\uad6d \uc560\ub2c8|\uc5f0\uae08\uc220|\uc0ac\ubb34\uc2e4|\ubc84\uce04\uc5bc \uc720\ud29c\ubc84|\uc11c\ud050\ubc84\uc2a4|\ubb34\uc131\uc560|\ucc9c\ubb38\ud559|\ud53c\ud2b8\ub2c8\uc2a4|\ud63c\uc131 \ud558\ub818|\uc6d0\uc22d\uc774|\uc800\uc8fc|\ud0f1\ud06c|\ud1f4\ub9c8|\uad11\uace0|\ub450\ub77c\ud55c|\ubb34\uc9c1|\ubc00\ub9ac\ud130\ub9ac|\ubc30\uad6c|\ubc94\uc8c4 \uc870\uc9c1|\uc11c\ucee4\uc2a4|\uacf5\ub8e1|\ub2e4\uc790\uc5f0\uc560|\ubb34\ucc44\uc0c9|\ubc1c|GL|\ubcf5\uc2f1|\uc778\uc139\ud0a4|\uc790\uc704|\ud0a4\uba54\ub77c|\ud50c\ub798\uc2dc|\ub808\uc2ac\ub9c1|\uc7a5\uae30|\ub124\ud1a0\ub77c\ub808|\ub9c8\uc870\ud788\uc998|\uc18d\ubc15|\uc544\uc774\uc2a4 \uc2a4\ucf00\uc774\ud305|\ud3ec\uc2dd|\ubb34\ud611|\uc18c\ub140|\uc591\uc721|\uc5ec\uad00|\uc624\uc774\ub780|\uc6d0\uc608|\ub3d9\uac70|\ub808\uc2a4\ud1a0\ub791|\uc120\uc9d1|\ud3b8\uc758\uc810|\ud63c\ud569 \ub9e4\uccb4|\ub0ad\uafbc|\ub300\ub9ac \uc804\ud22c|\ubcf4\ub4dc \uac8c\uc784|\uc0dd\ubb3c \uae38\ub4e4\uc774\uae30|\uc544\ubc29\uac00\ub974\ub4dc|\uc6f9\ud230\uc6d0\uc791|\uc790\uc5f0 \uc7ac\ud574|\uc790\uc804\uac70 \uacbd\uc8fc|\uc815\uc9c0 \ubaa8\uc158|\uce58\uc5b4\ub9ac\ub529|\ud0c1\uad6c|\ub300\ud654 \uc5c6\uc74c|\ubaa8\uacc4\uc0ac\ud68c|\uc18c\ubc29\uad00|\uc57c\uc678 \ud65c\ub3d9|\uc5b4\ubc18 \ud310\ud0c0\uc9c0|\uc5d0\uc5b4\uc18c\ud504\ud2b8|\uc720\ub3c4|\uce74\ub8e8\ud0c0|\ud30c\ucfe0\ub974|Swordplay|\uba54\uc774\ud06c\uc5c5|\uc0bc\ud569\ud68c|\uc2e0\uccb4 \uc774\ubbf8\uc9c0|\uc790\uc11c\uc804\uc801|e\uc2a4\ud3ec\uce20|\uac00\uc9dc \uc5f0\uc560|\uace0\ub300 \uc911\uad6d|\uace1\uc608|\uace8\ud504|\ubc30\ub4dc\ubbfc\ud134|\uc0ac\ub514\uc998|\uc11c\ud551|\uc2a4\ucfe0\ubc84 \ub2e4\uc774\ube59|\uc2ec\ub9ac \uc131\uc801|Medieval|\uc218\uc0c1\uc791|\uc2a4\ucf00\uc774\ud2b8 \ubcf4\ub4dc|\uc601\ud654 \uc81c\uc791|\uc9c1\uc7a5|\ud3ec\ucee4|\ud558\ub818|Ensemble Cast|Episodic|Family Life|MILF|Slapstick|\ub4f1\uc0b0|\ub77d \uc74c\uc545|\ube44\ub85c\ub9e8\ud2f1|\uc11c\uc608|\uc2dc\uac04\uc5ec\ud589|\uce58\uc720|Acting|Chibi|Politics|Primarily Child Cast|\uace0\uc804 \uc74c\uc545|\ub808\uc774\uc2f1|\uc57c\uc0dd|\uc624\ud0c0\ucfe0|\uc778\ud615\uadf9|\uc808\ub2e8|\ucc98\ub140\uc131|\ucd09\uc218|\ucf04\ud0c0\uc6b0\ub85c\uc2a4|\ud06c\ub85c\uc2a4\ub4dc\ub808\uc2f1|\ud3a8\ub3d4|Cute Girls Doing Cute Things|Foreign|Gods|Guns|Henshin|Kuudere|LGBTQ+|Primarily Male Cast|Travel|\ub7ed\ube44|\ubba4\uc9c0\uceec \uadf9\uc7a5|\uc5d0\ub85c \uad6c\ub85c|\uc758\uc778\ud654|\uc778\uac04 \uc560\uc644\ub3d9\ubb3c|\ucea0\ud551|\ud611\ubc15|Found Family|Nudity|Police|Rehabilitation|Rural|\uac8c\uc784|\uacf5\uc5f0\uc608\uc220|\uacfc\ub3c4\ud55c \uc131\uc695|\uadf8\ub8f9 \uc139\uc2a4|\uae08|\ub77c\ud06c\ub85c\uc2a4|\ub7ec\ube0c \ub77c\uc774\ube0c|\ub9e4\ucd98|\ubb3c\ub180\uc774|\uc14b\ud2b8 \uc139\uc2a4|\uc2a4\ubaa8|\uc544\ub3d9|\uc784\uc2e0|\uc784\uc2e0\ud55c|\ud300 \uc2a4\ud3ec\uce20|\ud578\ub4dc\ubcfc|\ud578\ub4dc\uc7a1|1\uc778\uac70\uc8fc|Anthropomorphism|Cute Boys Doing Cute Things|Cyborg|Fairy|Ghost|Idol|Religion|Royal Affairs|Terrorism|Tomboy|Tsundere|\uac00\uba74\ub77c\uc774\ub354|\uac1c\uadf8|\uac78\uc988 \uc564 \ud310\ucc98|\uace0|\uacf5\uac01\uae30\ub3d9\ub300|\uad6c\ucd9c|\ub098\uc774\ucc28|\ubbf8\uc2dd\ucd95\uad6c|\ubc45 \ub4dc\ub9bc|\ubcf4\uceec \uc2e0\uc2a4|\uc131\ubcc4\uc804\ud658|\uc18c\ub144\ud0d0\uc815 \uae40\uc804\uc77c|\uc218\uc758\uc0ac|\uc544\uc774\ub3cc\ub9ac\uc26c|\uc544\ud5e4\uac00\uc624|\uc5ec\uc131|\uc624\uc18c\ub9c8\uce20 \uc0c1|\uc6d0\uc8fc\ubbfc \ubb38\ud654|\uc804\ub7b5\uac8c\uc784|\uc9f1\uad6c\ub294 \ubabb\ub9d0\ub824|\uccab \uacbd\ud5d8|\ud2f4\uc988 \ub7ec\ube0c|4\ucef7 \ub9cc\ud654|Biographical|Chimera|Class Struggle|College|Crime|Cyberpunk|Dancing|Dragons|Dungeon|Elf|Environmental|Fairy Tale|Fashion|Food|Full CGI|Gender Bending|Hikikomori|Indigenous Cultures|Kemonomimi|Kingdom Management|Mermaid|Meta|Musical Theater|Ojou-sama|Robots|School Club|Shrine Maiden|Steampunk|Surreal Comedy|Tanned Skin|Teacher|Witch|Yakuza|\uac00\uc2b4 \uc131\uad50|\uacf5\uacf5 \uc139\uc2a4|\uadc0\uba78\uc758 \uce7c\ub0a0|\uae30\ub3d9\uacbd\ucc30 \ud328\ud2b8\ub808\uc774\ubc84|\ub098\uc758 \ud788\uc5b4\ub85c \uc544\uce74\ub370\ubbf8\uc544|\ub0a8\uc131 \uc784\uc2e0|\ub178\ub144 \uc8fc\uc778\uacf5|\ub2e4\uac01\uad00\uacc4|\uba54\ud0c8 \uc74c\uc545|\ubaa8\ub178\uac00\ud0c0\ub9ac|\ubc14\uc774\ud0b9|\ubc31\ud569|\ubc34\ub300\uc9c8|\uc0ac\ud0a4|\uc138\uc77c\ub7ec\ubb38".split("|"),dayName=e=>(DAYS.includes(e)?e:"\uc77c")+"\uc694\uc77c",nfkc=e=>{const t=String(null==e?"":e);try{return t.normalize("NFKC")}catch(e){return t}},squash=e=>nfkc(e).toLowerCase().replace(/\s+/g,""),unique=e=>[...new Set(e)],param=e=>encodeURIComponent(e).replace(/%2C/gi,","),siteAddress=e=>{const t=String(e).trim().replace(/\/+$/,"");if(!/^https?:\/\/[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?(?::[0-9]{1,5})?$/i.test(t))throw new Error("http:// \ub610\ub294 https://\ub85c \uc2dc\uc791\ud558\ub294 \uc0ac\uc774\ud2b8 \uc8fc\uc18c\ub97c \uc785\ub825\ud574 \uc8fc\uc138\uc694.");const r=/:(\d+)$/.exec(t)?.[1];if(r&&(Number(r)<1||Number(r)>65535))throw new Error("\uc62c\ubc14\ub978 \ud3ec\ud2b8 \ubc88\ud638\ub97c \uc785\ub825\ud574 \uc8fc\uc138\uc694.");return t},cleanRule=e=>({genres:unique((e.genres||[]).filter(e=>String(e).trim())),years:unique((e.years||[]).filter(e=>/^\d{4}$/.test(e))),statuses:unique((e.statuses||[]).filter(e=>STATUSES.includes(e))),days:unique((e.days||[]).filter(e=>DAYS.includes(e))),sort:SORTS.includes(e.sort)?e.sort:"latest"}),defaultRule=()=>cleanRule({}),encodeRule=e=>{const t=cleanRule(e);return[t.genres,t.years,t.statuses,t.days].map(e=>e.join(",")).join("|")+"|"+t.sort},decodeRule=e=>{const t=String(null==e?"":e);if(!t.trim())return null;const r=t.split("|");if(r.length<5)return null;const s=e=>r[e].split(",").filter(e=>e.trim());return cleanRule({genres:s(0),years:s(1),statuses:s(2),days:s(3),sort:r.slice(4).join("|")})},describeRule=e=>{const t=cleanRule(e),r=(e,t)=>0===t.length?`${e} \uc804\uccb4`:t.length<=3?`${e} ${t.join(", ")}`:`${e} ${t.slice(0,3).join(", ")} \uc678 ${t.length-3}\uac1c`,s=SORT_LABELS[SORTS.indexOf(t.sort)]||"\ucd5c\uc2e0\uc21c";return[r("\uc7a5\ub974",t.genres),r("\uc5f0\ub3c4",t.years.map(e=>`${e}\ub144`)),r("\uc0c1\ud0dc",t.statuses),r("\uc694\uc77c",t.days.map(dayName)),s].join(" / ")};class DefaultExtension extends MProvider{get supportsLatest(){return!0}get baseUrl(){let e="";try{e=String((new SharedPreferences).get("base_url")||"").trim()}catch(e){}return siteAddress(e||DEFAULT_SITE)}getHeaders(e){const t=e?String(e).match(/^https?:\/\/[^\/?#]+/):null,r=t?t[0]:this.baseUrl;return{"User-Agent":USER_AGENT,Accept:"application/json, text/plain, */*","Accept-Language":"ko-KR,ko;q=0.9,en;q=0.8",Referer:e||`${r}/`,Origin:r}}get client(){return this._client||(this._client=new Client({timeout:25,connectTimeout:10}))}async fetch(e,t){const r=await this.client.get(e,this.getHeaders(t));if(r.statusCode<200||r.statusCode>=300)throw new Error(`HTTP ${r.statusCode}: ${e}`);return String(r.body??"")}async json(e,t){const r=await this.fetch(e,t);try{return JSON.parse(r)}catch(t){throw new Error(`\uc560\ub2c8\ub77c\uc774\ud504 \uc751\ub2f5\uc744 \uc77d\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4: ${e}`)}}abs(e){const t=String(e||"");return/^https?:\/\//.test(t)?t:t.startsWith("/")?this.baseUrl+t:`${this.baseUrl}/${t}`}toItem(e){const t="\uc644\uacb0"===e.status?1:"\ubc29\uc601\uc911"===e.status?0:5;return{name:String(e.title||""),link:String(e.id),imageUrl:e.image?String(e.image).startsWith("http")?String(e.image):this.baseUrl+e.image:"",author:String(e.studio||""),artist:"",genre:Array.isArray(e.genres)?e.genres.map(String):[],description:String(e.description||""),status:t}}catalogUrl(e,t,r,s){const a=cleanRule(t);let i=`${this.baseUrl}/api/anime?page=${e}&limit=24&sort=${param(a.sort)}`;return r&&(i+=`&scope=${param(r)}`),s&&String(s).trim()&&(i+=`&q=${param(s)}`),a.genres.length&&(i+=`&genre=${param(a.genres.join(","))}`),a.years.length&&(i+=`&year=${param(a.years.join(","))}`),a.statuses.length&&(i+=`&status=${param(a.statuses.join(","))}`),a.days.length&&(i+=`&day=${param(a.days.join(","))}`),i+"&v=catalog-media-2"}async catalog(e,t,r=null,s=null,a=null){const i=await this.json(this.catalogUrl(e,t,r,s),a||`${this.baseUrl}/tags`),n=Array.isArray(i?.items)?i.items:[],l=Number(i?.pagination?.pages)||1;return{list:n.map(e=>this.toItem(e)),hasNextPage:e<l}}savedRule(e){try{return decodeRule((new SharedPreferences).getString(e,""))}catch(e){return null}}now(){return Date.now()}async getPopular(e){const t=this.savedRule(PREF_POPULAR);return t?this.catalog(e,t):this.catalog(e,{...defaultRule(),sort:"popular"})}getLatestUpdates(e){const t=this.savedRule(PREF_LATEST);return t?this.catalog(e,t):this.catalog(e,defaultRule(),"updates",null,`${this.baseUrl}/update`)}getFilterList(){const e=(e,t,r)=>({type_name:"SelectFilter",type:e,name:t,state:0,values:r.map(([e,t])=>({type_name:"SelectOption",name:t,value:e}))}),t=(e,t,r)=>({type_name:"GroupFilter",type:e,name:t,state:r.map(([e,t])=>({type_name:"CheckBox",type:e,name:t,value:e,state:!1}))}),r=e=>({type_name:"HeaderFilter",name:e}),s=(e,t)=>{const r=this.savedRule(e);return r?describeRule(r):t};return[e("tag","\ube60\ub978 \ud0dc\uadf8",TAGS.map(e=>[e,e])),t("genre","\uc7a5\ub974 (\ubcf5\uc218 \uc120\ud0dd \xb7 \uc120\ud0dd \uc5c6\uc74c=\uc804\uccb4)",GENRES.map(e=>[e,e])),t("year","\uc5f0\ub3c4 (\ubcf5\uc218 \uc120\ud0dd \xb7 \uc120\ud0dd \uc5c6\uc74c=\uc804\uccb4)",YEARS.map(e=>[e,`${e}\ub144`])),t("status","\uc0c1\ud0dc (\ubcf5\uc218 \uc120\ud0dd \xb7 \uc120\ud0dd \uc5c6\uc74c=\uc804\uccb4)",STATUSES.map(e=>[e,e])),t("day","\uc694\uc77c (\ubcf5\uc218 \uc120\ud0dd \xb7 \uc120\ud0dd \uc5c6\uc74c=\uc804\uccb4)",DAYS.map(e=>[e,dayName(e)])),e("sort","\uc815\ub82c",SORTS.map((e,t)=>[e,SORT_LABELS[t]])),{type_name:"SeparatorFilter"},r("\uc870\uac74\uc744 \uace0\ub978 \ub4a4 \ud544\ud130\ub97c \ub204\ub974\uba74 \uc120\ud0dd\ud55c \ud0ed\uc5d0 \uc800\uc7a5\ub429\ub2c8\ub2e4."),r("\ud604\uc7ac \uc778\uae30: "+s(PREF_POPULAR,"\uc804\uccb4 / \uc778\uae30\uc21c")),r("\ud604\uc7ac \ucd5c\uc2e0: "+s(PREF_LATEST,"\ucd5c\uadfc \uc5c5\ub370\uc774\ud2b8 / \ucd5c\uc2e0\uc21c")),e("rule","\uc778\uae30/\ucd5c\uc2e0 \ud0ed \uaddc\uce59",RULE_ACTIONS.map((e,t)=>[String(t),e]))]}filterValue(e,t,r=""){const s=(e||[]).find(e=>e.type===t);return s?s.values?.[s.state]?.value??r:r}checked(e,t){const r=(e||[]).find(e=>e.type===t);return Array.isArray(r?.state)?r.state.filter(e=>!0===e.state||1===e.state).map(e=>e.value):[]}ruleFrom(e){const t=this.filterValue(e,"tag","\uc804\uccb4");return cleanRule({genres:(t&&"\uc804\uccb4"!==t?[t]:[]).concat(this.checked(e,"genre")),years:this.checked(e,"year"),statuses:this.checked(e,"status"),days:this.checked(e,"day"),sort:this.filterValue(e,"sort","latest")})}saveRule(e,t){const r=parseInt(this.filterValue(e,"rule","0"),10);if(!r)return;const s=new SharedPreferences;1===r&&s.setString(PREF_POPULAR,encodeRule(t)),2===r&&s.setString(PREF_LATEST,encodeRule(t)),3!==r&&5!==r||s.setString(PREF_POPULAR,""),4!==r&&5!==r||s.setString(PREF_LATEST,"")}matching(e,t){const r=new Set,s=e.list.filter(e=>!(!squash(e.name).includes(t)&&!squash(e.author).includes(t)||r.has(e.link))&&(r.add(e.link),!0));return{list:s,hasNextPage:e.hasNextPage&&s.length>0}}async search(e,t,r){const s=this.ruleFrom(r),a=squash(e);if(!a)return 1===t&&this.saveRule(r,s),this.catalog(t,s);const i=nfkc(e).trim().replace(/\s+/g," "),n=this.matching(await this.catalog(t,s,null,i),a);if(n.list.length||t>1)return n;if(a.length>=3){const e=a.length<6?2:3,t=unique(Array.from({length:a.length-e+1},(t,r)=>a.slice(r,r+e)));for(const e of t){const t=this.matching(await this.catalog(1,s,null,e),a);if(t.list.length)return{list:t.list,hasNextPage:!1}}}return{list:[],hasNextPage:!1}}async item(e){const t=await this.json(`${this.baseUrl}/api/anime/${encodeURIComponent(e)}?v=playback-policy-v2`,`${this.baseUrl}/content/${encodeURIComponent(e)}/1`);if(!t||"object"!=typeof t.item||null===t.item)throw new Error("\uc791\ud488 \uc815\ubcf4\ub97c \ucc3e\uc744 \uc218 \uc5c6\uc2b5\ub2c8\ub2e4.");return t.item}async getDetail(e){const t=String(e||"").trim();if(!t)throw new Error("\uc62c\ubc14\ub978 \uc791\ud488 \uc8fc\uc18c\uac00 \uc544\ub2d9\ub2c8\ub2e4.");const r=await this.item(t);return{...this.toItem(r),chapters:this.episodes(r)}}episodes(e){return(Array.isArray(e.episodes)?e.episodes:[]).filter(e=>e&&e.playable&&"string"==typeof e.playbackUrl&&e.playbackUrl.trim()).map(e=>({number:Number(e.number)||0,name:`${Number(e.number)||0}\ud654`+(e.title&&String(e.title).trim()?` \xb7 ${String(e.title).trim()}`:""),url:e.playbackUrl.trim(),dateUpload:null,scanlator:null})).sort((e,t)=>t.number-e.number).map(({number:e,...t})=>t)}episodeUrl(e){const t=String(e||"").replace(/^\/+|\/+$/g,"").split("/");return t.length<4?`${this.baseUrl}/`:`${this.baseUrl}/content/${t[2]}/${t[3]}`}headerValues(e,t){const r=Object.keys(e||{}).find(e=>e.toLowerCase()===t.toLowerCase()),s=r?e[r]:null;return null==s?[]:Array.isArray(s)?s.map(String):String(s).split(/,(?=\s*[^;,=\s]+=)/)}async playbackSession(e){const t=this.baseUrl,r=this._session||this.storedSession();if(r&&r.origin===t&&1e3*r.expiresAt>this.now()+3e4)return r;const s={...this.getHeaders(e),"X-Anilife-Player":"1","Content-Type":"application/x-www-form-urlencoded"},a=await this.client.post(`${t}/api/playback/session`,s,"");let i={};try{i=JSON.parse(String(a.body??""))||{}}catch(e){}const n=a.statusCode>=200&&a.statusCode<300&&"string"==typeof i.token&&i.token.trim()?i.token.trim():"";if(!n)throw new Error(i.error||`\uc7ac\uc0dd \uad8c\ud55c\uc744 \ud655\uc778\ud558\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4 (HTTP ${a.statusCode})`);const l=this.headerValues(a.headers,"Set-Cookie").map(e=>e.split(";")[0].trim()).filter(e=>e.includes("=")),o={origin:t,token:n,cookie:l.length?l.join("; "):null,expiresAt:Number(i.expiresAt)||0};return this._session=o,this.storeSession(o),o}storedSession(){try{const e=JSON.parse((new SharedPreferences).getString(PREF_SESSION,"")||"null");return e&&"string"==typeof e.token&&e.token?e:null}catch(e){return null}}storeSession(e){try{(new SharedPreferences).setString(PREF_SESSION,e?JSON.stringify(e):"")}catch(e){}}async playback(e,t){let r=`HTTP ?: ${e}`;for(let s=0;s<2;s++){const a=await this.playbackSession(t),i={...this.getHeaders(t),"X-Anilife-Playback":a.token,"X-Anilife-Delivery":"source-v1"};a.cookie&&(i.Cookie=a.cookie);const n=await this.client.get(`${a.origin}${e}?request=${this.now()}-${s}`,i);let l=null;try{l=JSON.parse(String(n.body??""))}catch(e){}if(n.statusCode>=200&&n.statusCode<300&&l&&"object"==typeof l)return l;r=l&&l.error||`HTTP ${n.statusCode}: ${e}`,this._session=null,this.storeSession(null)}throw new Error(r)}async getVideoList(e){let t=String(e||"").trim();t.startsWith("/")||(t="/"+t);const r=this.episodeUrl(t),s=await this.playback(t,r),a={...this.getHeaders(r),Accept:"*/*"},i=s.subtitleUrl&&String(s.subtitleUrl).trim()?[{file:this.abs(s.subtitleUrl),label:"\uc0ac\uc774\ud2b8 \uc790\ub9c9"}]:[],n=async(e,t)=>{let r=e;if(/\.m3u8(?:[?#]|$)/i.test(e)){if("function"!=typeof createHlsProxyUrl)throw new Error("\uc560\ub2c8\ub77c\uc774\ud504 \uc7ac\uc0dd\uc5d0\ub294 \ucd5c\uc2e0 Mangayomi\uac00 \ud544\uc694\ud569\ub2c8\ub2e4. \uc571\uc744 \uc5c5\ub370\uc774\ud2b8\ud574 \uc8fc\uc138\uc694.");if(r=await createHlsProxyUrl(e,a),"string"!=typeof r||!/^http:\/\/127\.0\.0\.1:\d+\//.test(r))throw new Error("HLS \ud504\ub85d\uc2dc\ub97c \uc2dc\uc791\ud558\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4. Mangayomi\ub97c \uc5c5\ub370\uc774\ud2b8\ud574 \uc8fc\uc138\uc694.")}return{url:r,originalUrl:e,quality:t,headers:a,subtitles:i}},l=[],o="string"==typeof s.videoUrl&&s.videoUrl.trim()?s.videoUrl.trim():"";o&&l.push(await n(this.abs(o),"\uc790\ub3d9 (HLS)"));const u="string"==typeof s.backupUrl&&s.backupUrl.trim()?s.backupUrl.trim():"";if(u&&u!==o&&l.push(await n(this.abs(u),"\ubcf4\uc870 \uc601\uc0c1")),!l.length)throw new Error(s.error||"\uc601\uc0c1 \uc8fc\uc18c\ub97c \ubc1b\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4.");return l}getPageList(){throw new Error("\uc560\ub2c8 \uc18c\uc2a4\uc785\ub2c8\ub2e4.")}getSourcePreferences(){return[{key:"base_url",editTextPreference:{title:"\uc0ac\uc774\ud2b8 \uc8fc\uc18c",summary:`\uc804\uccb4 \uc0ac\uc774\ud2b8 \uc8fc\uc18c\ub97c \uc785\ub825\ud569\ub2c8\ub2e4. \ube44\uc6b0\uba74 \uae30\ubcf8 \uc8fc\uc18c(${DEFAULT_SITE})\ub85c \ub3cc\uc544\uac11\ub2c8\ub2e4.`,value:DEFAULT_SITE,dialogTitle:"\uc0ac\uc774\ud2b8 \uc8fc\uc18c",dialogMessage:`\uc608: ${DEFAULT_SITE}/`}}]}}


/* RR-Jo 신호등 엔진(1.0.13: Cloudflare를 안 쓰는 소스(티비착 등)는 진짜 확인창을 봤을 때만 Cloudflare 안내를 띄움. 그 밖의 오류(HTTP 403 등)는 원래 오류 문구 그대로. 1.0.12: 설정 화면에 덧붙이던 "지금 쓰는 주소"·"점검 끄기" 줄을 뺌. 망가요미 0.9.615에서 이 줄 때문에 소스를 누르거나 설정을 열면 앱이 튕겼음. 1.0.11: 요청이 끝난 뒤에도 7초 타이머가 남아 있다가, 앱이 소스를 닫은 뒤 터지며 앱이 통째로 튕기는 폰이 있음 → 요청이 끝나면 타이머를 바로 지우고, 지울 수 없는 앱에선 타이머를 아예 안 씀. 설정에 "자동 주소 점검 끄기" 추가. 1.0.10: 소스를 누르면 목록·최신 요청이 동시에 들어와 각자 숨은 웹뷰+주소 100개 탐색을 따로 돌려 폰에 따라 앱이 튕기던 문제 → 점검은 한 번에 하나만(다른 요청은 기다렸다 결과 공유), 숨은 웹뷰는 동시에 하나만, 번호 탐색은 30분에 한 번·동시 4개로 줄임. 1.0.9: Cloudflare 확인이 필요한 사이트는 몇 분씩 기다리지 않고 약 7초 안에 안내 문구를 바로 띄움. 1.0.8: Cloudflare 확인을 웹뷰에서 통과하면 앱 요청도 그 통과 기록(쿠키+웹뷰 브라우저 이름)을 쓰도록, 먼저 브라우저 이름(User-Agent)을 빼고 요청하고 막힐 때만 고정 이름으로 다시 요청. 1.0.7: 앱이 리다이렉트를 몰래 따라가 새 주소 화면을 받은 경우도 새 주소로 바꿈, 오류 나면 다음 재시도 때 바로 재점검. 1.0.6: 설정 맨 위에 "지금 쓰는 주소" 표시 + Cloudflare 확인창 안내 문구. 1.0.5: 안내 페이지 여러 형태 인식): 현재 주소가 앱 요청으로 안 열리면 숨은 WebView로 한 번 더 확인하고,
   그래도 안 열릴 때만 번호 +1~+100을 50개씩 동시에 확인해서 정상/지연 주소로만 자동 변경한다.
   인증(Cloudflare) 필요 주소로는 바꾸지 않는다. */
const RRJO = (() => {
  const UA = "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Mobile Safari/537.36";
  const MAP_KEY = "rrjo_signal_map2", OK_KEY = "rrjo_signal_ok2", TITLE_KEY = "rrjo_signal_title", LOG_KEY = "rrjo_signal_log", SCAN_KEY = "rrjo_signal_scan", WEB_KEY = "rrjo_signal_web", RECHECK_MS = 10 * 60 * 1000;
  // 1.0.10: 앱 과부하(튕김) 방지 값. 점검 중 표시는 90초, 숨은 웹뷰 잠금은 25초, 번호 탐색은 같은 주소 30분에 한 번
  const BUSY_MS = 90 * 1000, WEB_LOCK_MS = 25 * 1000, SCAN_GAP_MS = 30 * 60 * 1000;
  const running = {};
  const prefs = () => new SharedPreferences();
  const readJson = (k) => { try { return JSON.parse(prefs().getString(k, "") || "{}") || {}; } catch (e) { return {}; } };
  const writeJson = (k, v) => { try { prefs().setString(k, JSON.stringify(v)); } catch (e) {} };
  const clean = (u) => String(u || "").trim().replace(/\/+$/, "");
  const hostOf = (u) => (/^https?:\/\/([^\/:?#]+)/i.exec(clean(u)) || [])[1] || "";
  // 주소에서 번호 자리 찾기: 호스트의 마지막 숫자 묶음 (예: blacktoon570.com, a101.aniweek.com, 020.bookkor.com)
  const parse = (u) => {
    const url = clean(u), host = hostOf(url);
    if (!host || /b-cdn\.net$/i.test(host)) return null;
    const m = /^(.*?)(\d+)(\D*)$/.exec(host);
    if (!m) return null;
    const pad = m[2].length > 1 && m[2][0] === "0" ? m[2].length : 0;
    const scheme = /^https?:\/\//i.exec(url)[0];
    return { num: Number(m[2]), make: (n) => scheme + m[1] + (pad ? String(n).padStart(pad, "0") : String(n)) + m[3] };
  };
  const isChallenge = (body) => /cf-chl-|cf-turnstile|challenge-platform|<title>\s*Just a moment/i.test(body || "");
  const blocked = (r) => { const c = Number(r && r.statusCode) || 0; return c === 403 || c === 429 || c === 503 || isChallenge(r && r.body); };
  const isParked = (body) => /sedoparking|parkingcrew|dan\.com|domain\s+(?:is\s+)?for\s+sale|godaddy|도메인.{0,10}판매/i.test(body || "");
  // 앱 요청으로 상태 확인: ok(정상) / slow(지연) / auth(인증 필요) / down(안 열림)
  const titleOf = (body) => String((/<title[^>]*>([\s\S]*?)<\/title>/i.exec(body || "") || [])[1] || "").replace(/\s+/g, " ").trim();
  const words = (t) => String(t).split(/[^0-9A-Za-z가-힣]+/).filter((w) => w.length >= 2 && !/^\d+$/.test(w));
  // 시간 제한: 앱 Client가 제한을 무시해도 7초면 끊는다
  // 숫자만 뺀 주소 이름 (toki39.com → toki.com): 번호만 바뀐 같은 사이트인지 볼 때 씀
  const stem = (h) => String(h || "").toLowerCase().replace(/^www\./, "").replace(/\d+/g, "");
  const numOf = (h) => Number((/(\d+)\D*$/.exec(String(h || "")) || [])[1] || -1);
  const originOf = (u, base) => { const m = /^(https?:\/\/[^\/?#]+)/i.exec(String(u || "").trim()); if (m) return m[1].toLowerCase(); return /^\/\//.test(String(u || "").trim()) ? ("https:" + String(u).trim()).replace(/^(https:\/\/[^\/?#]+).*$/i, "$1").toLowerCase() : ""; };
  // 앱 요청이 다른 주소로 넘어갔는지 찾기: 리다이렉트(Location), 앱이 따라간 최종 주소, 본문의 대표 주소(canonical/og:url)
  const movedTarget = (r, url, code, body) => {
    const host = hostOf(url).toLowerCase(), cands = [];
    const hs = r.headers || {};
    for (const k of Object.keys(hs)) if (k.toLowerCase() === "location") cands.push(hs[k]);
    for (const v of [r.request && r.request.url, r.url, r.finalUrl, r.realUrl]) if (v) cands.push(v);
    for (const c of cands) { const o = originOf(c); if (o && hostOf(o) !== host && !/b-cdn\.net$/i.test(hostOf(o))) return { to: o, how: "redirect" }; }
    if (code >= 200 && code < 300) {
      const m = /<link[^>]+rel=["']canonical["'][^>]*href=["']([^"']+)|<meta[^>]+property=["']og:url["'][^>]*content=["']([^"']+)/i.exec(body || "");
      const o = m ? originOf(m[1] || m[2]) : "";
      if (o && hostOf(o) !== host && stem(hostOf(o)) === stem(host) && numOf(hostOf(o)) > numOf(host)) return { to: o, how: "canonical" };
      // 앱이 리다이렉트를 몰래 따라가서 새 주소 화면을 받은 경우(예: blacktoon570 → blacktoon571):
      // 본문 속 주소가 지금 주소는 한 번도 안 나오고, 번호만 더 큰 같은 사이트 주소만 나오면 그쪽으로 옮겨 간 것으로 본다
      const hs2 = (String(body || "").match(/https?:\/\/[a-z0-9][a-z0-9.-]*[a-z0-9]/gi) || []).map((u) => hostOf(u).toLowerCase().replace(/^www\./, ""));
      const me = host.replace(/^www\./, "");
      if (parse("https://" + me) && !hs2.includes(me)) {
        const cnt = {};
        for (const h of hs2) if (h !== me && stem(h) === stem(me) && numOf(h) > numOf(me)) cnt[h] = (cnt[h] || 0) + 1;
        const best = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a] || numOf(b) - numOf(a))[0];
        if (best) return { to: "https://" + best, how: "selfref" };
      }
    }
    return null;
  };
  // ── 주소 안내 페이지 인식 ──
  // 안내 문구 (한국어/영어)
  const NOTICE_RE = /주소\s*안내|새로운?\s*(?:주소|도메인)|최신\s*(?:주소|도메인)|(?:주소|도메인).{0,8}(?:변경|이전|이동|업데이트|바뀌)|접속\s*(?:주소|경로)|이사\s*했|이전\s*했|이동\s*했|바로\s*가기|접속\s*하기|new\s+(?:address|domain|url)|(?:has|have)\s+moved|moved\s+to/i;
  // 사이트 주소로 보지 않을 곳 (메신저·SNS·검색·라이브러리 CDN 등)
  const SKIP_HOST = /(?:^|\.)(?:t\.me|telegram\.(?:me|org)|twitter\.com|x\.com|facebook\.com|instagram\.com|youtube\.com|youtu\.be|google\.[a-z.]+|googleapis\.com|gstatic\.com|googletagmanager\.com|google-analytics\.com|doubleclick\.net|cloudflare\.com|cloudflareinsights\.com|jsdelivr\.net|unpkg\.com|cdnjs\.com|jquery\.com|bootstrapcdn\.com|fontawesome\.com|w3\.org|schema\.org|ogp\.me|kakao\.com|naver\.com|daum\.net|github\.com|githubusercontent\.com|discord\.(?:gg|com)|wikipedia\.org|apple\.com|microsoft\.com|mozilla\.org|b-cdn\.net|1\.1\.1\.1|one\.one\.one\.one|warp\.plus|histats\.com|disqus\.com|gravatar\.com|wp\.com|wordpress\.org|bit\.ly|linktr\.ee)$/i;
  const TLD = "(?:com|net|org|tv|me|io|co|kr|xyz|top|site|link|app|cc|to|in|info|club|online|shop|live|pro|vip|one|biz|ws|la|bz|fun|life|world|zone|space|today|ink|asia|moe|cloud|wiki|art|lol|best|icu|cyou|sbs|day|pw|tw|jp|ru|vn|ph|io)";
  // 주소를 일부러 끊어 쓴 것 되돌리기: wfwf556[.]com, wfwf556 (점) com, wfwf556 . com, wfwf556 닷 com
  const unObf = (t) => String(t || "").replace(/\s*(?:\[\s*[.점]\s*\]|\(\s*[.점]\s*\)|\{\s*[.점]\s*\}|\s(?:점|닷|dot)\s)\s*/gi, ".").replace(/([a-z0-9])\s+\.\s*(?=[a-z])|([a-z0-9])\s*\.\s+(?=[a-z])/gi, (m, a, b) => (a || b) + ".");
  const textOf = (body) => String(body || "").replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ").replace(/&nbsp;|&#160;/g, " ").replace(/&#46;|&period;/g, ".").replace(/\s+/g, " ");
  // 페이지가 실제 사이트 화면처럼 같은 주소 안 링크가 많은지 (목록/작품 링크 수)
  const innerLinks = (body, host) => {
    const h = String(host || "").toLowerCase().replace(/^www\./, ""), seen = new Set();
    for (const m of String(body || "").matchAll(/href\s*=\s*["']([^"'#]+)["']/gi)) {
      const v = m[1].trim(); if (/^(?:javascript|mailto|tel|data):/i.test(v)) continue;
      if (/^\/(?!\/)/.test(v) || (!/^(?:https?:)?\/\//i.test(v) && !/^[a-z]+:/i.test(v)) || hostOf(originOf(v)).replace(/^www\./, "") === h) seen.add(v.replace(/^https?:\/\/[^\/]+/i, ""));
    }
    return seen.size;
  };
  // 안내 페이지에서 새 주소 후보 찾기. 순서: ① 자동 이동(meta refresh, JS location) ② 번호만 더 높은 같은 이름 ③ 이름이 다른 주소(안내 페이지일 때만)
  const noticeTargets = (body, host) => {
    const b = String(body || ""), me = String(host || "").toLowerCase().replace(/^www\./, "");
    const ok = (h) => h && h.replace(/^www\./, "") !== me && !SKIP_HOST.test(h) && !/^\d+\.\d+\.\d+\.\d+$/.test(h) && h.includes(".");
    const auto = [], same = [], other = [];
    const add = (arr, raw) => { let v = String(raw || "").trim().replace(/^["'\s]+|["'\s;]+$/g, ""); if (/^\/\//.test(v)) v = "https:" + v; if (!/^https?:\/\//i.test(v)) { if (new RegExp("^(?:[a-z0-9-]+\\.)+" + TLD + "\\b", "i").test(v)) v = "https://" + v; else return; } const o = originOf(v), h = hostOf(o).toLowerCase(); if (ok(h) && !arr.includes(o)) arr.push(o); };
    for (const m of b.matchAll(/<meta[^>]+http-equiv\s*=\s*["']?refresh["']?[^>]*content\s*=\s*["']?\s*\d*\s*;?\s*url\s*=\s*['"]?([^"'>\s]+)/gi)) add(auto, m[1]);
    for (const m of b.matchAll(/<meta[^>]+content\s*=\s*["']?\s*\d*\s*;\s*url\s*=\s*['"]?([^"'>\s]+)[^>]*http-equiv\s*=\s*["']?refresh/gi)) add(auto, m[1]);
    for (const m of b.matchAll(/(?:location(?:\.href)?|window\.location|document\.location|top\.location)\s*=\s*["'`]([^"'`]+)["'`]|location\.(?:replace|assign)\s*\(\s*["'`]([^"'`]+)["'`]|window\.open\s*\(\s*["'`]([^"'`]+)["'`]/gi)) add(auto, m[1] || m[2] || m[3]);
    const pool = [];
    for (const m of b.matchAll(/(?:href|data-href|data-url|data-link)\s*=\s*["']([^"']+)["']/gi)) pool.push(m[1]);
    for (const m of b.matchAll(/https?:\/\/[a-z0-9.-]+/gi)) pool.push(m[0]);
    for (const m of unObf(textOf(b)).matchAll(new RegExp("(?:https?:\\/\\/)?((?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.)+" + TLD + ")(?![a-z0-9-])", "gi"))) pool.push(m[1]);
    const tmp = []; for (const v of pool) add(tmp, v);
    for (const o of tmp) { const h = hostOf(o).toLowerCase(); if (stem(h) === stem(me)) { if (numOf(h) > numOf(me)) same.push(o); } else other.push(o); }
    same.sort((x, y) => numOf(hostOf(y)) - numOf(hostOf(x)));
    return { auto, same, other };
  };
  // 안내 페이지 판정: 후보 주소 목록과, 그 페이지가 실제 사이트 화면인지(rich) 돌려준다. 안내 페이지가 아니면 null
  const noticeOf = (body, host) => {
    const t = noticeTargets(body, host), rich = innerLinks(body, host) >= 12, words = NOTICE_RE.test(textOf(body)) || NOTICE_RE.test(String(body || ""));
    let list = [];
    // 실제 사이트 화면에 있는 JS 이동(광고 등)은 같은 이름 주소만 본다
    const auto = rich ? t.auto.filter((o) => stem(hostOf(o)) === stem(host)) : t.auto;
    if (auto.length) list = list.concat(auto);
    if (t.same.length && (words || !rich || list.length)) list = list.concat(t.same);
    // 이름이 다른 주소는 글이 거의 없는 안내 페이지일 때만 (정상 화면의 광고/제휴 링크는 무시)
    if (t.other.length && !rich && (words || auto.length)) list = list.concat(t.other.slice(0, 4));
    if (!list.length && t.same.length && words) list = t.same;
    list = list.filter((v, i) => list.indexOf(v) === i).slice(0, 5);
    return list.length ? { tos: list, rich } : null;
  };
  // 1.0.11: 요청이 먼저 끝나면 타이머를 바로 지운다. 타이머가 남아 있으면 앱이 소스를 닫은 뒤에 터져서 앱이 통째로 죽는 폰이 있음.
  // clearTimeout이 없는 앱에서는 타이머를 아예 쓰지 않고 앱 요청 자체의 시간 제한만 쓴다.
  const limit = (p, ms) => {
    if (typeof setTimeout !== "function" || typeof clearTimeout !== "function") return p;
    let id = null;
    const timer = new Promise((res) => { id = setTimeout(() => res(null), ms); });
    return Promise.race([p, timer]).then((v) => { try { clearTimeout(id); } catch (e) {} return v; }, (e) => { try { clearTimeout(id); } catch (x) {} throw e; });
  };
  // 앱 요청으로 상태 확인: ok(정상) / slow(지연) / auth(인증 필요) / down(안 열림)
  const probe = async (url, timeout = 6) => {
    const t0 = Date.now();
    let r = null;
    // 1.0.8: 먼저 User-Agent 없이 요청 → 앱이 웹뷰에서 Cloudflare를 통과할 때 저장한 쿠키와 웹뷰 User-Agent를 그대로 붙여 준다.
    // (고정 User-Agent를 보내면 앱이 저장된 값을 덮어쓰지 못해 Cloudflare 통과 쿠키가 무효가 됨) 막혔을 때만 고정 User-Agent로 한 번 더.
    // 1.0.9: 시간 초과(null)와 접속 실패("ERR")를 구분. Cloudflare 사이트는 앱이 숨은 확인을 돌리느라 응답이 늦어 시간 초과가 남
    const get = (h) => limit(new Client({ timeout, connectTimeout: 4 }).get(clean(url) + "/", h).catch(() => "ERR"), (timeout + 1) * 1000);
    r = await get({});
    if (r === null) return { state: "timeout", ms: Date.now() - t0 };
    if (r === "ERR") r = null;
    // Cloudflare 확인창이면 User-Agent를 바꿔도 소용없으니 다시 요청하지 않는다(시간만 듦). 그 밖의 403 등만 고정 User-Agent로 한 번 더
    if (r && blocked(r) && !isChallenge(r.body)) { const r2 = await get({ "User-Agent": UA }); if (r2 && r2 !== "ERR" && !blocked(r2)) r = r2; }
    if (!r) return { state: "down", ms: Date.now() - t0 };
    const ms = Date.now() - t0, code = Number(r.statusCode) || 0, body = String(r.body || "");
    const mv = movedTarget(r, url, code, body);
    if (mv) return { state: code >= 200 && code < 300 && body.length > 3000 ? "ok" : "down", ms, code, title: titleOf(body), body, to: mv.to, how: mv.how };
    if (isChallenge(body) && (code === 403 || code === 503 || code === 429 || code === 200)) return { state: "auth", ms, code };
    // 주소 안내 페이지: 정상 응답이라도 새 주소 후보를 같이 돌려준다. 실제 사이트 화면(rich)이 아니면 "안 열림"으로 본다
    if (code >= 200 && code < 400 && !isParked(body)) {
      const nt = noticeOf(body, hostOf(url));
      if (nt) return { state: nt.rich && body.length > 3000 ? (ms > 4000 ? "slow" : "ok") : "down", ms, code, title: titleOf(body), body, to: nt.tos[0], tos: nt.tos, how: "notice", rich: nt.rich };
    }
    if (code >= 200 && code < 400 && body.length > 3000 && !isParked(body)) return { state: ms > 4000 ? "slow" : "ok", ms, code, title: titleOf(body), body };
    return { state: "down", ms, code };
  };
  // 새 번호 후보가 같은 사이트인지: 예전 제목 단어가 겹치거나, 주소 이름(예: newtoki)이 본문에 여러 번 나와야 인정
  const sameSite = (cand, baseHost, oldTitle) => {
    const t = cand.title || "";
    if (oldTitle) { const ow = words(oldTitle); if (ow.some((w) => t.includes(w))) return true; }
    const name = (/^(?:www\.)?([a-z]+)/i.exec(baseHost) || [])[1] || "";
    if (name.length < 3) return false;
    return (String(cand.body || "").match(new RegExp(name, "gi")) || []).length >= 5;
  };
  const rememberTitle = (url, title) => { if (!title) return; const m = readJson(TITLE_KEY); const n = (/^(?:www\.)?([a-z]+)/i.exec(hostOf(url)) || [])[1] || hostOf(url); if (m[n] !== title) { m[n] = title; writeJson(TITLE_KEY, m); } };
  // 숨은 WebView로 열어보기 (Cloudflare 확인을 WebView가 넘기면 살아있는 주소로 본다)
  const webAlive = async (url, timeout = 12) => {
    const host = hostOf(url).replace(/^www\./i, "");
    const js = "(function(){var n=0,t=setInterval(function(){n++;try{var h=location.hostname.replace(/^www\\./i,'');" +
      "if(document.readyState!=='loading'&&!/just a moment/i.test(document.title)" +
      "&&!document.querySelector('#challenge-running,#cf-chl-widget,.cf-turnstile,#challenge-form,#challenge-error-text')" +
      "&&document.body&&document.body.innerText.length>200){clearInterval(t);window.flutter_inappwebview.callHandler('setResponse',h===" + JSON.stringify(host) + "?'ok':'moved:'+location.protocol+'//'+location.host);}}catch(e){}},500);})()";
    // 결과: { ok: true } 같은 주소로 열림 / { to: "https://새주소" } WebView가 다른 주소로 넘어가서 열림 / null 안 열림
    // 1.0.10: 숨은 웹뷰는 앱 전체에서 동시에 하나만 (여러 개가 한꺼번에 뜨면 폰에 따라 앱이 죽음)
    const wl = readJson(WEB_KEY);
    if (Date.now() - Number(wl.t || 0) < WEB_LOCK_MS) return null;
    writeJson(WEB_KEY, { t: Date.now() });
    try {
      const v = String(await sendMessage("evaluateJavascriptViaWebview", JSON.stringify([clean(url) + "/", {}, [js], timeout])) || "");
      if (v === "ok") return { ok: true };
      if (v.startsWith("moved:")) { const o = originOf(v.slice(6)); if (o && hostOf(o) !== hostOf(url).toLowerCase()) { writeJson(WEB_KEY, {}); return { to: o }; } }
    } catch (e) {}
    writeJson(WEB_KEY, {});
    return null;
  };
  // +1~+range 를 size개씩 확인(한 번에 workers개만 동시에), 같은 사이트로 확인된 정상/지연 주소 중 가장 낮은 번호 반환
  const scan = async (url, range = 100, size = 50, workers = 4) => {
    const p = parse(url);
    if (!p) return null;
    // 1.0.10: 같은 주소 번호 탐색은 30분에 한 번만 (막힌 폰에서 누를 때마다 주소 100개를 다시 두드리면 앱이 버티지 못함)
    const sm = readJson(SCAN_KEY), sk = clean(url);
    if (Date.now() - Number(sm[sk] || 0) < SCAN_GAP_MS) return null;
    sm[sk] = Date.now(); writeJson(SCAN_KEY, sm);
    const host = hostOf(url), name = (/^(?:www\.)?([a-z]+)/i.exec(host) || [])[1] || host;
    const oldTitle = readJson(TITLE_KEY)[name] || "";
    for (let s = 1; s <= range; s += size) {
      const nums = [];
      for (let k = s; k < s + size && k <= range; k++) nums.push(p.num + k);
      const res = [];
      let i = 0;
      await Promise.all(Array.from({ length: Math.min(workers, nums.length) }, async () => {
        while (i < nums.length) { const n = nums[i++]; res.push({ n, url: p.make(n), ...(await probe(p.make(n))) }); }
      }));
      const good = res.filter((x) => (x.state === "ok" || x.state === "slow") && sameSite(x, host, oldTitle)).sort((a, b) => a.n - b.n);
      if (good.length) { const g = good[0]; delete g.body; return g; }
    }
    return null;
  };
  // 신호등 판정 한 번: 현재 주소 → (안 열리면) WebView → (그래도 안 열리면) 번호 탐색
  // 넘어간 주소를 믿어도 되는지: 번호만 바뀐 같은 이름이면 열리기만 하면(인증 포함) 인정, 이름이 다르면 같은 사이트 검증까지 통과해야 인정
  // strict(안내 페이지 링크): 열리기만 해선 안 되고 같은 사이트 검증까지 통과해야 인정 (소개 페이지 등으로 잘못 가는 것 방지)
  const acceptMove = async (from, to, strict = false, depth = 0, seen = null) => {
    const host = hostOf(from), name = (/^(?:www\.)?([a-z]+)/i.exec(host) || [])[1] || host;
    seen = seen || [clean(from)];
    if (seen.includes(clean(to))) return null;
    seen.push(clean(to));
    const t = await probe(to);
    // 안내 페이지가 또 다른 안내 페이지로 넘기는 경우: 최대 3단계까지 따라간다
    if (t.to && depth < 2) for (const nx of (t.tos || [t.to]).slice(0, 3)) { const mv = await acceptMove(from, nx, strict || t.how === "notice", depth + 1, seen); if (mv) return mv; }
    const sameName = !strict && stem(hostOf(to)) === stem(host);
    if (sameName && t.state !== "down") { delete t.body; return { state: "moved", url: clean(to), ms: t.ms, from: clean(from), found: t.state }; }
    if (!sameName && (t.state === "ok" || t.state === "slow") && t.how !== "notice" && sameSite(t, host, readJson(TITLE_KEY)[name] || "")) { delete t.body; return { state: "moved", url: clean(to), ms: t.ms, from: clean(from), found: t.state }; }
    // 앱 요청이 막혀도 WebView로 열리면 인정: 리다이렉트된 같은 이름 주소, 또는 안내 페이지가 가리킨 더 높은 번호가 Cloudflare 확인창인 경우
    if ((sameName && t.state === "down" && !t.to) || (strict && t.state === "auth" && stem(hostOf(to)) === stem(host) && numOf(hostOf(to)) > numOf(host))) { const w = await webAlive(to); if (w && w.ok) return { state: "moved", url: clean(to), ms: t.ms, from: clean(from), found: "web" }; }
    return null;
  };
  const check = async (url, noScan = false, first = null, cf = false) => {
    const r = first || (await probe(url));
    // Cloudflare 사이트가 시간 안에 답이 없으면 확인창 처리 중으로 보고 웹뷰 확인·번호 탐색(수 분 걸림)을 건너뛴다
    if (r.state === "timeout") { if (cf) return { state: "wait", url: clean(url), ms: r.ms }; r.state = "down"; }
    if (r.title && !r.to) rememberTitle(url, r.title);
    delete r.body;
    // 웹은 새 주소로 넘어가는데 앱 요청은 옛 주소에 머무는 경우: 넘어간 주소로 바꾼다
    if (r.to) for (const to of (r.tos || [r.to]).slice(0, 5)) { const mv = await acceptMove(url, to, r.how === "notice"); if (mv) return mv; }
    if (r.state !== "down") { const { to, tos, how, rich, ...rest } = r; return { ...rest, url: clean(url) }; }
    // 안내 페이지는 WebView에선 열린 것처럼 보이므로 WebView 확인을 건너뛰고 번호 탐색으로
    const w = r.how === "notice" ? null : await webAlive(url);
    if (w && w.ok) return { state: "web", url: clean(url), ms: r.ms };
    if (w && w.to) { const mv = await acceptMove(url, w.to); if (mv) return mv; }
    const found = noScan ? null : await scan(url);
    if (found) return { state: "moved", url: found.url, ms: found.ms, from: clean(url), found: found.state };
    return { state: "down", url: clean(url), ms: r.ms };
  };
  // 학습된 주소가 지금 주소보다 번호가 낮으면(옛 주소) 무시
  const learned = (orig) => { const m = readJson(MAP_KEY), v = m[clean(orig)]; if (v && stem(hostOf(v)) === stem(hostOf(orig)) && numOf(hostOf(v)) < numOf(hostOf(orig))) return orig; return v || orig; };
  // 설정에 저장된 주소가 새 기본 주소보다 번호가 낮은 같은 사이트면(예전 기본값이 저장된 것) 새 기본 주소를 쓴다
  const current = (ext, origGet) => {
    let o = clean(origGet.call(ext));
    const defs = [ext.source && ext.source.baseUrl];
    try { if (typeof mangayomiSources !== "undefined") { const d = mangayomiSources.find((x) => ext.source && x.id === ext.source.id); if (d) defs.push(d.baseUrl); } } catch (e) {}
    for (const d0 of defs) { const d = clean(d0); if (d && parse(d) && parse(o) && stem(hostOf(d)) === stem(hostOf(o)) && numOf(hostOf(d)) > numOf(hostOf(o))) o = d; }
    return o;
  };
  // 1.0.10: 같은 주소 점검이 이미 돌고 있으면 새로 돌리지 않고 그 결과를 같이 쓴다
  const OFF_KEY = "rrjo_engine_off";
  const engineOff = () => { try { const v = prefs().get(OFF_KEY); return v === true || v === "true"; } catch (e) { return false; } };
  const ensure = async (ext, origGet) => {
    // 1.0.11: 설정에서 자동 주소 점검을 껐으면 아무것도 안 한다(앱이 튕기는 폰을 위한 안전 스위치)
    if (engineOff()) return;
    let key = "";
    try { const o = current(ext, origGet); key = parse(o) ? learned(o) : ""; } catch (e) {}
    if (!key) return;
    if (running[key]) return running[key];
    const ok0 = readJson(OK_KEY);
    // 다른 실행(앱이 소스를 새로 띄운 경우)에서 점검 중이면 기다리지 않고 지난 결과 없이 바로 진행
    if (ok0.url === key && ok0.state === "checking" && Date.now() - Number(ok0.t || 0) < BUSY_MS) return;
    const job = ensureRun(ext, origGet);
    running[key] = job;
    try { return await job; } finally { delete running[key]; }
  };
  const ensureRun = async (ext, origGet) => {
    try {
      const orig = current(ext, origGet);
      if (!parse(orig)) return;
      const cur = learned(orig), ok = readJson(OK_KEY);
      // Cloudflare 막힘(auth/wait)은 기억해 두지 않고 매번 다시 본다: 사용자가 웹뷰에서 통과했으면 바로 정상으로 바뀌어야 하니까
      if (ok.url === cur && !["down", "auth", "wait", "checking"].includes(ok.state) && Date.now() - Number(ok.t || 0) < RECHECK_MS) return;
      writeJson(OK_KEY, { url: cur, t: Date.now(), state: "checking", prev: ok.url === cur ? ok.state : "" });
      let r;
      try { r = await check(cur, false, null, isCf(ext)); } catch (e) { r = { state: "down", url: cur }; }
      if (r.state === "moved") {
        const m = readJson(MAP_KEY); m[orig] = r.url; writeJson(MAP_KEY, m);
        // 언제 어디서 어디로 바뀌었는지 기록 (설정 화면 "지금 쓰는 주소"에 보여줌)
        const lg = readJson(LOG_KEY); lg[orig] = { from: cur, to: r.url, t: Date.now() }; writeJson(LOG_KEY, lg);
        writeJson(OK_KEY, { url: r.url, t: Date.now(), state: r.found || "ok" });
      } else writeJson(OK_KEY, { url: cur, t: Date.now(), state: r.state });
      return r.state;
    } catch (e) {}
  };
  const isCf = (ext) => { try { if (ext.source && ext.source.hasCloudflare) return true; const d = typeof mangayomiSources !== "undefined" && mangayomiSources.find((x) => ext.source && x.id === ext.source.id); return !!(d && d.hasCloudflare); } catch (e) { return false; } };
  // ── 설정 화면 맨 위 "지금 쓰는 주소" 줄 ──
  const fmt = (t) => { const d = new Date(Number(t)); if (!Number(t) || isNaN(d.getTime())) return ""; const p = (n) => String(n).padStart(2, "0"); return (d.getMonth() + 1) + "/" + d.getDate() + " " + p(d.getHours()) + ":" + p(d.getMinutes()); };
  const STATE_KO = { ok: "정상", slow: "열리지만 느림", auth: "Cloudflare 확인 필요", wait: "응답 없음(Cloudflare 확인 필요할 수 있음)", web: "웹뷰로만 열림(Cloudflare 확인 필요할 수 있음)", down: "안 열림", checking: "확인 중" };
  const hash = (t) => { let h = 5381; for (let i = 0; i < t.length; i++) h = ((h * 33) ^ t.charCodeAt(i)) >>> 0; return h.toString(36); };
  const addrInfo = (ext, origGet) => {
    const raw = clean(origGet.call(ext)), orig = current(ext, origGet);
    if (!orig) return null;
    const now = parse(orig) ? learned(orig) : orig, log = readJson(LOG_KEY)[orig], ok = readJson(OK_KEY), lines = [];
    if (now !== orig) lines.push("자동으로 바뀐 주소예요: " + hostOf(log && log.to === now ? log.from : orig) + " → " + hostOf(now) + (log && log.to === now && fmt(log.t) ? " (" + fmt(log.t) + ")" : ""));
    else if (raw && orig !== raw) lines.push("설정에 남아 있던 옛 주소 " + hostOf(raw) + " 대신 새 기본 주소를 쓰고 있어요");
    else lines.push(parse(orig) ? "기본 주소(또는 직접 넣은 주소) 그대로 쓰는 중" : "자동 주소 검사를 안 하는 주소예요(고정 주소 또는 CDN)");
    if (ok.url === now && fmt(ok.t)) lines.push("마지막 확인 " + fmt(ok.t) + ": " + (STATE_KO[ok.state] || "정상"));
    const title = "지금 쓰는 주소: " + now, summary = lines.join("\n");
    // 앱이 설정 줄을 키로 저장해 두는 경우에도 최신 내용이 보이도록, 내용이 바뀌면 키도 바뀐다
    return { key: "rrjo_addr_" + hash(title + summary), editTextPreference: { title, summary, value: now, dialogTitle: "지금 쓰는 주소 (보기 전용)", dialogMessage: "여기서 고쳐도 적용되지 않아요. 주소를 직접 바꾸려면 아래 사이트 주소 칸을 고치세요." } };
  };
  // ── Cloudflare 확인창 안내 ──
  const CF_RE = /cloudflare|cf-chl|cf-turnstile|just a moment|HTTP\s*\(?\s*(?:403|503)\b/i;
  const authNow = (ext, origGet) => { try { const o = current(ext, origGet), now = parse(o) ? learned(o) : o, ok = readJson(OK_KEY); return ok.url === now && (ok.state === "auth" || ok.state === "web" || ok.state === "wait") && Date.now() - Number(ok.t || 0) < RECHECK_MS; } catch (e) { return false; } };
  // 1.0.13: Cloudflare를 안 쓰는 소스는 방금 점검에서 확인창을 직접 봤거나(auth) 오류에 Cloudflare 흔적이 있을 때만 Cloudflare 안내
  const CF_STRICT_RE = /cloudflare|cf-chl|cf-turnstile|just a moment/i;
  const authSeen = (ext, origGet) => { try { const o = current(ext, origGet), now = parse(o) ? learned(o) : o, ok = readJson(OK_KEY); return ok.url === now && ok.state === "auth" && Date.now() - Number(ok.t || 0) < RECHECK_MS; } catch (e) { return false; } };
  const cfLike = (ext, origGet, msg) => isCf(ext) ? (CF_RE.test(msg) || authNow(ext, origGet)) : (CF_STRICT_RE.test(msg) || authSeen(ext, origGet));
  const cfError = (ext, origGet, e) => {
    let host = ""; try { const o = current(ext, origGet); host = hostOf(parse(o) ? learned(o) : o); } catch (x) {}
    const why = e ? String((e && e.message) || e).slice(0, 160) : "";
    const err = new Error("Cloudflare 확인 화면 때문에 막혔어요" + (host ? " (" + host + ")" : "") + ". 이 소스 화면 오른쪽 위 지구본(웹뷰) 버튼으로 사이트를 한 번 열고, '사람입니다' 확인이 끝나 사이트 화면이 보이면 뒤로 나와서 다시 시도해 주세요." + (why ? "\n(원래 오류: " + why + ")" : ""));
    err.rrjoCf = true; return err;
  };
  // 소스 클래스에 설치: baseUrl을 학습된 주소로 바꾸고, 사이트에 접속하는 함수 앞에서 한 번 점검
  const FAST = ["getPopular", "getLatestUpdates", "search", "getDetail"];
  const install = (Cls) => {
    const proto = Cls.prototype;
    const d = Object.getOwnPropertyDescriptor(proto, "baseUrl");
    if (!d || !d.get) return;
    const origGet = d.get;
    Object.defineProperty(proto, "baseUrl", { configurable: true, get() { const o = current(this, origGet); return parse(o) ? learned(o) : o; } });
    if (typeof proto.siteUrl === "function") { const f = proto.siteUrl; proto.siteUrl = function (...a) { const o = f.apply(this, a); return parse(o) ? learned(o) : o; }; }
    for (const name of ["getPopular", "getLatestUpdates", "search", "getDetail", "getPageList", "getVideoList", "getHtmlContent"]) {
      const f = proto[name];
      if (typeof f !== "function") continue;
      proto[name] = async function (...a) {
        const st = await ensure(this, origGet);
        // 1.0.9: 방금 점검에서 Cloudflare 확인창(또는 확인 중 무응답)이면 목록 요청(앱이 숨은 확인을 2번씩 돌려 1분 가까이 걸림)을 하지 않고 바로 안내.
        // 웹뷰로 페이지를 읽는 소스(CloudflarePage, 예: 티비룸)와 그림/본문/영상 읽기는 웹뷰 우회가 있어서 제외
        if ((st === "auth" || st === "wait") && FAST.includes(name) && typeof CloudflarePage === "undefined") throw cfError(this, origGet, null);
        let r;
        try { r = await f.apply(this, a); } catch (e) {
          if (e && e.rrjoCf) throw e;
          if (cfLike(this, origGet, String((e && e.message) || e))) throw cfError(this, origGet, e);
          // 오류가 나면 10분 기다리지 않고 다음 재시도 때 주소를 바로 다시 점검한다
          try { const ok = readJson(OK_KEY); if (ok.t) { ok.t = 0; writeJson(OK_KEY, ok); } } catch (x) {}
          throw e;
        }
        // 목록이 비어 왔는데 방금 확인에서 Cloudflare 확인창이 떴다면, 빈 화면 대신 안내를 띄운다
        if ((name === "getPopular" || name === "getLatestUpdates") && r && Array.isArray(r.list) && !r.list.length && cfLike(this, origGet, "")) throw cfError(this, origGet, null);
        return r;
      };
    }
    // 1.0.12: 설정 화면에 줄(지금 쓰는 주소, 점검 끄기)을 덧붙이던 것을 뺌. 망가요미 0.9.615에서는 이 줄 때문에 소스를 누르거나 설정을 열면 앱이 통째로 튕김(테스트 저장소로 확인)
  };
  return { probe, webAlive, scan, check, install, parse, clean, rememberTitle, addrInfo };
})();
RRJO.install(DefaultExtension);
