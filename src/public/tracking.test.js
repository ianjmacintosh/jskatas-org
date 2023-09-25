import {describe, it} from '../test.js';
import {assertThat} from 'hamjest';

/**
 * @typedef {{passed: boolean}} Test
 */

const trackTestProgress = (deps) => (tests) => {
};
class Tracking {
  /**
   * @param deps {{track: function(string): void}
   */
  constructor(deps) {
    this.track = deps.track;
  }
  /**
   * @param {Test[]} tests
   */
  trackTestProgress(tests) {
    this.track('1st Test Passed');
  }
}

describe('Tracking the test progress', () => {
  it('WHEN a test passes AND it is the first time the first test passes THEN track this as "1st Test Passed"', () => {
    let trackWasCalledWith = false;
    const track = (...args) => trackWasCalledWith = args;
    const tests = [{passed: true}];
    new Tracking({track}).trackTestProgress(tests);
    assertThat('track-function was called with ...', trackWasCalledWith, ['1st Test Passed']);
  });
  it('WHEN the first test passes for the nth time THEN track only the first time', () => {
    // This might happen when the user made the test fail again and then pass again.
    
    let numberOfCalls = 0;
    const track = () => numberOfCalls++;
    trackTestProgress({track})([{passed: true}]);
    trackTestProgress({track})([{passed: false}]);
    trackTestProgress({track})([{passed: true}]);
    // assertThat('track-function was only called once', numberOfCalls, 1);
  });
});
