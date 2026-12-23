import { postReviewAction } from '../api-actions';
import commentReducer from './comment-reducer';

describe('Reducer: comment', () => {
  it('should set the flag while sending', () => {
    const result = commentReducer({ isCommentSending: false }, { type: postReviewAction.pending.type });

    expect(result.isCommentSending).toBe(true);
  });

  it.each([postReviewAction.fulfilled.type, postReviewAction.rejected.type])(
    'should reset the flag after %s',
    (type) => {
      expect(commentReducer({ isCommentSending: true }, { type }).isCommentSending).toBe(false);
    }
  );
});
