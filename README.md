## Build

To build simply run `npm run build` which assumed you have `emcc` installed. The make file also assumed linux environment to execute the scripts. Alternatively, you can run via docker by executing `npm run build:docker`. The dist folder will be created with the artifacts. If that folder was built by docker, it will most likely retain permission on the docker user (the clean command, for example, may not work properly because of that).

## Pack

After building, `npm pack` will create a gziped tar with the artifact which can be, in turn, installed localy in any node project (or worker/bare) by running `npm install ${name_of_artifact}`.

## Test

After building, `npm run test` will run the unit tests.

## Release

In the npm settings for `@tracsystems/blake3`, add a GitHub Actions trusted publisher with organization `Trac-Systems`, repository `blake3`, and workflow filename `publish.yml`. Leave the environment blank and enable **Allow npm publish**. [npm Trusted Publishing documentation](https://docs.npmjs.com/trusted-publishers/)

Create a tag in the form `vX.Y.Z` from a commit whose `package.json` version matches the tag. Push the tag and publish a GitHub Release for it. The release workflow builds and tests the tagged commit, then publishes the tested artifact to npm.

```sh
git tag -a vX.Y.Z -m "Release vX.Y.Z"
git push origin vX.Y.Z
```
