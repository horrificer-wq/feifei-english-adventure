/* Short, picture-led speaking practice for preschool children. */
(function () {
  "use strict";

  var illustratedWorlds = new Set(["toycity", "farm", "aquarium", "clothes", "picnic", "playroom", "daily"]);
  function word(world, en, cn, intro, hint, asset) {
    var entry = { en: en, cn: cn, intro: intro, hint: hint };
    var key = asset || en.replace(/ /g, "-");
    if (illustratedWorlds.has(world)) entry.art = key;
    else entry.img = "assets/words/" + world + "/" + key + ".png";
    return entry;
  }

  var WORDS = {
    animals: [
      word("animals", "cat", "小猫", "这是会喵喵叫的小猫。", "开头轻轻发 /k/，结尾的小尾巴 /t/ 也要听见。"),
      word("animals", "dog", "小狗", "这是会汪汪叫的小狗。", "嘴巴打开，结尾轻轻带上 /g/。"),
      word("animals", "bird", "小鸟", "这是一只小鸟。", "中间的声音稍微拉长，结尾轻轻收住。"),
      word("animals", "fish", "小鱼", "这是在水里游的小鱼。", "上牙轻碰下唇，最后像轻轻说“嘘”。"),
      word("animals", "duck", "小鸭", "这是会嘎嘎叫的小鸭。", "舌尖轻碰上面，结尾轻轻发 /k/。"),
      word("animals", "rabbit", "兔子", "这是长耳朵的小兔子。", "分成两小拍来听，前面一拍更响一点。")
    ],
    food: [
      word("food", "apple", "苹果", "这是一个苹果。", "两小拍，第一拍更响，第二拍轻一点。"),
      word("food", "banana", "香蕉", "这是弯弯的香蕉。", "三小拍，中间的一拍最响。"),
      word("food", "milk", "牛奶", "这是白白的牛奶。", "双唇合上再打开，结尾轻轻收住。"),
      word("food", "egg", "鸡蛋", "这是母鸡下的蛋，叫鸡蛋。", "一个短短的声音，结尾不要多加一拍。"),
      word("food", "bread", "面包", "这是软软的面包。", "开头两个声音连起来，结尾轻轻收住。"),
      word("food", "cake", "蛋糕", "这是甜甜的蛋糕。", "中间的声音滑一下，结尾轻轻发 /k/。")
    ],
    colors: [
      word("colors", "red", "红色", "这是红色，像红苹果的颜色。", "中间短一点，结尾舌尖轻轻收住。"),
      word("colors", "blue", "蓝色", "这是蓝色，像晴天的天空。", "嘴唇圆圆的，中间的声音可以拉长一点。"),
      word("colors", "yellow", "黄色", "这是黄色，像香蕉皮的颜色。", "两小拍，第一拍更响。"),
      word("colors", "green", "绿色", "这是绿色，像小草的颜色。", "开头连起来，中间的声音长一点。"),
      word("colors", "pink", "粉色", "这是粉色，像粉粉的花瓣。", "双唇轻轻打开，结尾的两个声音连起来。"),
      word("colors", "orange", "橙色", "这是橙色，像橙子皮的颜色。", "两小拍，先听清，再慢慢跟着说。")
    ],
    family: [
      word("family", "mom", "妈妈", "这是妈妈。", "双唇合上，打开，再轻轻合上。", "mother"),
      word("family", "dad", "爸爸", "这是爸爸。", "舌尖轻碰上面，声音短短的。", "father"),
      word("family", "baby", "宝宝", "这是小小的宝宝。", "两小拍，第一拍更响，嘴唇轻轻打开。"),
      word("family", "grandma", "奶奶", "这是奶奶，是爸爸的妈妈。", "两小拍，跟着示范把开头的声音连起来。", "grandmother")
    ],
    body: [
      word("body", "eye", "眼睛", "这是眼睛，我们用眼睛看东西。", "嘴巴从打开到慢慢收小，声音滑过去。"),
      word("body", "ear", "耳朵", "这是耳朵，我们用耳朵听声音。", "中间声音长一点，跟着示范轻轻收尾。"),
      word("body", "nose", "鼻子", "这是鼻子，我们用鼻子闻味道。", "嘴唇慢慢收圆，结尾有轻轻的嗡嗡声。"),
      word("body", "mouth", "嘴巴", "这是嘴巴，我们用嘴巴说话。", "最后舌尖轻轻放在牙齿中间，吹一点气。"),
      word("body", "hand", "小手", "这是小手，小手能拿东西。", "开头轻轻呼气，结尾不要多加一拍。"),
      word("body", "foot", "小脚", "这是小脚，小脚能走路。", "上牙轻碰下唇，中间的声音短一点。")
    ],
    nature: [
      word("nature", "sun", "太阳", "这是照得暖暖的太阳。", "开头像轻轻吹气，结尾舌尖碰上面。"),
      word("nature", "moon", "月亮", "这是天上的月亮。", "双唇先合上，再把嘴唇收圆。"),
      word("nature", "star", "星星", "这是夜空里一闪一闪的星星。", "开头的声音连起来，中间可以长一点。"),
      word("nature", "tree", "小树", "这是一棵小树。", "开头连起来，最后笑着把声音拉长。"),
      word("nature", "cloud", "云朵", "这是飘在天上的云朵。", "开头连起来，中间的声音滑一下。"),
      word("nature", "rain", "下雨", "小水滴从天上落下来，下雨啦。", "中间的声音滑一下，结尾轻轻收住。")
    ],
    transport: [
      word("transport", "car", "汽车", "这是一辆小汽车。", "嘴巴打开，跟着示范慢慢收尾。"),
      word("transport", "bus", "巴士", "这是巴士，可以载好多乘客。", "双唇轻轻打开，最后像轻轻吹气。"),
      word("transport", "train", "火车", "这是在铁轨上跑的火车。", "开头连起来，中间的声音滑一下。"),
      word("transport", "plane", "飞机", "这是飞上天空的飞机。", "双唇打开，舌尖接上，中间的声音滑一下。"),
      word("transport", "boat", "小船", "这是在水上漂的小船。", "嘴唇慢慢收圆，结尾轻轻收住。", "ship"),
      word("transport", "bike", "自行车", "这是用脚踩着骑的自行车。", "中间从张嘴到收小，结尾轻轻发 /k/。")
    ],
    numbers: [
      word("numbers", "one", "一", "这是数字一。", "嘴唇先圆起来再打开，一个短短的声音。"),
      word("numbers", "two", "二", "这是数字二。", "舌尖轻碰上面，再把嘴唇收圆。"),
      word("numbers", "three", "三", "这是数字三。", "舌尖轻轻放在牙齿中间，再接上后面的声音。"),
      word("numbers", "four", "四", "这是数字四。", "上牙轻碰下唇，跟着示范慢慢收尾。"),
      word("numbers", "five", "五", "这是数字五。", "开头和结尾，上牙都轻轻碰下唇。")
    ],
    actions: [
      word("actions", "run", "跑一跑", "迈开小脚，跑一跑。", "中间是短短的一拍，结尾舌尖轻轻碰上面。"),
      word("actions", "jump", "跳一跳", "小脚离开地面，跳一跳。", "听清开头，再合上嘴唇，轻轻放开。"),
      word("actions", "swim", "游泳", "在水里游呀游，这叫游泳。", "开头像吹气，结尾双唇轻轻合上。"),
      word("actions", "sing", "唱歌", "用声音唱出曲子，这叫唱歌。", "结尾像轻轻哼歌，别再添一个尾音。"),
      word("actions", "dance", "跳舞", "跟着音乐动起来，这叫跳舞。", "尾巴像细细的气声，跟示范说一小拍。"),
      word("actions", "sleep", "睡觉", "闭上眼睛，睡觉啦。", "前两个音连起来，中间拉长，结尾嘴唇轻轻合上。")
    ],
    school: [
      word("school", "book", "书", "这是一本可以翻开看的书。", "嘴唇先合上再打开，中间短，结尾轻轻收住。"),
      word("school", "bag", "书包", "这是能装课本的书包。", "嘴巴张开一小拍，结尾轻轻带上 /g/。"),
      word("school", "pencil", "铅笔", "这是可以写字的铅笔。", "两小拍，第一拍更响，第二拍放轻。"),
      word("school", "chair", "椅子", "这是可以坐的椅子。", "开头像一小股气，中间跟着声音慢慢滑过去。"),
      word("school", "desk", "桌子", "这是写字用的桌子。", "结尾的气声和 /k/ 连起来，不用多说一拍。"),
      word("school", "crayon", "蜡笔", "这是可以涂颜色的蜡笔。", "跟着示范听两小拍，第一拍更响。")
    ],
    toycity: [
      word("toycity", "race car", "赛车", "这是一辆小赛车，能在赛道上跑。", "先听 race，再接上 car。"),
      word("toycity", "taxi", "出租车", "这是出租车，能送我们去想去的地方。", "两拍，第一拍更响。"),
      word("toycity", "police car", "警车", "这是警车，车顶有会闪的灯。", "先听 police，再把 car 连起来。"),
      word("toycity", "fire truck", "消防车", "这是消防车，能载着消防员去灭火。", "先听 fire，再接上短短的 truck。"),
      word("toycity", "ambulance", "救护车", "这是救护车，能把生病的人送到医院。", "听三拍，开头那拍更响。"),
      word("toycity", "tow truck", "拖车", "这是拖车，能把坏了的小车拖走。", "先听 tow，再轻轻收住 truck 的结尾。")
    ],
    farm: [
      word("farm", "cow", "牛", "这是奶牛，会哞哞叫。", "嘴巴从打开到收圆，连成一拍。"),
      word("farm", "horse", "马", "这是一匹马，跑起来会哒哒响。", "开头轻轻呼气，结尾带一点细细的气声。"),
      word("farm", "pig", "猪", "这是一只小猪，有圆圆的鼻子。", "双唇轻轻打开，最后轻轻收住。"),
      word("farm", "sheep", "绵羊", "这是绵羊，身上长着卷卷的羊毛。", "开头像轻轻说嘘，中间拉长一点。"),
      word("farm", "goat", "山羊", "这是山羊，头上有两只角。", "嘴唇从打开到收圆，结尾舌尖轻轻收住。"),
      word("farm", "hen", "母鸡", "这是母鸡，会下鸡蛋。", "开头轻轻呼气，结尾舌尖碰上面。")
    ],
    aquarium: [
      word("aquarium", "shark", "鲨鱼", "这是鲨鱼，背上有一个尖尖的鳍。", "开头像轻轻说嘘，结尾轻轻发 /k/。"),
      word("aquarium", "dolphin", "海豚", "这是海豚，能从水里跳起来。", "听两拍，第一拍更响。"),
      word("aquarium", "turtle", "海龟", "这是海龟，背着硬硬的壳在海里游。", "听两拍，第二拍轻轻收住。"),
      word("aquarium", "octopus", "章鱼", "这是章鱼，有八条软软的腕。", "听三拍，第一拍更响。"),
      word("aquarium", "jellyfish", "水母", "这是水母，身体像一把小伞。", "先慢慢听三拍，最后像轻轻说嘘。"),
      word("aquarium", "crab", "螃蟹", "这是螃蟹，有两只大钳子。", "开头两个声音连起来，结尾合上双唇。")
    ],
    clothes: [
      word("clothes", "hat", "帽子", "这是戴在头上的帽子。", "像轻轻哈气，最后舌尖碰一下上面。"),
      word("clothes", "shirt", "上衣", "这是一件短袖上衣，穿在身上。", "开头像轻轻说嘘，结尾轻轻收住。"),
      word("clothes", "shoes", "鞋子", "这是穿在脚上的鞋子。", "开头像说嘘，嘴唇收圆，再带一点嗡嗡声。"),
      word("clothes", "pants", "裤子", "这是长裤。穿裤子时，一只脚伸进一条裤腿。", "一小拍，跟着示范轻轻收尾。"),
      word("clothes", "socks", "袜子", "这是一双软软的袜子，穿在鞋子里面。", "开头像轻轻吹气，结尾连起来。"),
      word("clothes", "coat", "外套", "这是天冷时穿在外面的外套。", "嘴唇从打开到收圆，最后轻轻收住。")
    ],
    picnic: [
      word("picnic", "water", "水", "这是可以喝的水。口渴了就喝点水。", "听两拍，第一拍更响。"),
      word("picnic", "rice", "米饭", "这是煮熟的米饭，一粒一粒的。", "中间的声音滑一下，最后轻轻吹气。"),
      word("picnic", "juice", "果汁", "这是用水果做的果汁。", "嘴唇收圆，最后轻轻吹气。"),
      word("picnic", "soup", "汤", "这是一碗汤，可以用勺子喝。", "嘴唇收圆，最后把双唇轻轻合上。"),
      word("picnic", "cheese", "奶酪", "这是用牛奶做的奶酪。", "开头像一小股气，结尾带一点嗡嗡声。"),
      word("picnic", "grape", "葡萄", "这是葡萄，好多颗长在一起。", "开头两个声音连起来，最后轻轻合上嘴唇。"),
      word("picnic", "strawberry", "草莓", "这是红红的草莓，上面有好多小点点。", "跟着示范听三拍，第一拍更响。")
    ],
    playroom: [
      word("playroom", "ball", "球", "这是圆圆的球，可以滚来滚去。", "双唇合上再打开，舌尖轻轻收尾。"),
      word("playroom", "blocks", "积木", "这是积木，可以搭成高高的塔。", "开头两个声音连起来，结尾轻轻吹气。"),
      word("playroom", "kite", "风筝", "这是风筝。有风的时候，它能飞到天上。", "中间的声音滑一下，最后舌尖轻轻收住。"),
      word("playroom", "doll", "玩具娃娃", "这是可以抱在怀里的玩具娃娃。", "一小拍，最后舌尖轻轻抬起来。"),
      word("playroom", "drum", "鼓", "这是鼓，敲起来咚咚响。", "开头连起来，最后把双唇轻轻合上。"),
      word("playroom", "robot", "机器人", "这是玩具机器人，有方方的脑袋。", "两小拍，第一拍更响。")
    ],
    daily: [
      word("daily", "eat", "吃东西", "把食物送进嘴里，这叫吃东西。", "中间的声音稍微拉长，结尾轻轻收住。"),
      word("daily", "drink", "喝水", "用杯子喝水，咕咚咕咚喝一口。", "开头两个声音连起来，结尾轻轻发 /k/。"),
      word("daily", "wash", "洗一洗", "用水和肥皂洗一洗，把小手洗干净。", "开头嘴唇圆圆的，最后像轻轻说嘘。"),
      word("daily", "walk", "走路", "一只脚接一只脚往前走，这叫走路。", "开头把嘴唇收圆，最后轻轻发 /k/。"),
      word("daily", "clap", "拍手", "把两只手拍在一起，这叫拍手。", "开头两个声音连起来，最后轻轻合上嘴唇。"),
      word("daily", "sit", "坐下", "弯弯腿，在椅子上坐下。", "中间短短的一拍，最后舌尖轻轻碰上面。")
    ]
  };

  var WORLDS = [
    { id: "animals", cn: "动物森林", en: "Animal friends", emoji: "🌳", c: "#648F52", tint: "#ECF2DF", desc: "和小动物打个招呼", icon: WORDS.animals[0].img },
    { id: "food", cn: "美味厨房", en: "Yummy time", emoji: "🍎", c: "#CB7952", tint: "#F9EBDD", desc: "说出喜欢的好味道", icon: WORDS.food[0].img },
    { id: "colors", cn: "彩虹画室", en: "Little colors", emoji: "🎨", c: "#B38A47", tint: "#F9F0D9", desc: "把颜色说给菲菲听", icon: WORDS.colors[2].img },
    { id: "family", cn: "温暖小家", en: "My family", emoji: "🏡", c: "#B57785", tint: "#F8E7EB", desc: "叫一叫最爱的家人", icon: WORDS.family[2].img },
    { id: "body", cn: "小小身体", en: "Hello, little me", emoji: "👋", c: "#6C9C95", tint: "#E3F1EE", desc: "指一指，再说一说", icon: WORDS.body[4].img },
    { id: "nature", cn: "自然花园", en: "Outside wonders", emoji: "☀️", c: "#C09545", tint: "#F7F0DB", desc: "发现身边的小美好", icon: WORDS.nature[0].img },
    { id: "transport", cn: "出发小镇", en: "Let's go", emoji: "🚂", c: "#658EA9", tint: "#E6EEF4", desc: "说一声，一起出发", icon: WORDS.transport[2].img },
    { id: "numbers", cn: "数字游乐园", en: "Count with me", emoji: "🎈", c: "#755C96", tint: "#F0E7FA", desc: "一个一个，慢慢说", icon: WORDS.numbers[2].img },
    { id: "actions", cn: "动作操场", en: "Ready, set, go!", emoji: "🪁", c: "#A34A32", tint: "#FCE9D9", desc: "动一动，再开口", icon: WORDS.actions[1].img },
    { id: "school", cn: "书包教室", en: "My school bag", emoji: "🎒", c: "#3F6897", tint: "#E4EFF9", desc: "找找上学的小伙伴", icon: WORDS.school[1].img },
    { id: "toycity", cn: "多美卡小车城", en: "Toy car town", c: "#AD513C", tint: "#FCE5D5", desc: "来车库叫出喜欢的小车", art: WORDS.toycity[0].art, featured: true,
      welcome: { title: "小车出发啦", desc: "叫出小车的名字，让它开上赛道", prompt: "用声音发动车车", cue: "小车停在车库里。听听它叫什么，再用声音让它出发。", reward: "嘟嘟！小车出发啦！" } },
    { id: "farm", cn: "动物农场", en: "Farm friends", c: "#627C3E", tint: "#EDF2D6", desc: "去红谷仓找奶牛、小马和小猪", art: WORDS.farm[0].art, featured: true,
      welcome: { title: "农场早上好", desc: "跟农场里三个小伙伴打招呼", prompt: "跟农场朋友说早安", cue: "农场的朋友起床啦。听听它们的名字，跟着说一说。", reward: "农场的朋友听到你啦！" } },
    { id: "aquarium", cn: "蓝蓝海洋馆", en: "Blue aquarium", c: "#397790", tint: "#DBF1F4", desc: "隔着大玻璃和海洋朋友见面", art: WORDS.aquarium[1].art, featured: true,
      welcome: { title: "玻璃后面是谁", desc: "叫出海洋朋友的名字，送它一串泡泡", prompt: "送给海洋朋友一串泡泡", cue: "玻璃后面有海洋朋友。听听它叫什么，再说一遍送它泡泡。", reward: "咕噜咕噜，泡泡游上去啦！" } },
    { id: "clothes", cn: "穿衣小屋", c: "#8B604B", tint: "#F8E8CF", art: WORDS.clothes[0].art, expansion: true,
      welcome: { title: "今天穿什么", desc: "把衣帽送进小衣柜", prompt: "帮菲菲挑衣服", cue: "出门前，帮菲菲挑衣服吧。先听一听，再跟着说。", reward: "衣柜收到啦！" } },
    { id: "picnic", cn: "草地野餐", c: "#657732", tint: "#ECF2CA", art: WORDS.picnic[6].art, expansion: true,
      welcome: { title: "打开野餐篮", desc: "把好吃的分享给菲菲", prompt: "邀请菲菲来野餐", cue: "野餐开始啦。听听篮子里有什么，再跟着说。", reward: "好吃的摆上来啦！" } },
    { id: "playroom", cn: "玩具乐园", c: "#9A4F4C", tint: "#FBE4D8", art: WORDS.playroom[0].art, expansion: true,
      welcome: { title: "玩具来啦", desc: "叫出喜欢的玩具", prompt: "和菲菲一起玩玩具", cue: "玩具都在等你。听听它们的名字，再跟着说。", reward: "玩具来陪你玩啦！" } },
    { id: "daily", cn: "菲菲的一天", c: "#437D75", tint: "#E2F0E9", art: WORDS.daily[4].art, expansion: true,
      welcome: { title: "跟菲菲做动作", desc: "学说每天做的小动作", prompt: "和菲菲学做小动作", cue: "菲菲在做什么？仔细听听，再跟着说。", reward: "小动作学会啦！" } }
  ];

  var ACTIVITIES = [
    { mode: "echo", cn: "你好，小伙伴", desc: "听示范，和小伙伴打招呼", prompt: "和朋友打个招呼", cue: "先听我说，再点麦克风，和小伙伴打个招呼吧。", reward: "你的声音，小伙伴听到啦！", indices: [0, 1, 2] },
    { mode: "peek", cn: "帘子后面是谁", desc: "点开小帘子，听名字再说", prompt: "点一点，拉开小帘子", cue: "点开小帘子，听听它的名字，再跟我说。", reward: "新朋友认识你啦！", indices: [3, 4, 5] },
    { mode: "wake", cn: "轻轻叫醒它", desc: "听名字，轻轻叫醒伙伴", prompt: "用声音叫醒朋友", cue: "小伙伴睡着啦。听听它的名字，再轻轻叫醒它。", reward: "伸个懒腰，朋友醒啦！", indices: [0, 2, 4] },
    { mode: "magic", cn: "惊喜小盒子", desc: "把听到的词说给宝盒听", prompt: "用声音打开宝盒", cue: "盒子里藏着什么？听一听，把那个词说给宝盒听。", reward: "宝盒打开啦！", indices: [1, 3, 5] },
    { mode: "ripple", cn: "回声小池塘", desc: "先听慢速，录下来听自己的回声", prompt: "听听池塘里的回声", cue: "小池塘会给你回声。先慢慢听，再把你的声音说给它听。", reward: "点一下回声，听听自己！", slow: true, indices: [0, 3, 4] },
    { mode: "stars", cn: "点亮星星路", desc: "每说一个词，就点亮一颗星", prompt: "用声音点亮星星", cue: "每说一个小单词，就能点亮一颗星。我们一起试试吧。", reward: "星星听到你，亮起来啦！", indices: [1, 2, 5] },
    { mode: "light", cn: "小灯亮起来", desc: "读一个小单词，点亮一扇窗", prompt: "点亮三扇小窗", cue: "你说出一个单词，一扇小窗就会亮起来。先听我说。", reward: "暖暖的小窗亮起来了！", indices: [2, 4, 3] },
    { mode: "post", cn: "声音邮局", desc: "把三个声音印章盖上明信片", prompt: "寄一张声音明信片", cue: "跟着说三个单词，给声音明信片盖上印章。", reward: "啪嗒！一个声音印章到手啦！", indices: [5, 0, 1] }
  ];

  var LEVELS = [];
  function selectWords(pool, indices) {
    var picks = [];
    indices.forEach(function (index) {
      var candidate = pool[index % pool.length];
      if (picks.indexOf(candidate) === -1) picks.push(candidate);
    });
    pool.forEach(function (candidate) {
      if (picks.length < 3 && picks.indexOf(candidate) === -1) picks.push(candidate);
    });
    return picks;
  }
  function addWordLevels(world, activities) {
    activities.forEach(function (activity, index) {
      var welcome = activity.mode === "echo" && world.welcome;
      var pool = WORDS[world.id];
      // Longer lists cycle through all words without changing the established lessons.
      var indices = pool.length > 6 ? [index * 3, index * 3 + 1, index * 3 + 2] : activity.indices;
      LEVELS.push({
        id: world.id + "-speak-" + (index + 1),
        worldId: world.id,
        indexInWorld: index + 1,
        mode: activity.mode,
        title: welcome ? welcome.title : activity.cn,
        desc: welcome ? welcome.desc : activity.desc,
        prompt: welcome ? welcome.prompt : activity.prompt,
        cue: welcome ? welcome.cue : activity.cue,
        reward: welcome ? welcome.reward : activity.reward,
        cueKey: welcome ? world.id + "-welcome" : activity.mode,
        slow: Boolean(activity.slow),
        words: selectWords(pool, indices)
      });
    });
  }
  WORLDS.forEach(function (world) { addWordLevels(world, ACTIVITIES); });

  function phrase(display, cn, intro, art, hint) {
    return { en: display.toLowerCase().replace(/[,.!?]/g, ""), display: display, cn: cn, intro: intro,
      art: "phrase-" + art, hint: hint, phrase: true };
  }
  function dialogue(title, words) { return { title: title, words: words }; }
  var phraseScenes = [
    { id: "greetings", cn: "问候小路", c: "#4F7751", tint: "#E9F1CD", stories: [
      dialogue("早上见到朋友", [
        phrase("Good morning!", "早上好", "早上见到小伙伴，可以说：早上好。", "sunrise", "早上见面时，可以请孩子用这句话打招呼。"),
        phrase("How are you?", "你好吗", "想问问朋友今天怎么样，可以说：你好吗？", "question", "家长可以问，孩子再用下一句回答。"),
        phrase("I'm fine.", "我很好", "朋友问你好吗？觉得不错，就说：我很好。", "smile", "让孩子说说自己今天的感觉，再跟读。")
      ]),
      dialogue("见面和道别", [
        phrase("Nice to meet you!", "很高兴见到你", "第一次见到新朋友，可以说：很高兴见到你。", "meet", "和玩偶第一次见面时说一遍。"),
        phrase("See you later!", "回头见", "跟朋友说再见，还想下次见，就说：回头见。", "wave", "收玩具时挥挥手，和玩偶说回头见。"),
        phrase("Good night!", "晚安", "晚上睡觉前，可以对家人说：晚安。", "moon", "关灯前用这句话道晚安。")
      ])
    ] },
    { id: "manners", cn: "礼貌小镇", c: "#9F6553", tint: "#F9E6D8", stories: [
      dialogue("请人帮个忙", [
        phrase("Excuse me.", "打扰一下", "想请别人听你说时，可以先说：打扰一下。", "excuse", "和孩子演一演怎样礼貌地叫住对方。"),
        phrase("Can you help me?", "你能帮我吗", "打不开盒子时，可以问：你能帮我吗？", "help", "拿一个盖好的小盒子，让孩子练习求助。"),
        phrase("Thank you!", "谢谢你", "有人帮了你的忙，记得说：谢谢你。", "thanks", "帮孩子做件小事，留一点时间让孩子回应。")
      ]),
      dialogue("说声对不起", [
        phrase("I'm sorry.", "对不起", "不小心碰到别人时，可以说：对不起。", "sorry", "用玩偶示范一个小小的意外。"),
        phrase("That's okay.", "没关系", "朋友说了对不起，你可以说：没关系。", "okay", "让两个玩偶轮流说对不起和没关系。"),
        phrase("You're welcome.", "不客气", "别人说谢谢你时，可以回答：不客气。", "welcome", "家长先说谢谢，再等孩子回应。")
      ])
    ] },
    { id: "homecare", cn: "家里的一天", c: "#467B73", tint: "#E4F0E6", stories: [
      dialogue("饭前准备", [
        phrase("I'm hungry.", "我饿了", "肚子咕噜咕噜响，你可以说：我饿了。", "hungry", "吃饭前和孩子一起说这句话。"),
        phrase("I'm thirsty.", "我渴了", "想喝点水时，你可以说：我渴了。", "thirsty", "拿水杯时示范一次，再请孩子跟读。"),
        phrase("Wash your hands.", "洗洗你的小手", "吃饭前，听到这句话就去洗洗你的小手。", "soapy", "说完就和孩子一起去洗小手。")
      ]),
      dialogue("从出门到睡觉", [
        phrase("Put on your shoes.", "穿上你的鞋子", "要出门啦，先穿上你的鞋子。", "shoes", "出门穿鞋时说这句话。"),
        phrase("Let's go!", "我们出发吧", "都准备好啦，可以说：我们出发吧！", "go", "说完一起出门或走到房间另一头。"),
        phrase("Time for bed.", "该睡觉了", "天黑了，快钻进被窝。该睡觉了。", "bed", "睡前读完故事后说一遍。")
      ])
    ] },
    { id: "playtime", cn: "一起玩吧", c: "#8C5869", tint: "#F4E4EA", stories: [
      dialogue("邀请朋友一起玩", [
        phrase("Let's play!", "我们一起玩吧", "想邀请朋友玩球，可以说：我们一起玩吧。", "ball", "对家人或玩偶发出邀请。"),
        phrase("Can I play?", "我可以一起玩吗", "朋友正在玩积木，你可以问：我可以一起玩吗？", "join", "和孩子交换角色，轮流加入对方的游戏。"),
        phrase("Here you go.", "给你", "把玩具递给朋友时，可以一边递一边说：给你。", "give", "练习时真的递一个小玩具给对方。")
      ]),
      dialogue("轮流玩一玩", [
        phrase("My turn!", "轮到我啦", "轮到你自己玩时，可以说：轮到我啦。", "my-turn", "轮流滚球，轮到自己时说。"),
        phrase("Your turn!", "轮到你啦", "把球交给朋友，可以说：轮到你啦。", "your-turn", "把球推给对方时说。"),
        phrase("One more time!", "再来一次", "玩得很开心，还想再玩，就说：再来一次。", "again", "和孩子再玩一轮，做完一起说。")
      ])
    ] }
  ];
  var PHRASES = [];
  function addPhraseScene(scene) {
    var world = { id: scene.id, cn: scene.cn, c: scene.c, tint: scene.tint,
      art: scene.stories[0].words[0].art, phrase: true };
    if (scene.scenery) { world.scenery = scene.scenery; world.library = true; }
    WORLDS.push(world);
    scene.stories.forEach(function (story, index) {
      LEVELS.push({ id: scene.id + "-say-" + (index + 1), worldId: scene.id,
        indexInWorld: index + 1, mode: "phrase", title: story.title, words: story.words });
      PHRASES.push.apply(PHRASES, story.words);
    });
  }
  phraseScenes.forEach(addPhraseScene);

  function audioKey(en) { return en.replace(/['’]/g, "").replace(/ /g, "-"); }

  var expansion = window.GameExpansion;
  expansion.words.forEach(function (spec) {
    var id = spec[0];
    var entries = spec[5].map(function (item) {
      return { en: item[0], cn: item[1], intro: item[2], art: "atlas-" + item[0],
        hint: "看图说说「" + item[1] + "」，找机会在生活中再说一遍。" };
    });
    WORDS[id] = entries;
    var world = { id: id, cn: spec[1], scenery: spec[2], c: spec[3], tint: spec[4], art: entries[0].art, library: true };
    WORLDS.push(world);
    addWordLevels(world, ACTIVITIES.slice(0, 5));
  });
  expansion.phrases.forEach(function (spec) {
    addPhraseScene({ id: spec[0], cn: spec[1], scenery: spec[2], c: spec[3], tint: spec[4],
      stories: spec[5].map(function (story) {
        return dialogue(story[0], story[1].map(function (item) {
          var entry = phrase(item[0], item[1], item[2], "", "和孩子轮流扮演对话里的两个人，试着说出这句话。");
          entry.art = "atlas-phrase-" + audioKey(entry.en);
          return entry;
        }));
      }) });
  });

  var juiceOrder = phrase("Can I have some juice?", "可以给我点果汁吗",
    "想喝果汁，可以说：可以给我点果汁吗？", "juice", "先让孩子选一杯饮料，再练习用英语点单。");
  PHRASES.push(juiceOrder);
  function line(en) { return PHRASES.find(function (item) { return item.en === en; }); }
  var tableStory = {
    id: "attable-dialogue", worldId: "attable", indexInWorld: 4, mode: "phrase", title: "餐桌小剧场",
    words: [line("can i have some water"), line("thank you"), line("here you go")],
    orders: { water: line("can i have some water"), juice: juiceOrder },
    reply: line("here's your cup")
  };
  LEVELS.push(tableStory);

  window.GAME_DATA = {
    MASCOTS: { wave: "assets/mascots/wave.png", cheer: "assets/mascots/cheer.png" },
    WORDS: WORDS, WORLDS: WORLDS, LEVELS: LEVELS, ACTIVITIES: ACTIVITIES, PHRASES: PHRASES,
    PRACTICE_ITEMS: Object.values(WORDS).flat().concat(PHRASES),
    TABLE_STORY: tableStory,
    audioKey: audioKey,
    FOLLOW_CUE: "点麦克风，跟我读。",
    PRAISE: [
      { key: "praise-excellent", cn: "你真棒！", en: "Excellent!" },
      { key: "praise-great-job", cn: "你做得真好！", en: "Great job!" },
      { key: "praise-well-done", cn: "你说出来啦！", en: "Well done!" },
      { key: "praise-high-five", cn: "来击个掌吧！", en: "High five!" },
      { key: "praise-nice-work", cn: "勇敢开口，真棒！", en: "Nice work!" }
    ],
    NAV_CUES: {
      "map-help": "点一张大图，去找你喜欢的朋友。也可以点三角形，跟菲菲出发。",
      "open-curtain": "点点小帘子，看看里面是谁。",
      "next-word": "点箭头，找下一位朋友。",
      "next-phrase": "点箭头，试试下一句。",
      "table-choose": "你想喝什么？点一杯水，或者果汁。",
      "table-pass": "轮到菲菲啦！点一下杯子，递给我吧。",
      "spark-next": "点一下亮亮的图案，或点箭头继续。",
      "take-reward": "点大星星，收下小奖励。",
      "try-or-skip": "可以再说一次，也可以点箭头继续。",
      "mic-help": "请大朋友帮忙开麦克风，或点箭头继续。",
      "mission-done": "小冒险完成啦！还想玩，就点三角形。也可以回地图休息一下。",
      "postcard-done": "明信片做好啦！点小图可以再听，还想玩就点三角形。",
      "sticker-done": "岛屿贴纸到手啦！点小书看看吧。"
    },
    QUESTIONS_PER_LEVEL: 3,
    TOTAL_WORDS: Object.values(WORDS).reduce(function (n, words) { return n + words.length; }, 0)
  };
})();
