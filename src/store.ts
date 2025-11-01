import { reactive } from "vue";
import {
  siderMode as defaultSiderMode,
  bookMarks as defaultBookMarks,
  searchJump as defaultSearchJump,
  openBookMarkJump as defaultOpenBookMarkJump,
} from "@/assets/ts/custom";
import { LocalDB } from "@/assets/ts/db";
import { defaultEngine } from "@/assets/ts/search";

const db = new LocalDB();
const userbookMarks = db.bookMarks;
const searchJump = db.searchJump;
const openBookMarkJump = db.openBookMarkJump;
const searchEngine = db.searchEngine;
const isDarkTheme = db.theme == "dark" ? true : false;
const siderMode = defaultSiderMode;
const showSettingPage = false;
const bookMarks =
  userbookMarks && typeof userbookMarks != "string"
    ? userbookMarks
    : defaultBookMarks;

export const store = reactive({
  bookMarks: bookMarks,
  isDarkTheme: isDarkTheme,
  siderMode: siderMode,
  showSettingPage: showSettingPage,
  changeSiderMode() {
    if (this.siderMode < 2) {
      this.siderMode += 1;
    } else {
      this.siderMode = 0;
    }
  },
  searchJump: searchJump ? searchJump : defaultSearchJump,
  openBookMarkJump: openBookMarkJump
    ? openBookMarkJump
    : defaultOpenBookMarkJump,
  searchEngine:
    searchEngine && typeof searchEngine != "string"
      ? searchEngine
      : defaultEngine,
  setBookMarks(content: string) {
    if (content) {
      const contentObject: BookMarks[] = JSON.parse(content);
      this.bookMarks = contentObject;
    } else {
      this.bookMarks = defaultBookMarks;
    }
    db.bookMarks = this.bookMarks;
  },
  setSearchJump(value: string) {
    this.searchJump = value;
    db.searchJump = this.searchJump;
  },
  setOpenBookMarkJump(value: string) {
    this.openBookMarkJump = value;
    db.openBookMarkJump = this.openBookMarkJump;
  },
});
