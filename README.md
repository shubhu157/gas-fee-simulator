# Blockchain Gas Fee Simulator

## Purpose
This project simulates how transaction fees are calculated in modern blockchains
using gas units and dynamic gas pricing.

## Fee Model Used
Total Fee = Gas Units × Gas Price

Where:
- Gas Units represent transaction complexity
- Gas Price = Base Fee (network demand) + Priority Fee (validator incentive)

## What This Demonstrates
- Network congestion effects
- Transaction complexity costs
- Priority-based block inclusion
- Fee market behavior

## What This Simulator Does Not Model
- MEV strategies
- Validator ordering algorithms
- Block size variation

## Why This Matters
Gas fees are an economic coordination mechanism.
Understanding them is essential for building usable blockchain applications.

## Future Extensions
- Layer 1 vs Layer 2 comparison
- Real-time reference data
- Visual fee history charts