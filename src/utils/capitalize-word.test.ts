import capitalizeWord from './capitalize-word';

describe('Function: capitalizeWord', () => {
  it('should make the first letter uppercase', () => {
    expect(capitalizeWord('room')).toBe('Room');
  });
});
