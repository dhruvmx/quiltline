# Quiltline
Plan square tiles from clean, equal-sized rectangular fabric scraps. Open index.html beside allocate.js. No server, login, external calls or package installation. Print the bundles before closing.

## Try it
The sample makes 36 tiles. Raise scraps from 3 to 5 to cover all 52 outstanding requests. Pause a group to redistribute its share. Increase tile size beyond the fabric width to check the zero-yield case.

## Method
Grid yield = floor(width / edge) × floor(length / edge) × count. Allocate one tile at a time to the least filled active request. Ties go to the smallest target, then screen order. This is a transparent heuristic for workshop fairness. It does not consider urgency or transport. The model assumes no cutting loss and includes seam allowance in the tile size.

## Verification
Run node test.cjs. The independent two-group oracle enumerates possible divisions and compares minimum coverage, capacity and inactive-group handling across 3,600 cases. It does not prove every multi-group result.

## Field test
Weigh usable discarded cotton per completed workshop project for two baseline weeks and two trial weeks. Track unused cut tiles, purchases and volunteer time. If more tiles sit unused, reduce the batch before cutting. All example values are fictional.
