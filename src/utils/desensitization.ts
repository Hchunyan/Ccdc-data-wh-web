// export * from './url-helper';
// 团队脱敏处理
export const teamNameHide = (text: any) => {
  // 定义需要保留的字符数量（前后）
  // if (text) {
  //   if (text.length && text.length <= 4) {
  //     if (text.length === 2) {
  //       text = text.substring(0, 1) + '*'; // 截取name 字符串截取第一个字符，
  //       return text; // 张三显示为张*
  //     } else if (text.length === 3) {
  //       text = text.substring(0, 1) + '*' + text.substring(2, 3); // 截取第一个和第三个字符
  //       return text; // 李思思显示为李*思
  //     } else if (text.length > 3) {
  //       // name = name.substring(0, 1) + '**' + name.substring(3, name.length); // 截取第一个和大于第4个字符
  //       text = text.substring(0, 1) + '**';
  //       return text; // 王二麻子显示为王**子
  //     } else {
  //       return text + '*'; // 王二麻子显示为王**子
  //     }
  //   }
  //   if (text.length && text.length <= 5) {
  //     // 保留第1个字和最后2个字，中间用*替代
  //     return `${text.charAt(0)}${'*'.repeat(text.length - 3)}${text.slice(-3)}`
  //   }
  //   if (text.length > 5 && text.length < 10) {
  //     // 保留最后5个字
  //     return text.replace(/.(?=.{5})/g, '*')
  //   }
  //   if (text.length >= 10) {
  //     // 隐去最后5个字前面的4个字
  //     let reversedStr = [...text].reverse().join('')
  //     let modifiedStr = reversedStr.replace(/(.{5})(.{4})/, (match, g1, g2) => {
  //       return g1 + g2.replace(/./g, '*')
  //     })
  //     let finalStr = [...modifiedStr].reverse().join('')
  //     return finalStr
  //   }
  // } else {
  //   return text;
  // }
  return text;
}
// 手机号做脱敏处理
export const phoneHide = (phone: any) => {
  // if (phone) {
  //   let reg = /^(1[3-9][0-9])\d{4}(\d{4}$)/; // 定义手机号正则表达式
  //   phone = phone.replace(reg, '$1****$2');
  //   return phone; // 输出为131****1234
  // } else {
  //   return phone;
  // }
  return phone;
}
// 手机号脱敏
export const encryptPhone = (str: any) => {
  // if (str != null && str !== undefined) {
  //   let pat = /(\d{3})\d*(\d{4})/;
  //   return str.replace(pat, '$1****$2');
  // } else {
  //   return str;
  // }
  return str;
}
// 身份证号脱敏
export const cardHide = (card: any) => {
  // if (card) {
  //   const reg = /^(.{6})(?:\d+)(.{4})$/; // 匹配身份证号前6位和后4位的正则表达式
  //   const maskedIdCard = card.replace(reg, '$1******$2'); // 身份证号脱敏，将中间8位替换为“*”
  //   return maskedIdCard; // 输出：110108******0101
  // } else {
  //   return card;
  // }
  return card;
}
// 姓名脱敏
export const nameHide = (name: any) => {
  // if (name) {
  //   if (name.length === 11) {
  //     const reg = /(\d{3})\d*(\d{4})/; // 匹配身份证号前6位和后4位的正则表达式
  //     const maskedIdCard = name.replace(reg, '$1****$2'); // 身份证号脱敏，将中间8位替换为“*”
  //     return maskedIdCard; // 输出：110108******0101
  //   } else {
  //     // console.log(name.length, name)
  //     if (name.length === 2) {
  //       name = name.substring(0, 1) + '*'; // 截取name 字符串截取第一个字符，
  //       return name; // 张三显示为张*
  //     } else if (name.length === 3) {
  //       name = name.substring(0, 1) + '*' + name.substring(2, 3); // 截取第一个和第三个字符
  //       return name; // 李思思显示为李*思
  //     } else if (name.length > 3) {
  //       // name = name.substring(0, 1) + '**' + name.substring(3, name.length); // 截取第一个和大于第4个字符
  //       name = name.substring(0, 1) + '**';
  //       return name; // 王二麻子显示为王**子
  //     } else {
  //       return name + '*'; // 王二麻子显示为王**子
  //     }
  //   }

  // } else {
  //   return name;
  // }
  return name;
}
// 邮箱脱敏
export const emailHide = (email: any) => {
  // let newEmail: any = email;
  // if (email) {
  //   if (String(email).indexOf('@') > 0) {
  //     let str = email.split('@');
  //     let _s = '';
  //     if (str[0].length > 3) { // @前面多于3位
  //       for (let i = 3; i < str[0].length; i++) {
  //         _s += '*';
  //       }
  //       newEmail = str[0].substr(0, 3) + _s + '@' + str[1];
  //     } else { // @前面小于等于于3位
  //       for (let i = 1; i < str[0].length; i++) {
  //         _s += '*';
  //       }
  //       newEmail = str[0].substr(0, 1) + _s + '@' + str[1];
  //     }
  //   }
  //   return newEmail;
  // } else {
  //   return email;
  // }
  return email;
}
// 新增节点
export const addChildNode = (parentId, newNode, list) => {
  // 递归搜索树，找到指定的父节点
  function findParent(nodes, key) {
    for (let node of nodes) {
      if (node.key === key) {
        return node;
      }
      if (node.children) {
        const found = findParent(node.children, key);
        if (found) return found;
      }
    }
    return null;
  }

  // 查找父节点并添加子节点
  const parent = findParent(list, parentId);
  if (parent) {
    if (!parent.children) {
      parent.children = [];
    }
    parent.children.push(newNode);
    // parent.children = [];
    // parent.children = newNode;
    return true; // 添加成功
  }
  return false; // 未找到父节点
}
//获取节点
export const getChildNode = (parentId, newNode, list) => {
  // 递归搜索树，找到指定的父节点
  function findParent(nodes, id) {
    for (let node of nodes) {
      if (node.id === id) {
        return node;
      }
      if (node.children) {
        const found = findParent(node.children, id);
        if (found) return found;
      }
    }
    return null;
  }

  // 查找父节点并添加子节点
  const parent = findParent(list, parentId);
  if (parent) {
    if (!parent.children) {
      parent.children = [];
    }
    console.log(parent, newNode, '111parent',)
    // parent.children.push(newNode);
    parent.children = [];
    parent.children = newNode;
    return true; // 添加成功
  }
  return false; // 未找到父节点
}
// 更新节点名称
export const updateNode = (key, newData, newProfile, list) => {
  for (let tree of list) {
    if (tree.key === key) {
      tree.classifyName = newData; // 更新节点数据
      tree.classifyProfile = newProfile;
      // tree.key = tree.key + 1
      return true;
    }
    if (tree.children) {
      for (let i = 0; i < tree.children.length; i++) {
        if (updateNode(tree.children[i], key, newData, newProfile)) {
          return true; // 如果子节点更新成功，则返回true
        }
      }
    }
  }
  return null; // 没有找到节点
}
// 更新节点显示状态
export const updateNodeFlag = (id, newData, list) => {
  for (let tree of list) {
    if (tree.id === id) {
      tree.displayFlag = newData; // 更新节点数据
      // tree.id = tree.id + 1
      return true;
    }
    if (tree.children) {
      for (let i = 0; i < tree.children.length; i++) {
        if (updateNode(tree.children[i], id, newData)) {
          return true; // 如果子节点更新成功，则返回true
        }
      }
    }
  }
  return null; // 没有找到节点
}
/**
 * @description 扁平化下拉数据
 * @param arr 下拉数据
 * */
