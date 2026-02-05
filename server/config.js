/**
 * 奖品设置
 * type: 唯一标识，0是默认特别奖的占位符，其它奖品不可使用
 * count: 奖品数量
 * title: 奖品描述
 * text: 奖品标题
 * img: 图片地址
 */
const prizes = [
  {
    type: 0,
    count: 2,
    title: "",
    text: "特别奖"
  },
  {
    type: 1,
    count: 1,
    text: "惊喜奖",
    title: "",
    img: []
  },
  {
    type: 5,
    count: 1,
    text: "一等奖",
    title: "",
    img: ["../img/0-1.png"]
  },
  {
    type: 2,
    count: 5,
    text: "二等奖",
    title: "",
    img: ["../img/1-1.jpg", "../img/1-2.png", "../img/1-3.png", "../img/1-4.jpg"]
  },
  {
    type: 3,
    count: 16,
    text: "三等奖",
    title: "",
    img: ["../img/2-1.jpg", "../img/2-2.jpg"]
  },
  {
    type: 4,
    count: 20,
    text: "奇妙奖",
    title: "",
    img: ["../img/3-1.png", "../img/3-2.png", "../img/3-3.png", "../img/3-4.png"]
  },
];

const EACH_COUNT = {
  4: 10,
  3: 8
};

/**
 * 指定奖项需要排除的人员（按工号/唯一 ID）列表
 * key 对应 prize.type，value 为数组
 */
const PRIZE_EXCLUDES = {
  // 例如：1: ["10001", "10002"]
  // 1: ["000002", "000004", "000006", "000005"],
  // 2: ["000002", "000003", "000007"],
  // 3: ["000002"],
  // 4: ["000002"],
};

module.exports = {
  prizes,
  EACH_COUNT,
  PRIZE_EXCLUDES
};
