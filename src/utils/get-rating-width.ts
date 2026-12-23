import { MAX_RATING } from '../const';

function getRatingWidth(rating: number): string {
  return `${(Math.round(rating) / MAX_RATING) * 100}%`;
}

export default getRatingWidth;
