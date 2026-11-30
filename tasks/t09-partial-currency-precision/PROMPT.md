This repository is an invoicing calculator.

Currently line items store `unitPrice` in whole dollars, which causes rounding errors. Migrate the entire invoicing pipeline to represent money in integer cents (`unitPriceCents` -> formatting as `$X.YY`), including subtotal, discount, and tax calculations.
