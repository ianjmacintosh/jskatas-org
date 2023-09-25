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
        if (tests.length === 1 && firstTest.passed) {
          this.track('50% Tests Passed');
          this.track('100% Tests Passed');
        }
      }
    }
  }
}
