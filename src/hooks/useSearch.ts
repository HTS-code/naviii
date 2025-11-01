import enginesMap from '@/assets/config/searchEngine.json';
import type { SearchCommand, SearchEngineMap } from '@/types/searchBar.d.ts';
import { ref } from 'vue';
const searchEngineMap: SearchEngineMap = enginesMap;
const defaultEngineKey = ref<SearchCommand>('g');
export function useSearch() {
  /**
   * @method 修改搜索引擎对象
   * @param input 搜索框值（默认是谷歌）
   */
  const changeSearchEngineKey = (input: string = 'g'): void => {
    const key = input.split(' ', 1)[0] as SearchCommand;
    if (key in searchEngineMap) {
      defaultEngineKey.value = key;
    }
  };
  /**
   * @method 获取搜索引擎对象
   * @param input 搜索框值（默认是谷歌）
   */
  const omniSearch = (key: keyof SearchEngineMap, input: string): void => {
    let url = '';
    if (input) {
      const searchUrl = searchEngineMap[key].url;
      const prefix = key + ' ';
      const content = input.replace(prefix, '');
      if (content) {
        url = searchUrl + content;
        console.log(key, input, url);
        window.open(encodeURI(url), '_blank');
      }
    }
  };
  return {
    searchEngineMap,
    defaultEngineKey,
    changeSearchEngineKey,
    omniSearch,
  };
}
