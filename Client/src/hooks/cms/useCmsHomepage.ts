import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";

export interface CmsHomepageHero {
  enabled?: boolean;
  headline?: string;
  subHeadline?: string;
  paragraph?: string;
  PrimaryCtaText?: string;
  PrimaryCtaLink?: string;
  SecondaryCtaText?: string;
  SecondaryCtaLink?: string;
  images?: string[];
}

export interface CmsHomepageData {
  hero?: CmsHomepageHero;
  // other sections exist, but are not needed by the Client hero right now
}

interface CmsHomepageResponse {
  success: boolean;
  message: string;
  data?: CmsHomepageData;
}

async function fetchCmsHomepage(): Promise<CmsHomepageData | null> {
  const { data } = await api.get<CmsHomepageResponse>("/cms/homepage");
  return (data?.data as CmsHomepageData) ?? null;
}

export function useCmsHomepage() {
  const query = useQuery<CmsHomepageData | null, Error>({
    queryKey: ["cms-homepage"],
    queryFn: fetchCmsHomepage,
  });

  const heroImages = (query.data?.hero?.images ?? []).filter(Boolean);

  return {
    homePage: query.data,
    hero: query.data?.hero ?? null,
    heroImages,
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
  };
}
