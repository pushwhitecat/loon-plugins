/*
 * 滴滴出行去广告（Surge 原生版脚本）
 * 与 Didi_Remove_Ads.lpx 全部 16 条 jq 清洗逻辑 1:1 保持一致，含完整空值与布局防护。
 */

function isObj(v) {
  return v !== null && typeof v === "object" && !Array.isArray(v);
}

function delKeys(target, keys) {
  if (!isObj(target)) return false;
  let changed = false;
  for (let i = 0; i < keys.length; i++) {
    const k = keys[i];
    if (Object.prototype.hasOwnProperty.call(target, k)) {
      delete target[k];
      changed = true;
    }
  }
  return changed;
}

function filterArr(arr, pred) {
  const next = arr.filter(pred);
  return { arr: next, changed: next.length !== arr.length };
}

const KEEP_NAV_IDS = new Set([
  "dache_anycar",
  "driverservice",
  "bike",
  "carmate",
  "nav_more_v3",
]);
const KEEP_BOTTOM_IDS = new Set(["v6x_home", "home_page", "user_center"]);
const DROP_TOP_NAMES = new Set(["旅行", "车主"]);
const KEEP_UC_CARDS = new Set([
  "center_base_info_card",
  "center_order_related_card",
  "center_wallet_finance_card",
]);
const DROP_ME_TITLES = new Set([
  "天天领福利",
  "金融服务",
  "更多服务",
  "企业服务",
  "安全中心",
]);

