import {describe, it} from '../test.js';
import {assertThat} from 'hamjest';
import {Tracking} from "./Tracking.js";

describe('Tracking the test progress', () => {
  it('WHEN there is no test AND tracking is called THEN just do not track', () => {
    let trackCallCount = 0;
    const track = () => trackCallCount++;
    const noTests = [];
    new Tracking({track}).trackTestProgress(noTests);
    assertThat('how often was the track-function called?', trackCallCount, 0);
  });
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
    const tracking = new Tracking({track});
    tracking.trackTestProgress([{passed: true}]);
    tracking.trackTestProgress([{passed: false}]);
    tracking.trackTestProgress([{passed: true}]);
    assertThat('track-function was only called once', numberOfCalls, 1);
  });
});
