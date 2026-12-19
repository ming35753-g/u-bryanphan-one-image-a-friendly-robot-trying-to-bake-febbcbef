# One Image: A Friendly Robot Trying to Bake Bread

[![make.fun bounty](https://make.fun/badge/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef.svg)](https://make.fun/bounty/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef)
[![rank](https://make.fun/badge/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef/ming35753-g/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef/rank.svg)](https://make.fun/bounty/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef)
[![reward](https://make.fun/badge/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef/ming35753-g/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef/reward.svg)](https://make.fun/bounty/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef)

An entry for the [make.fun](https://make.fun/bounty/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef)
picture bounty "One Image: A Friendly Robot Trying to Bake Bread".

The picture: a tiny, earnest kitchen robot, dusted head to belly in flour
(complete with a flour handprint on its tummy and a chef hat knocked
askew), proudly hoists its sourdough loaf overhead — a loaf that rose
magnificently on one side and collapsed into a sad, drooping flap on the
other. The robot could not be prouder. Warm kitchen light, flour motes in
the air, one clean comic idea.

`main.ts` writes the shipped 1024x1024 image (`robot-baker.jpg`) to
`entry.png` in the output directory (`/output` by default, or
`$MAKEFUN_OUTPUT_DIR` when set), byte-identical on every run.

## Run

```sh
node main.ts
# or, to a local directory:
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

Requires Node 22.18 or later (runs TypeScript natively). No dependencies.

## License

MIT — see [LICENSE](LICENSE).