function handle(url, obj) {
  if (!isObj(obj)) return false;

  // 14. 资产页模块开关（不要求原 data 为对象）
  if (/^https:\/\/manhattan\.webapp\.xiaojukeji\.com\/zootopia\/api\/my-assets\/module-is-show/.test(url)) {
    obj.data = [];
    return true;
  }

  const data = obj.data;
  if (!isObj(data)) return false;
  let changed = false;

  // 1. 活动聚合配置
  if (/^https:\/\/res\.xiaojukeji\.com\/resapi\/activity\/mget/.test(url)) {
    obj.data = {};
    return true;
  }

  // 2. 首页核心导航与底栏/顶栏
  if (/^https:\/\/conf\.diditaxi\.com\.cn\/homepage\/v\d+\/core/.test(url)) {
    const navCard = data.order_cards && data.order_cards.nav_list_card;
    if (isObj(navCard) && Array.isArray(navCard.data)) {
      const r = filterArr(navCard.data, (x) => isObj(x) && KEEP_NAV_IDS.has(x.nav_id));
      if (r.changed) {
        navCard.data = r.arr;
        changed = true;
      }
    }
    const bottomCard = data.disorder_cards && data.disorder_cards.bottom_nav_list;
    if (isObj(bottomCard) && Array.isArray(bottomCard.data)) {
      const r = filterArr(bottomCard.data, (x) => isObj(x) && KEEP_BOTTOM_IDS.has(x.id));
      if (r.changed) {
        bottomCard.data = r.arr;
        changed = true;
      }
    }
    const topData = data.disorder_cards && data.disorder_cards.top_nav_list && data.disorder_cards.top_nav_list.data;
    if (isObj(topData) && Array.isArray(topData.top_nav_info)) {
      const r = filterArr(topData.top_nav_info, (x) => !(isObj(x) && DROP_TOP_NAMES.has(x.name)));
      if (r.changed) {
        topData.top_nav_info = r.arr;
        changed = true;
      }
    }
    return changed;
  }

  // 3. 首页 fast 营销卡片
  if (/^https:\/\/conf\.diditaxi\.com\.cn\/homepage\/v\d+\/other\/fast/.test(url)) {
    if (delKeys(data.order_cards, ["marketing_card", "super_banner_card", "car_owner_widget_card", "widget_card"])) {
      changed = true;
    }
    if (delKeys(data.disorder_cards, ["communicate_card", "not_login_bottom_bar", "riding_code_card"])) {
      changed = true;
    }
    const carIconData = data.disorder_cards && data.disorder_cards.car_icon && data.disorder_cards.car_icon.data;
    if (delKeys(carIconData, ["icon_info_new_agreement"])) {
      changed = true;
    }
    return changed;
  }

  // 4. 首页 slow 流失挽回横幅
  if (/^https:\/\/conf\.diditaxi\.com\.cn\/homepage\/v\d+\/other\/slow/.test(url)) {
    return delKeys(data.order_cards, ["new_loss_banner_card"]);
  }

  // 5. 动态配置
  if (/^https:\/\/conf\.diditaxi\.com\.cn\/dynamic\/conf/.test(url)) {
    if (delKeys(data, ["bottom_bar"])) changed = true;
    if (isObj(data.dache_card_info) && Object.keys(data.dache_card_info).length > 0) {
      data.dache_card_info = {};
      changed = true;
    }
    return changed;
  }

  // 6. 海外首页横幅
  if (/^https:\/\/conf\.diditaxi\.com\.cn\/homepage\/v1\/oversea\/layout/.test(url)) {
    return delKeys(data.instances, ["oversea_main_banner"]);
  }

  // 7. 打车首页推广卡
  if (/^https:\/\/api\.udache\.com\/gulfstream\/porsche\/v1\/dache_homepage_layout/.test(url)) {
    return delKeys(data.instances, ["xp-card-01"]);
  }

  // 8. 叫车场景列表去优惠商城
  if (/^https:\/\/api\.udache\.com\/gulfstream\/pre-sale\/v1\/other\/pGetSceneList/.test(url)) {
    if (Array.isArray(data.scene_list)) {
      const r = filterArr(data.scene_list, (x) => !(isObj(x) && x.text === "优惠商城"));
      if (r.changed) {
        data.scene_list = r.arr;
        changed = true;
      }
    }
    if (Array.isArray(data.show_data)) {
      for (let i = 0; i < data.show_data.length; i++) {
        const s = data.show_data[i];
        if (isObj(s) && Array.isArray(s.scene_ids)) {
          const r = filterArr(s.scene_ids, (id) => id !== "scene_coupon_mall");
          if (r.changed) {
            s.scene_ids = r.arr;
            changed = true;
          }
        }
      }
    }
    return changed;
  }

  // 9. 行程中页面去推广组件
  if (/^https:\/\/api\.udache\.com\/gulfstream\/passenger-center\/v2\/other\/pInTripLayout/.test(url)) {
    if (Array.isArray(data.order_components)) {
      if (data.order_components.length > 8 && isObj(data.order_components[8])) {
        if (delKeys(data.order_components[8], ["data"])) changed = true;
      }
      const r = filterArr(data.order_components, (x) => !(isObj(x) && x.name === "passenger_common_casper"));
      if (r.changed) {
        data.order_components = r.arr;
        changed = true;
      }
    }
    return changed;
  }

  // 10. 个人中心 layout（保留基础信息/订单/钱包，防错位）
  if (/^https:\/\/common\.diditaxi\.com\.cn\/common\/v[5-9]\/usercenter\/layout/.test(url)) {
    if (isObj(data.layout) && Array.isArray(data.layout.order)) {
      const r = filterArr(data.layout.order, (k) => KEEP_UC_CARDS.has(k));
      if (r.changed) {
        data.layout.order = r.arr;
        changed = true;
      }
    }
    if (isObj(data.instances)) {
      const keys = Object.keys(data.instances);
      for (let i = 0; i < keys.length; i++) {
        if (!KEEP_UC_CARDS.has(keys[i])) {
          delete data.instances[keys[i]];
          changed = true;
        }
      }
      const wfData = data.instances.center_wallet_finance_card && data.instances.center_wallet_finance_card.data;
      if (isObj(wfData) && Array.isArray(wfData.view_info)) {
        const r = filterArr(wfData.view_info, (x) => isObj(x) && x.title === "优惠卡券");
        if (r.changed) {
          wfData.view_info = r.arr;
          changed = true;
        }
      }
    }
    return changed;
  }

  // 11. 个人中心 me 卡片
  if (/^https:\/\/common\.diditaxi\.com\.cn\/common\/v\d+\/usercenter\/me/.test(url)) {
    if (Array.isArray(data.cards)) {
      const r = filterArr(data.cards, (c) => !(isObj(c) && DROP_ME_TITLES.has(c.title)));
      if (r.changed) {
        data.cards = r.arr;
        changed = true;
      }
      for (let i = 0; i < data.cards.length; i++) {
        const c = data.cards[i];
        if (isObj(c) && c.tag === "wallet") {
          if (Array.isArray(c.items)) {
            const ri = filterArr(c.items, (x) => isObj(x) && x.title === "优惠券");
            if (ri.changed) {
              c.items = ri.arr;
              changed = true;
            }
          }
          if (c.card_type === 4 && Array.isArray(c.bottom_items)) {
            const rb = filterArr(c.bottom_items, (x) => isObj(x) && (x.title === "省钱套餐" || x.title === "出行里程"));
            if (rb.changed) {
              c.bottom_items = rb.arr;
              changed = true;
            }
          }
        }
      }
    }
    return changed;
  }

  // 12. 钱包首页
  if (/^https:\/\/mapi\.xiaojukeji\.com\/passenger-wallet\/api\/v[\d.]+\/wallet\/homepage/.test(url)) {
    if (Array.isArray(data.cardList)) {
      const r = filterArr(data.cardList, (c) => isObj(c) && c.mcode === "index_assets_v6");
      if (r.changed) {
        data.cardList = r.arr;
        changed = true;
      }
      for (let i = 0; i < data.cardList.length; i++) {
        const c = data.cardList[i];
        if (isObj(c.detailData)) {
          if (delKeys(c.detailData, ["myCreditLimit", "noticeList"])) changed = true;
          if (Array.isArray(c.detailData.discountList) && c.detailData.discountList.length > 3) {
            c.detailData.discountList = c.detailData.discountList.slice(0, 3);
            changed = true;
          }
        }
      }
    }
    return changed;
  }

  // 13. 我的资产页借贷/横幅
  if (/^https:\/\/manhattan\.webapp\.xiaojukeji\.com\/zootopia\/api\/my-assets\/get-assets-data/.test(url)) {
    const dropFields = ["myQuotaModularRes", "banner", "myGuaranteeModularRes"];
    if (delKeys(data, dropFields)) changed = true;
    if (delKeys(data.assetsData, dropFields)) changed = true;
    return changed;
  }

  // 15. 零钱页全部配置
  if (/^https:\/\/ddpay\.xiaojukeji\.com\/ddpay\/api\/manhattan-small-change\/get-all-config/.test(url)) {
    data.result = [];
    return true;
  }

  // 16. 零钱页 Apollo 配置
  if (/^https:\/\/ddpay\.xiaojukeji\.com\/ddpay\/api\/manhattan-small-change\/get-apollo-config/.test(url)) {
    if (isObj(data.result)) {
      data.result.hideList = [];
      return true;
    }
    return false;
  }

  return false;
}

if (typeof $response !== "undefined" && typeof $request !== "undefined") {
  (function () {
    const body = $response && $response.body;
    const url = ($request && $request.url) || "";
    if (typeof body !== "string" || !body) {
      $done({});
      return;
    }
    let obj;
    try {
      obj = JSON.parse(body);
    } catch (_) {
      $done({});
      return;
    }
    let changed = false;
    try {
      changed = handle(url, obj);
    } catch (_) {
      changed = false;
    }
    if (changed) $done({ body: JSON.stringify(obj) });
    else $done({});
  })();
} else if (typeof module !== "undefined" && module.exports) {
  module.exports = { handle };
}
