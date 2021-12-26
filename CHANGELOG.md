# Ideas
- Can my browser run this kata? - run the kata and show the result to see if the kata can be completed in the current browser
- Table overview of all katas, showing:
  - if they work in this browser
  - what have I finished already
  - what katas are missing
  - "How much of JS do I 'know'?"

# One page per kata (for explicit pages, SEO, insights on one page and link targets)

- [ ] generate all kata pages
  - [ ] generate the md files for the kata pages
    - [x] provide a local script to convert test into md file
    - [x] generate the headers for the MD file, the H1 and the tags and attributes above it
    - [x] remove requirement for strange md-file prefix (which used to be useful for the blog, iirc)
    - [x] generate the md files for any number of tests (so we can later just loop over it when processing the meta files)
    - [ ] make backticks in kata titles render into the md file (some bash magic prevents this currently :( )
    - [ ] provide the H1 for a md file, use the `groupName`+`name` of the kata
    - [ ] provide and use the metadata properly on the site
  - [ ] move the parseint link into the metadata, not hardcoded in the template
  - [ ] provide all the meta data to render them into the kata page
      - [ ] get all meta files
        - [ ] provide the locations of all meta files to be found under a certain root-URL
        - [ ] download the all into a local cache (so we dont have to redo it every time), invalidate cache just by removing it
      - [ ] provide all the data objects for the meta data as usable in the katas page
- [ ] take it live (using codeberg pages?)
- [ ] add types, strict and relentless (I know that would mean use rescript ... <excuse1>, <excuse2>, ...)
