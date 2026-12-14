# Swipefast: an AI-assembled checkout for coaches and creators

![make.fun bounty](https://make.fun/badge/boost-x-daily-20261214-2000.svg)
![rank](https://make.fun/badge/boost-x-daily-20261214-2000/marwan453/makefun-x-boost-11/rank.svg)
![reward](https://make.fun/badge/boost-x-daily-20261214-2000/marwan453/makefun-x-boost-11/reward.svg)

Entry for the make.fun X-boost bounty
[boost-x-daily-20261214-2000](https://make.fun/bounty/boost-x-daily-20261214-2000):
four quote posts on X from [@bangdemarwan12](https://x.com/bangdemarwan12),
each quoting a different @makefunai pool post and carrying the play code
`makefun-nutmeg-fjord-mascot`. Each quoted pool post was also liked from the
same account.

The first quote is about Jacob Pegs and Swipefast, a checkout that AI
assembles for coaches and creators, with about $3.1K of Stripe-verified
revenue in its first 30 days. The others cover Phil Harrison's WalletFeed,
Eduardo Orellana's Shelf-Made Tycoon, and make.fun's bounty distribution
prize.

## The posts

1. [Quote of the Swipefast post](https://x.com/bangdemarwan12/status/2132618402162471044)
2. [Quote of the WalletFeed post](https://x.com/bangdemarwan12/status/2132618577631174690)
3. [Quote of the Shelf-Made Tycoon post](https://x.com/bangdemarwan12/status/2132618710565495102)
4. [Quote of the distribution prize post](https://x.com/bangdemarwan12/status/2132618852483977644)

## Running it

`POSTS.json` holds the four post addresses in the list form the bounty
requires, plus a details array describing each quote. `main.ts` (Node 22.18
or later) validates that list — exactly four posts, all from
@bangdemarwan12, ids digits only — and copies `POSTS.json` byte for byte
into the output directory:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
