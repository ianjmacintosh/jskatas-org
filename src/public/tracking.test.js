import {describe, it} from '../test.js';
import {assertThat, hasItem} from 'hamjest';
import {Tracking} from "./Tracking.js";

describe('Tracking the test progress', () => {
  it('WHEN there is no test AND tracking is called THEN just do not track', () => {
    let trackCallCount = 0;
    const track = () => trackCallCount++;
    const noTests = [];
    new Tracking({track}).trackTestProgress(noTests);
    assertThat('how often was the track-function called?', trackCallCount, 0);
  });

  describe('GIVEN the first test passes AND we have only one test', () => {
    it('WHEN it\'s the first time THEN track this as "1st Test Passed"', () => {
      let trackCalls = [];
      const track = (...args) => trackCalls.push(args);
      
      const tests = [{passed: true}];
      new Tracking({track}).trackTestProgress(tests);
      assertThat('track-function was called with ...', trackCalls[0], ['1st Test Passed']);
    });
    it('WHEN it\'s the the nth time THEN track the 1st-time event only once', () => {
      // This might happen when the user made the test fail again and then pass again.

      let trackedEventNames = [];
      const track = (eventName) => trackedEventNames.push(eventName);
      const tracking = new Tracking({track});
      tracking.trackTestProgress([{passed: true}]);
      tracking.trackTestProgress([{passed: false}]);
      tracking.trackTestProgress([{passed: true}]);
      assertThat('track-function was only called once', trackedEventNames, hasItem('1st Test Passed'));
      const numberOfTimesCalled = trackedEventNames.filter(name => name === '1st Test Passed').length;
      assertThat('track-function was only called once', numberOfTimesCalled, 1);
    });
  });

  it('WHEN there only 1 test AND it passes THEN track all the events: "1st Test Passed", "50% Tests Passed" and "100% Tests Passed"', () => {
    let trackCalls = [];
    const track = (...args) => trackCalls.push(args);
    
    const tests = [{passed: true}];
    new Tracking({track}).trackTestProgress(tests);
    assertThat(trackCalls, [
      ['1st Test Passed'],
      ['50% Tests Passed'],
      ['100% Tests Passed'],
    ]);
  });

  describe('GIVEN there are two tests', () => {
    it('WHEN the first one passes THEN track two events: "1st Test Passed" and "50% Tests Passed"', () => {
      let trackCalls = [];
      const track = (...args) => trackCalls.push(args);
      
      const tests = [{passed: true}, {passed: false}];
      new Tracking({track}).trackTestProgress(tests);
      assertThat(trackCalls, [
        ['1st Test Passed'],
        ['50% Tests Passed'],
      ]);
    });
    it('WHEN the first and second test passes THEN track event: "100% Tests Passed"', () => {
      let trackCalls = [];
      const track = (...args) => trackCalls.push(args);

      const tracking = new Tracking({track});
      tracking.trackTestProgress([{passed: true}, {passed: false}]);
      tracking.trackTestProgress([{passed: true}, {passed: true}]);
      assertThat(trackCalls, hasItem(['100% Tests Passed']));
    });
    xit('WHEN only the second test passes THEN track event: "1st Test Passed" and "50% Tests Passed"', () => {
      let trackCalls = [];
      const track = (...args) => trackCalls.push(args);

      const tracking = new Tracking({track});
      tracking.trackTestProgress([{passed: false}, {passed: true}]);
      assertThat(trackCalls, [
        ['1st Test Passed'],
        ['50% Tests Passed'],
      ]);
    });
  });
});
