export type SearchEngineMap = Record<SearchCommand, SearchEngineDetails>;

export type SearchEngineDetail = {
  name: string;
  url: string;
  icon: string;
};

export type SearchCommand = 'g' | 'gh' | 'e';
