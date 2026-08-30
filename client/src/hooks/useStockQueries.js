import { useQuery, useQueries } from '@tanstack/react-query';
import { searchStocks, getNews, getStockDetails } from '@/lib/actions/finnhub.actions';

export const useSearchStocks = (query) => {
  return useQuery({
    queryKey: ['searchStocks', query],
    queryFn: () => searchStocks(query),
    enabled: typeof query === 'string', // Allow empty string for popular stocks
  });
};

export const useStockNews = (symbols) => {
  return useQuery({
    queryKey: ['stockNews', symbols],
    queryFn: () => getNews(symbols),
    enabled: !!symbols,
  });
};

export const useMultipleStockDetails = (watchlist) => {
  return useQueries({
    queries: (watchlist || []).map((item) => ({
      queryKey: ['stockDetails', item.symbol],
      queryFn: () => getStockDetails(item.symbol),
      enabled: !!item.symbol,
    })),
  });
};
