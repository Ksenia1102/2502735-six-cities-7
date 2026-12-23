import getRatingWidth from './get-rating-width';

describe('Function: getRatingWidth', () => {
  it('should round the rating', () => {
    expect(getRatingWidth(3.1)).toBe('60%');
    expect(getRatingWidth(4.5)).toBe('100%');
  });
});
