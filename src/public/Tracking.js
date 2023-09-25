/**
 * @typedef {{passed: boolean}} Test
 */

export class Tracking {
  
  _testEventsTracked = new Set();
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
    if (tests.length === 0) return;
    
    const firstTest = tests[0];
    const hasFirstTestPassBeenTrackedAlready = this._testEventsTracked.has('1st Test Passed');
    if (firstTest.passed) {
      if (false === hasFirstTestPassBeenTrackedAlready) {
        this.track('1st Test Passed');
        this._testEventsTracked.add('1st Test Passed');
      }
    }
  }
}
