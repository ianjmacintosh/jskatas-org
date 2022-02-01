#!/usr/bin/env zx

// this used to be in the npm script:
//    mkdir -p _katas-cache; cd _katas-cache; git clone --depth 1 --branch gh-pages https://github.com/tddbin/katas.git .; cd -

import {$} from 'zx';

await $`mkdir -p _katas-cache; cd _katas-cache; git clone --depth 1 --branch gh-pages https://github.com/tddbin/katas.git .; cd -`;
