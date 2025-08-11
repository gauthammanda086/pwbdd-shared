// sharedContext.ts
export const sharedContext: {
    highlights: { [key: string]: string };
    awards: { [key: string]: string }
    fuelEconomyData: Record<string, string>
  } = {
    highlights: {},
    awards:{},
    fuelEconomyData: {}
  };



  export const sharedContext1: {
    badges: Record<string, string>;
    warranties: Record<string, string>;
  } = {
    badges: {},
    warranties:{}
  };