export const flatten = (arr: any[]): any[] => {
  return arr.reduce((pre, cur) => {
      return pre.concat(Array.isArray(cur.children) ? flatten(cur.children) : cur)
  }, [])
}

/**
 * 数组按某个字段排序(升序) PS：降序改为parseInt(b[field]) - parseInt(a[field]))
 * @param arr 数组
 * @param field 需要排序的字段
 * @returns 排序后的数组
 */
export const ArraySort = (arr: any, field: string) => {
  return arr.sort((a: any, b: any) => parseInt(a[field]) - parseInt(b[field]))
}

/**
 * 判断一个值是否为数组并且不为空
 * @variable 需要进行判断的值
 * @returns true/false
 */
export const isArrayNotEmpty = (variable: any) => {
  return Array.isArray(variable) && variable.length > 0
}

/**
 * 判断一个值是否是空的：空字符 或 undefined 或 null
 * @param value 要判断的值
 * @returns true/false
 */
export const isEmptyValue = (value: string | number | null | undefined) => {
  return (
      value === undefined || value === null || (typeof value === 'string' && value.trim() === '')
  )
}

/**
 * 防抖函数
 * @param fun 执行的方法
 * @param wait 等待时间
 * @returns
 */
export function debounce(fun: any, wait = 300) {
  let timer: any
  return function (...args: any[]) {
      if (timer) {
          clearTimeout(timer)
      }
      timer = setTimeout(() => {
          fun.call(this, ...args)
      }, wait)
  }
}

