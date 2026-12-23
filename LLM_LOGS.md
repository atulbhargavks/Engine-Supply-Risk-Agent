# LLM logs

Readable copy of three real runs on Fireworks (DeepSeek V4.1 Flash), generated from the JSON files in `logs/`. Each model call was sent the system prompt, the question and all earlier replies, tool calls and results.

## Example 1: Can Kaveri reduce Tejas's dependence on US engines?

Raw log: [logs/run-2026-12-23T20-17-03-903Z.json](logs/run-2026-12-23T20-17-03-903Z.json)

### Model call 1

**Model:**

> I'll gather the engine data, Kaveri programme status, and recent news.

**Tool call: `lookup_engine`**

```json
{
  "aircraft": "Tejas Mk1A"
}
```

**Tool result: `lookup_engine`**

```json
{
  "ok": true,
  "aircraft": "Tejas Mk1A",
  "engine": "GE F404-IN20",
  "supplier": "General Electric (USA)",
  "thrust_kn_afterburning": 84,
  "orders": "2021 contract: 99 F404-IN20 engines (~USD 716M) for 83 Mk1A; further 113 F404 engines reported ordered in late 2025 for 97 Mk1A",
  "engines_ordered_total": 212,
  "deliveries": "Deliveries reported delayed versus original schedule (GE supply-chain issues); exact delivered count not firmly public",
  "dates": "First contract Nov 2021 (HAL-GE); further order reported late 2025",
  "dependency": "Entirely dependent on GE F404 supply; delays have held up Mk1A deliveries to IAF.",
  "confidence": "medium",
  "sources": [
    "Public reporting: HAL-GE contract news (2021)",
    "Defence media reports (late 2025) on 113-engine order"
  ],
  "note": "Approximate figures from public reporting; verify before relying"
}
```

**Tool call: `lookup_engine`**

```json
{
  "aircraft": "Tejas Mk1"
}
```

**Tool result: `lookup_engine`**

```json
{
  "ok": true,
  "aircraft": "Tejas Mk1",
  "engine": "GE F404-IN20",
  "supplier": "General Electric (USA)",
  "thrust_kn_afterburning": 84,
  "orders": "Initial-batch/LSP Mk1 fleet is small (~40 aircraft ordered in total with IOC/FOC variants)",
  "deliveries": "Flying with F404-IN20 engines delivered under earlier contracts",
  "dates": "Mk1 inducted by IAF from 2016 (IOC 2015, FOC 2019)",
  "dependency": "Fully dependent on US-origin F404 engine; no Indian engine in service.",
  "confidence": "medium",
  "sources": [
    "Public reporting: HAL / MoD press releases; Indian defence media"
  ],
  "note": "Approximate figures from public reporting; verify before relying"
}
```

**Tool call: `get_kaveri_milestones`**

```json
{}
```

**Tool result: `get_kaveri_milestones`**

```json
{
  "ok": true,
  "note": "Approximate figures from public reporting; verify before relying",
  "program": "Kaveri (GTX-35VS), GTRE/DRDO",
  "thrust_kn": {
    "target_afterburning": 81,
    "target_dry": 51,
    "achieved_afterburning_range": [
      70,
      73
    ],
    "achieved_afterburning_best": 73,
    "confidence": "medium",
    "source": "Public reporting on GTRE tests incl. high-altitude tests in Russia (Gromov Flight Research Institute)"
  },
  "tests": [
    {
      "when": "2000s-2010s",
      "what": "Ground and high-altitude tests in Russia reaching roughly 70-73 kN wet",
      "source": "Public reporting; exact dates uncertain"
    }
  ],
  "certification_for_tejas": "Never certified or cleared for Tejas; Tejas Mk1/Mk1A fly on F404.",
  "current_direction": {
    "summary": "Pursued as a dry derivative (~46-49 kN) for unmanned combat aircraft",
    "dry_derivative_thrust_kn": [
      46,
      49
    ],
    "confidence": "medium",
    "source": "Public reporting on DRDO plans (2024-2025)"
  },
  "partnerships": [
    {
      "partner": "Safran (France)",
      "what": "Reported talks (2025) on a higher-thrust engine for AMCA",
      "confidence": "low-medium",
      "source": "Defence media reports 2025"
    }
  ],
  "status": "Not a near-term replacement for F404/F414 on Tejas"
}
```

**Tool call: `lookup_engine`**

```json
{
  "aircraft": "Tejas Mk2"
}
```

**Tool result: `lookup_engine`**

```json
{
  "ok": true,
  "aircraft": "Tejas Mk2",
  "engine": "GE F414-INS6",
  "supplier": "General Electric (USA), with planned HAL-GE co-production",
  "thrust_kn_afterburning": 98,
  "orders": "No production engine order known; HAL-GE co-production/technology-transfer deal under negotiation",
  "deliveries": "None; aircraft still in development",
  "dates": "HAL-GE MoU June 2023; deal negotiation ongoing as of latest reports",
  "dependency": "Planned on US F414; local co-production would reduce but not remove dependency.",
  "confidence": "low-medium",
  "sources": [
    "Public reporting: June 2023 GE-HAL MoU coverage",
    "Defence media on F414 negotiations"
  ],
  "note": "Approximate figures from public reporting; verify before relying"
}
```

### Model call 2

**Model:**

> Now calculate gap: Kaveri best 73 kN vs F404 84 kN (engine it would replace on Mk1/Mk1A). Also vs F414 98 kN maybe. And search news.

**Tool call: `calculate_gap`**

```json
{
  "current": 73,
  "target": 84
}
```

**Tool result: `calculate_gap`**

```json
{
  "ok": true,
  "current": 73,
  "target": 84,
  "gap": 11,
  "percent_of_target_achieved": 86.9,
  "percent_shortfall": 13.1,
  "note": "Values are assumed to be in kN (thrust). A negative gap means current exceeds target."
}
```

**Tool call: `calculate_gap`**

```json
{
  "current": 73,
  "target": 98
}
```

**Tool result: `calculate_gap`**

```json
{
  "ok": true,
  "current": 73,
  "target": 98,
  "gap": 25,
  "percent_of_target_achieved": 74.49,
  "percent_shortfall": 25.51,
  "note": "Values are assumed to be in kN (thrust). A negative gap means current exceeds target."
}
```

**Tool call: `search_news`**

```json
{
  "topic": "Kaveri engine Tejas DRDO",
  "days": 90
}
```

**Tool result: `search_news`**

```json
{
  "ok": true,
  "topic": "Kaveri engine Tejas DRDO",
  "days": 90,
  "count": 6,
  "items": [
    {
      "title": "IAF has lent DRDO a Tejas fighter to test indigenous Kaveri jet engine: Air Force Chief - India Today",
      "source": "India Today",
      "date": "Mon, 07 Dec 2026 08:00:00 GMT",
      "link": "https://news.google.com/rss/articles/CBMi3wFBVV95cUxQRnl1M3RGV1VUQXVfcHpTenFoNjhkUWJ1Rk9FSzZDQnVKTll1Mk1oZnpEblp6dkhuWVFIZERxMGhWdFpjY0U0SU4wY255TnFmdWRNZU1NNFg5YjI0b1F3X0NFTGN6cFo1YnF4RlZZQlhMbkJ0dzFJWFpNbG56OGJNa0NfNi1FRFpGT0FEQklpYWZsb2x3eEthZF9hQUR2REtIX011S1FCZlZvakhEaGtub25rcDRRcGFxRms3NUVKdkxPUVlEaTFHcUF4RC1nd1RWVDdGV1p3WnhjRGtUUnBB0gHkAUFVX3lxTE1pdW9aYTVNeS16a283aWQ1V1lNZkJFUzJaNVZjOVM4T08yYjczLXBXZHV3bUszZFhycEp0SEd0ZHU0UFZURGZiWHpRZU10R1ZpcHY4QXBtandFVUxuUFhaNVdpZXB1RGgtYVgtTjE4YzV5clhXd21VRU5vTjFVTUlkWTh2ekVuTVBMSDNlalh6NWRBcXllYVpGX1dHMVNYblBYVS1fOXM5RS1taHI2V0trSXczUk9ZUW55M0k4M0hoQVVfNDdiY29SbFllV1pWVE4tTHZhVEh4OFRTTXk3M0lXSjBTXw?oc=5"
    },
    {
      "title": "IAF Lends Tejas Airframe to DRDO for 18-Month Kaveri Engine Ground and Taxi Trials, Confirms IAF Chief - Defence.in",
      "source": "Defence.in",
      "date": "Mon, 07 Dec 2026 08:00:00 GMT",
      "link": "https://news.google.com/rss/articles/CBMi0AFBVV95cUxNbk50UmZ0dDlqY0xYT0hmNjN5R2JTdjJsLWF3eXg4dkJyNHhUVGpXZV8zbGVBRGFUMHA1SGRlMURDRGJjRExWUC1obGR6b1l4Uml0dkxCQ1cyMnRXQXh0ZDdKaXFjb0Y2MnBvVTJRX2w5XzNNelJUSnZTRWNINHlCV3BoSEdySkl3ci1YT2lqQXg5bG51eTZoZFZXcFpPSGFQVnd5SjJDOVcxaVZObXRmcFVLRUpPRS1SbkJuakpoSVBZNkdvMGpKZ3B4LUY0dFpI?oc=5"
    },
    {
      "title": "IAF hands Tejas jet to DRDO for Kaveri engine ground trials, with taxi runs planned - India Sentinels",
      "source": "India Sentinels",
      "date": "Mon, 07 Dec 2026 08:00:00 GMT",
      "link": "https://news.google.com/rss/articles/CBMixwFBVV95cUxNTEYtaFpUeFNfZWl4UlBobGRBbmhaVWpfR2Y3V0IxbW1wMGRJdWpCMzVLYmJSZFJzMXdXZEJ5WjNoZGp6TUNKRjRBZHZoZktLa1ZWM2ZMVTFqX1pZcXlHU0NWUkpNakV4cnQyb0NMX0d1R0dzTGJIQ3p3Z0dPbThuVHZLUTlCa3praldSZnhTcWphOUE3R0VvM20zdDJPQWFYWVc5bHNYeGVsbjhNX0dZMmg4dWhBOTZsVGdXZlRxUWh3WGFHUDJ3?oc=5"
    },
    {
      "title": "Kaveri Engine: IAF Lends a Tejas for Trials - MiGFlug",
      "source": "MiGFlug",
      "date": "Wed, 09 Dec 2026 08:00:00 GMT",
      "link": "https://news.google.com/rss/articles/CBMipAFBVV95cUxPck1kM2lHTUg1aHhuelVRRkRrdXRLNEpqdXlfdk5xZDdJT2JOY18wakdHRXdQdXVES21ZU05LSmRBSEZKUTFPQkpJeU1qWnhqQlRMUHozVHB4QVY4ODVlVXdoR1h6cHBlSHNsc2RNTmJtQ2hUNzlYeld5aGt5ejhweTFWa1V5Y2VhSHZubW1Yb1ZhVlZCQUQ5Z0pVaFQ2aEtMSjdaaA?oc=5"
    },
    {
      "title": "We’ve lent DRDO a Tejas fighter to test desi Kaveri jet engine: IAF chief - The Times of India",
      "source": "The Times of India",
      "date": "Tue, 08 Dec 2026 08:00:00 GMT",
      "link": "https://news.google.com/rss/articles/CBMi3wFBVV95cUxQeFJQcGdUS21CNXpzNFVrM1NhaTlLR2RFUlRxUGFzV2hWVHhfanlheGY2MTY5UGNpQ28zc3VGSTdtckRpOVJ6OWJXWndfVW5FRHNxbjhJZURSRnF2b2RVVWtla3ZseGpUSk91NzkyM2NSc3pyWVVmdTZqVGNpSlpRQTZadGh4eVdMSGpLS20tejh5eThPWXdKV29DZWRLMzdLVzk1RERjWlJhanlNdWkwWTd2RFFISnNNaUd6WXpQOU52TzNmd29VNVJrSmgxLVFjQ05GUGdjMjE2aUZUYUdj0gHkAUFVX3lxTE5UQzBrb3RxNmNKaXpqN1F2NUpRUndscXNPR1pFZEpWWHVvR011LUFNQTktUXZWM1d3cm15V0R3VDhvTkFLbXpZZEs4RXZ3SmJwZ1htTDduVDJOQ1FpWDhXbkc1WEo1Nm92Yy1wcXhDMDVJNExxZmlBV0QtWVVxY3ByN25PSjRaTWFERE95QjAzbVVlaWtCZlp5QnRBLXVzNkJ0TnVWSTlOc1FVWFE4ck5ibVlXb3R5aXhReTk1b002S1BhSWlINkxKUjFzOVJWLUdveDMxM0xXRkRHeEU2blN5b3R3NQ?oc=5"
    },
    {
      "title": "Kaveris Second Coming? Why the IAFs Renewed Interest in the Engine Must Be Seen With Caution - TheWire.in",
      "source": "TheWire.in",
      "date": "Thu, 10 Dec 2026 08:00:00 GMT",
      "link": "https://news.google.com/rss/articles/CBMiyAFBVV95cUxNTDB2TmlsaEZFT00wUGpqTHgwOHBaNDZUWnoyOTFLV2w4em1pNTA5bEk4YlFOMm5STVJoQmh0S1BhT3VKakRNb2c3QnBwQ0RlTm9SU3hvQXRRSmVQYWFBY3VhWThCREQ4Q3VYSkE2OUUxZE1TNXFmd0I3QzlqZnNzVkpWV3YzanJ4eTFrTDBqRUUxNlFyT0Z0ejJwLUxtd0VtYUI4bHAyRTBfeDY5MzdleGVOeDJMUmFfMHh0dnJUc0o1NF9acWwtUdIBzgFBVV95cUxPckh3Vlg5TXlZS2xINGRDMUJhQ0Y1bnJqWk9xYXByS0lCaUxiaE11R2tXcTZoSl8xXzJ6X3ZRS21QOEFrT2RXVG4yS2Ryc2lrQVh1U3lZX2ZONkZfZEZoX0puN1ZsWlc0cFJJNlAzWmlxS25XLXIwQjF0M3ROWGRmTGRRbVZTQWVsLVNYRG90NE9HakhFcmRzLWpjXzNON3J4TkI2ZU9JWTBhZ2JRQWdIdzBxNzhDYVA2OEw0cW4yLUpzdGlIOE9CREtjNWhNdw?oc=5"
    }
  ]
}
```

**Tool call: `search_news`**

```json
{
  "topic": "Tejas F404 engine delivery delay HAL GE",
  "days": 60
}
```

**Tool result: `search_news`**

```json
{
  "ok": true,
  "topic": "Tejas F404 engine delivery delay HAL GE",
  "days": 60,
  "count": 6,
  "items": [
    {
      "title": "GE Ships 16th F404 Engine for HAL Tejas Mk1A, 4 More Expected This Month - Defence.in",
      "source": "Defence.in",
      "date": "Tue, 08 Dec 2026 08:00:00 GMT",
      "link": "https://news.google.com/rss/articles/CBMiqAFBVV95cUxOdGJ4RDRHaFZVVHNVRmJEWk5GRklRZHk0UHRTYV90XzVqM1NxckswZ1dQX3VlOHJES21OVmpMQWExSDVQaFJ4S0d6MDJSd1BXbnNiV0ljaFo5bzdWQTdhT2RNVXdPbWlrWVhQc2hCeVNrQTJYUWtJbElQbUR1OWZhWnVyU1hfY0duYVNocC1meHNEWHF5YnZESUZBQ0RyeExEVzNtSkVHSVg?oc=5"
    },
    {
      "title": "IAF sets March 2027 deadline for first Tejas Mk1A fighter squadron - Aerospace Global News",
      "source": "Aerospace Global News",
      "date": "Wed, 18 Nov 2026 08:00:00 GMT",
      "link": "https://news.google.com/rss/articles/CBMiigFBVV95cUxNNXlZUWlNVTN5ZDVhMmZROWh0NXBhUXd2UncxTHE2QXFmTlR1T2tWX1BQV3NlbHJmRzBqekdmSXJOWmt0TVRmMERFM1JBelNJbGVMV000U0pUaVUxU1JyZFRLWnpFQmszQUswOTdjNC1uY3g2Nm9mNXFUMmN1TVo2TlJLZ1FSREVibmc?oc=5"
    },
    {
      "title": "EXCLUSIVE: First Tejas Mk1A likely to be handed over to IAF in January ahead of Aero India 2027 - ThePrint",
      "source": "ThePrint",
      "date": "Fri, 13 Nov 2026 08:00:00 GMT",
      "link": "https://news.google.com/rss/articles/CBMiywFBVV95cUxNeVpnVWozbkhiYjVJRGxoLUI2XzlBeE5NZ2g2VVA5RHo0akE5SXRqcUowR1EtQjl1MGlUY3pXdV80ZWpJNksyX0QzbkNIOVRXMzJzRjRCU0VwUXptTFdlN21hWmtrRTk3SS1PS2g2ZGtIWmp6ZFFtTDFMZ0U1MUhKZWRVanJUUzNGZW5lTElMejA1SXVmb1dJNHN0YnI3RzFYY1hwc0xvTW9hWU9FUlNaMURHNHp2Tm15N0Y1NzBZZjgwRUE0T0w0X3lqVdIB0AFBVV95cUxPZkptNkpRYVNLNlRwSFp5LUNvWnpBZG82VmtrVXFBaTBDVThpU1pEc1Q3Ti1LTVU5ak5MeDlBamZ4ZEVxT3FOOFVzc01HNmo4V3N4Yy0tbkJBSXVSZDA5Z3dicFBRZTFSVGsxUVlsWXprYk01YVNwVWhnTGd4aU1nc2o4ZTVveUlLNmJ4MkJhZUhTTlZSb0RGTVlzMDBFZ0VzWlMtVkZjSE5ZV0RIeU5OdHY0SzluYmFPazZpRmtMWWNvR3Bqd0JEcHRwbnktamRh?oc=5"
    },
    {
      "title": "GE Aerospace to deliver 5 more engines for LCA Mk-1A by Dec 31 | India News - Hindustan Times",
      "source": "Hindustan Times",
      "date": "Tue, 01 Dec 2026 08:00:00 GMT",
      "link": "https://news.google.com/rss/articles/CBMiwwFBVV95cUxNaS16c0pZY2hjM3NpSVNBcE1nbjNGSFRlVlhmNVBFeUFPR182cXFUQnVwb05McGZpV0E4QXgyZTIwOGxOME9VVlo5cmRGcjJUOVBJMEVyS3VMaWkzVEZ2QlFnWmpyTGk5c1BmNUdHdkVienhSaEpOTVFPVW0yY09hOWxOSzJneXNGUm5JRDJ1cHplelZEWjBRRjZxQmdfVVJBVjVMZE9zTE1KMzhNRURqX0FITVdFMnZkN1dvQzVhU0FZTTjSAcgBQVVfeXFMTW9jc1VkZ2RrNmd2QXcxSllEdWl0ZWFIVnhaWHc4OXlpYUl4SWJSTXdmbVpSZVZITFBmM0dicXM3TUZiMGVYWWwwODdxOVBXaUJZUnVLVk5Pa2dneFpuZmI5ckxrbmNvbW1SdDRSdmdBcHBQeHpUY1otRl9LZXlEWnFSOFIwakNZVWJVbXJ6cGcxTFZfOVR6T29vM2pyajdMVF93aTZJbmF4NHFpSGJPaTVKNnBBZ3FoWF84U2ZEWjR1UU9Xd1NmXzc?oc=5"
    },
    {
      "title": "GE ships 16th F404 engine to HAL; four more expected by December-end - Firstpost",
      "source": "Firstpost",
      "date": "Mon, 07 Dec 2026 08:00:00 GMT",
      "link": "https://news.google.com/rss/articles/CBMiswFBVV95cUxPaWJoUGdkN1pPeDM3S285Qk9zNHBOR1lTZHNEOC1jMTZrSzZ5QmdiSW80QUdlcUZ1Q3RnUmttelJxS3Z5U1dIYTc0bXAzdlFZblBxaWtIb1lrNUxJdlZZSnBNbEZqVHo3eXN0UXJvSzB0VVZ4MnpYQVNwR0UxM3hxZTUzQXkzbkpjcElfVzgwNG9DSXBPZ3ZXYlJ4RnpfSDJ6ZDRVUWVzMDR1ZHNkblRUWHdPc9IBuAFBVV95cUxOZzhkNEhuWEJta0MyZzNKVjc5bVoyOXFrWWUxSlJYVjJyMVJ2bFhaUnl5NG01Nmh0a0xFeTZKSlBRZkE0ajloVFRxb1FvMTAxQ2RYWUFGQXM5OVo2R3pEVjZQMFM4YlF1dkV5SkR3dk5YTWFJTWl6Y2NQZlFOTnBZN3R4MGpKS2RSaXZXbWJmaHVTSE1WNEUxc3ZtSW5CN24tamx4RE9EMjJ2MTF5TVFYQ0lqbDVzMGtQ?oc=5"
    },
    {
      "title": "Why is HAL under fire? Defence supply chain gaps flagged as Tejas Mark 1A aircraft deliveries to IAF face major delays - Livemint",
      "source": "Livemint",
      "date": "Tue, 17 Nov 2026 08:00:00 GMT",
      "link": "https://news.google.com/rss/articles/CBMigwJBVV95cUxNS0dZUU8wVkVsOXlIdzZiQ2hTcm5BYllWT1prSzlBVGlPNzNtaENBdXB1WE5PTVFORVk5aTkxWUprd2g4M1dndWJtczZmRFdGWUp6cGVheC1IMk5RWTBrUElaVWd6VHhmNFlLdFNnWHQ3MDZUckFDZHB5YzdyTHB4NWxsbUNVaGNibDVseGVONTZ1MTZxbTdyQVQ4RGFGXzJHLURuTGJsVW5zNWZXU0hEQkxMSlk3R3BxSkxpYUNLbWVYVE9ZemJqOVB2NEhLZF9rbXZRdG1CTTVoc3pvVkhKWU0wTUhlZm56YjR5X0F0WU9lZHUwaXRCU2tRZ2o5SFVneFlr0gGIAkFVX3lxTE5tWVdnS1JrYXc0Tk5fYmZRT0E4R1FJaDdvYzF2TjNQNmNnUms2U0d6SGN5WEJNLVdkV1FkNWtWV1k2UGFDRUtNUXh0WUs2QVRKU1VxTU5kTUdpN2YxSEV5N3p6Nm50NEVoMzR2WjhtT3k0UERTUHJtaW1OcFlhbkxsT3pEeDJLRjlNTzhYR1pyRmdkcFlhanFJSkl2ZjdlZGlUN1JkdENBR3FMR09oRXRkQ29SemFqZzdRU21DZUdVb0tsY1RZSGV1dUtuUnV2cWJUajFmSnVjSE1aSDNsQjNQMWZ4Mm56aEVxQVZJUnBwa0tIVk11RDUzMzJCMUtFbkFkWU1fRmcyUg?oc=5"
    }
  ]
}
```

### Model call 3

**Final answer:**

> ## Can Kaveri reduce Tejas's dependence on US engines?
> 
> **Short answer: not for the Tejas fleet in any near-term timeframe.**
> 
> **1. Where the dependency stands today**
> - Tejas Mk1 and Mk1A both fly the **GE F404-IN20 (84 kN)**; Mk1A dependency is listed as "entirely dependent on GE F404 supply," with delays holding up IAF deliveries (lookup_engine).
> - Total F404 orders: **212 engines** (99 in the 2021 contract + 113 reported late 2025) (lookup_engine).
> - Tejas Mk2 is planned on the **GE F414-INS6 (98 kN)**, with a HAL-GE co-production deal still under negotiation — co-production would reduce, not remove, dependence (lookup_engine).
> 
> **2. The thrust gap Kaveri would have to close**
> - Kaveri (GTX-35VS) achieved **~70–73 kN** afterburning against an original **81 kN** target; it was **never certified or cleared for Tejas** (get_kaveri_milestones).
> - Versus the F404-IN20 it would replace: **11 kN short, 86.9% of target thrust achieved, 13.1% shortfall** (calculate_gap).
> - Versus the F414 for Mk2: **25 kN short, 74.5% achieved, 25.5% shortfall** (calculate_gap).
> - So Kaveri doesn't just lack maturity — it is *below* the engine it would displace, and well below what Mk2 needs.
> 
> **3. What Kaveri is actually being aimed at now**
> - Current direction is a **dry derivative (~46–49 kN) for unmanned combat aircraft**, plus low-to-medium-confidence reports of Safran talks on a higher-thrust engine (for AMCA, not Tejas) (get_kaveri_milestones).
> - Recent news (last 90 days): the IAF has **lent DRDO a Tejas airframe for ~18-month Kaveri ground and taxi trials**, confirmed by the Air Force Chief (India Today, Defence.in, TOI, Dec 2026) — but Indian analysts are explicitly framing renewed interest **with caution** (TheWire: "Kaveri's Second Coming? ... Must Be Seen With Caution"). Ground/taxi trials are a long way from flight certification and squadron service.
> - Meanwhile the F404 bottleneck persists: GE has shipped the **16th F404 engine** with ~4–5 more expected by end-December, and Mk1A deliveries are late with supply-chain gaps flagged (Firstpost, Hindustan Times, Livemint, Nov–Dec 2026).
> 
> **VERDICT:** Kaveri **cannot** meaningfully reduce Tejas's US engine dependence in the near-to-medium term. It is not certified for the type, delivers ~13% less thrust than the F404-IN20 it would replace (and ~25% less than the F414 Mk2 needs), and is being redirected toward a dry UCAV derivative. The realistic near-term dependence-reduction levers are (a) HAL-GE **F414 co-production/licensed manufacture** for Mk2, and (b) forcing F404 delivery schedules — not Kaveri. Kaveri's realistic contribution is a long-horizon, unmanned-aircraft powerplant (Ghatak-class), where ground trials have only just begun.
> 
> **Confidence: high** that Kaveri will not replace the F404 on Tejas in the next several years; **medium** on the longer-term UCAV-derivative path (recent, single-source-heavy reporting; figures from public data with medium/low-medium confidence flags).

## Example 2: What is the thrust gap between Kaveri and the Tejas Mk2 F414 engine?

Raw log: [logs/run-2026-12-23T20-16-48-087Z.json](logs/run-2026-12-23T20-16-48-087Z.json)

### Model call 1

**Model:**

> I'll pull the engine data and Kaveri status first.

**Tool call: `lookup_engine`**

```json
{
  "aircraft": "Tejas Mk2"
}
```

**Tool result: `lookup_engine`**

```json
{
  "ok": true,
  "aircraft": "Tejas Mk2",
  "engine": "GE F414-INS6",
  "supplier": "General Electric (USA), with planned HAL-GE co-production",
  "thrust_kn_afterburning": 98,
  "orders": "No production engine order known; HAL-GE co-production/technology-transfer deal under negotiation",
  "deliveries": "None; aircraft still in development",
  "dates": "HAL-GE MoU June 2023; deal negotiation ongoing as of latest reports",
  "dependency": "Planned on US F414; local co-production would reduce but not remove dependency.",
  "confidence": "low-medium",
  "sources": [
    "Public reporting: June 2023 GE-HAL MoU coverage",
    "Defence media on F414 negotiations"
  ],
  "note": "Approximate figures from public reporting; verify before relying"
}
```

**Tool call: `get_kaveri_milestones`**

```json
{}
```

**Tool result: `get_kaveri_milestones`**

```json
{
  "ok": true,
  "note": "Approximate figures from public reporting; verify before relying",
  "program": "Kaveri (GTX-35VS), GTRE/DRDO",
  "thrust_kn": {
    "target_afterburning": 81,
    "target_dry": 51,
    "achieved_afterburning_range": [
      70,
      73
    ],
    "achieved_afterburning_best": 73,
    "confidence": "medium",
    "source": "Public reporting on GTRE tests incl. high-altitude tests in Russia (Gromov Flight Research Institute)"
  },
  "tests": [
    {
      "when": "2000s-2010s",
      "what": "Ground and high-altitude tests in Russia reaching roughly 70-73 kN wet",
      "source": "Public reporting; exact dates uncertain"
    }
  ],
  "certification_for_tejas": "Never certified or cleared for Tejas; Tejas Mk1/Mk1A fly on F404.",
  "current_direction": {
    "summary": "Pursued as a dry derivative (~46-49 kN) for unmanned combat aircraft",
    "dry_derivative_thrust_kn": [
      46,
      49
    ],
    "confidence": "medium",
    "source": "Public reporting on DRDO plans (2024-2025)"
  },
  "partnerships": [
    {
      "partner": "Safran (France)",
      "what": "Reported talks (2025) on a higher-thrust engine for AMCA",
      "confidence": "low-medium",
      "source": "Defence media reports 2025"
    }
  ],
  "status": "Not a near-term replacement for F404/F414 on Tejas"
}
```

### Model call 2

**Model:**

> Compute gap: Kaveri best 73 kN vs F414 98 kN.
> 
> Also should search news for recent developments since this is about supply risk/dependence? The question is about thrust gap — but instructions say for questions about supply risk or dependence, also call search_news. This is a comparison question; still, a quick news search is cheap and relevant. Let me do calculate_gap and search_news in parallel.

**Tool call: `calculate_gap`**

```json
{
  "current": 73,
  "target": 98
}
```

**Tool result: `calculate_gap`**

```json
{
  "ok": true,
  "current": 73,
  "target": 98,
  "gap": 25,
  "percent_of_target_achieved": 74.49,
  "percent_shortfall": 25.51,
  "note": "Values are assumed to be in kN (thrust). A negative gap means current exceeds target."
}
```

**Tool call: `search_news`**

```json
{
  "topic": "Kaveri engine thrust F414 Tejas Mk2",
  "days": 90
}
```

**Tool result: `search_news`**

```json
{
  "ok": true,
  "topic": "Kaveri engine thrust F414 Tejas Mk2",
  "days": 90,
  "count": 6,
  "items": [
    {
      "title": "As F414 Engine Negotiations Stall, Experts Urge Aggressive Tejas Mk2 Prototype Testing to Avoid Delays - Defence.in",
      "source": "Defence.in",
      "date": "Thu, 26 Nov 2026 08:00:00 GMT",
      "link": "https://news.google.com/rss/articles/CBMi0AFBVV95cUxNa1FFdTdpS2dsV1gxcnZiMHhoaXRFNGJuUVVzUnQ0SEdUMHFFczFEVXhLajBNeHhXU1VoTW1kYzV5U09fQnR3bUgybjFqTlowX1g4TS1pcmtXZmhteEVaSzdRTGo5bmUxSU1PbWtOTzdycUd5WVN1cDJVUG5heEF5Q0R6YXhsMTd2dFhMVnZPRFdYUWwtaUpaRlJIRUlsdTk2ZkY3dzBKQkxtZ3RnYVczXzVTa2RPZ2diVHFQMHVjT2x6anN1aVpLNF9YZndXMWdj?oc=5"
    },
    {
      "title": "Kaveri Engine: IAF Lends a Tejas for Trials - MiGFlug",
      "source": "MiGFlug",
      "date": "Wed, 09 Dec 2026 08:00:00 GMT",
      "link": "https://news.google.com/rss/articles/CBMipAFBVV95cUxPck1kM2lHTUg1aHhuelVRRkRrdXRLNEpqdXlfdk5xZDdJT2JOY18wakdHRXdQdXVES21ZU05LSmRBSEZKUTFPQkpJeU1qWnhqQlRMUHozVHB4QVY4ODVlVXdoR1h6cHBlSHNsc2RNTmJtQ2hUNzlYeld5aGt5ejhweTFWa1V5Y2VhSHZubW1Yb1ZhVlZCQUQ5Z0pVaFQ2aEtMSjdaaA?oc=5"
    },
    {
      "title": "DRDO Outlines 1,500 Engine Requirement for Tejas, AMCA, and TEDBF Programs, Eyes Co-Development to Cut Import Reliance - Defence.in",
      "source": "Defence.in",
      "date": "Thu, 12 Nov 2026 08:00:00 GMT",
      "link": "https://news.google.com/rss/articles/CBMi4wFBVV95cUxObGMycW5kNlRsSldHdEI4WGhtSUxyWFB4Ql9BdktiYlhIVUw0QUtoOFJ3QVVWRmswWUYwMWhFRENlcm4yS2Y1VWRSNGVtOHFQMkVVOUVCTWFMODJVbXhVcElZMGJJOC1EYUFTN01ld3UyVHJ3ellQUkJ3NUlRTlloaTF2WUxLLXpvalNZbTgzenpHQlRWek43c2toQ1RZNlRwRjVScHNvREFYT2lhQUstaTZrbmpHNlBqMUVkaHMxcDZWYkpkb1BGXzVhU0VLZURzTVFTYk1TZWhybkMzdmhWVWpnOA?oc=5"
    },
    {
      "title": "Opinion - How Over-Reliance on US Engines Puts Tejas Mk1A, Mk2, and AMCA at Risk Without Domestic or Diversified Alternatives - Defence.in",
      "source": "Defence.in",
      "date": "Tue, 01 Dec 2026 08:00:00 GMT",
      "link": "https://news.google.com/rss/articles/CBMi4AFBVV95cUxPV1MwRnh2em1zVjdrZjBwUkFkVDdUNEtGdVdIVUJzMjl6SVdFVk9uYnJ1MktTTEtUTWhJMzdBS3FiSWJwcVVpZkliVjZTWjJFeE1WWHR5cThqcjVLMmk4RDFyMXJ2cjJqNE1taVBrTlFHTjU4dTAyMkZfNmM4M0pMMjQ1M0NzMDNVaVR4cmI1bzhLaGlJRDZKcGthUkVNcHQ2VUdiQ08zNmR1ZkpwQ2lqTDFGdTNqTEREX3AtdXYwNDJxOUR4TGllU1l6LUd6TUV3ZUJvVHZWcTNCSVdwUWw1OQ?oc=5"
    },
    {
      "title": "Opinion - How Rising GE F414 Engine Cost Could Threaten AMCA Prototype Development Timeline as India Prepares To Select Private Partner - Defence.in",
      "source": "Defence.in",
      "date": "Mon, 23 Nov 2026 08:00:00 GMT",
      "link": "https://news.google.com/rss/articles/CBMi8AFBVV95cUxPN2d3RU5vUmJRWko4MkFhNjRWTEtMV2hvNmpIblZlZVBCWTkzcWNJTkZrOTBrdzYtYlRkaHpUdV9QSkc1MlZqMWtFS1RNck9KR043RElNMWd3TEFQY0tqNzIxRnZ4aWxlMGtoTldraTcwUFNJM2o2ZkNoTFhsRFRYd24zZnJkOEpHQ0JGczRVUUhTTGxJc0lWRkhoTV9ydjUtSXhjcVpidlhhV1FXdzEyMkJIQl9yUExyN25fYWlVRFR4djZrR1d6N3hFSzVvazlYa2c3aHhkNGhHb2w5SHYzaGpKQXd3WjkzU2ROeGhRbGw?oc=5"
    },
    {
      "title": "IAF May Expand GE-Powered AMCA Mk1 Fleet Beyond Two Squadrons If Indigenous Engine Faces Delays: Ex-Air Chief - Defence.in",
      "source": "Defence.in",
      "date": "Wed, 11 Nov 2026 08:00:00 GMT",
      "link": "https://news.google.com/rss/articles/CBMi2gFBVV95cUxObHloYkhNNE94M21ZNzYxOWowVkRicHZ3anFWOVFYaWpGVVJCZWdlTHcxM1ZhTzdhSXZHY0tWRkhqZ2EzVFRtVjdTeE1HZ29XWjN3MFdmT2VkQW5JQ3d4eGhjeUdhTnlvRUFieTFQd1ZFM0c0RUVHWjkwdU5zOHByY1R1SVlfd0dxVGlIZGY4MUp3eThkT0dKTmFGRUZrRjF4dzdtejBualkyZHdMeVlmMENfTWhqVEVhNGJfVF9MTmZ1UWFqOW1FWGxhQnNBTE5mUmpFYU1ZVzNMQQ?oc=5"
    }
  ]
}
```

### Model call 3

**Final answer:**

> ## Thrust gap: Kaveri vs Tejas Mk2's F414
> 
> **Numbers**
> - Tejas Mk2 engine: GE F414-INS6, **98 kN** afterburning (lookup_engine) — supplier General Electric (USA), with planned HAL-GE co-production; no production order placed yet, aircraft still in development.
> - Kaveri (GTX-35VS, GTRE/DRDO): **best achieved ~73 kN** afterburning (range 70–73 kN) against an original target of **81 kN**; never certified for Tejas (get_kaveri_milestones).
> 
> **Gap vs F414 (calculate_gap)**
> - Absolute gap: **25 kN**
> - Achieved: **74.5%** of F414 thrust
> - Shortfall: **25.5%**
> 
> Note this is the gap against Kaveri's *best test figure*, not a production engine — and Kaveri's own design target (81 kN) would still be ~17 kN short of the F414. The programme's current direction is a **dry derivative (~46–49 kN)** for unmanned combat aircraft, not a fighter-class afterburning engine (get_kaveri_milestones).
> 
> **Recent context (search_news, 90 days)**
> - F414 negotiations reported as stalled, with experts urging aggressive Tejas Mk2 prototype testing to avoid delays (Defence.in, 26 Nov 2026).
> - IAF reported to have lent a Tejas for Kaveri trials (MiGFlug, 9 Dec 2026).
> - DRDO outlines a ~1,500-engine requirement across Tejas/AMCA/TEDBF, eyeing co-development to cut import reliance (Defence.in, 12 Nov 2026).
> - Commentary flags over-reliance on US engines as a risk for Mk1A/Mk2/AMCA, and rising F414 costs threatening AMCA prototype timelines (Defence.in, Nov–Dec 2026).
> 
> **VERDICT:** Kaveri is **25 kN (~25%) short** of the F414-INS6 that would power Tejas Mk2, and has never been certified for the Tejas — so it cannot substitute for the F414 in the Mk2. Kaveri is now being redirected to a dry ~46–49 kN derivative for unmanned platforms, leaving Mk2 fully dependent on a US engine with co-production still under negotiation.
> 
> **Confidence: medium** — thrust figures are approximate public-reporting values (tool confidence: medium for Kaveri, low-medium for Mk2/F414), and the Kaveri figure is a best-achieved test result rather than a qualified production rating.

## Example 3: Tell me how the Tejas engines and US general electric engines.

Raw log: [logs/run-2026-12-23T21-22-16-884Z.json](logs/run-2026-12-23T21-22-16-884Z.json)

### Model call 1

**Model:**

> I'll pull the engine data for each Tejas variant plus recent news.

**Tool call: `lookup_engine`**

```json
{
  "aircraft": "Tejas Mk1"
}
```

**Tool result: `lookup_engine`**

```json
{
  "ok": true,
  "aircraft": "Tejas Mk1",
  "engine": "GE F404-IN20",
  "supplier": "General Electric (USA)",
  "thrust_kn_afterburning": 84,
  "orders": "Initial-batch/LSP Mk1 fleet is small (~40 aircraft ordered in total with IOC/FOC variants)",
  "deliveries": "Flying with F404-IN20 engines delivered under earlier contracts",
  "dates": "Mk1 inducted by IAF from 2016 (IOC 2015, FOC 2019)",
  "dependency": "Fully dependent on US-origin F404 engine; no Indian engine in service.",
  "confidence": "medium",
  "sources": [
    "Public reporting: HAL / MoD press releases; Indian defence media"
  ],
  "note": "Approximate figures from public reporting; verify before relying"
}
```

**Tool call: `lookup_engine`**

```json
{
  "aircraft": "Tejas Mk1A"
}
```

**Tool result: `lookup_engine`**

```json
{
  "ok": true,
  "aircraft": "Tejas Mk1A",
  "engine": "GE F404-IN20",
  "supplier": "General Electric (USA)",
  "thrust_kn_afterburning": 84,
  "orders": "2021 contract: 99 F404-IN20 engines (~USD 716M) for 83 Mk1A; further 113 F404 engines reported ordered in late 2025 for 97 Mk1A",
  "engines_ordered_total": 212,
  "deliveries": "Deliveries reported delayed versus original schedule (GE supply-chain issues); exact delivered count not firmly public",
  "dates": "First contract Nov 2021 (HAL-GE); further order reported late 2025",
  "dependency": "Entirely dependent on GE F404 supply; delays have held up Mk1A deliveries to IAF.",
  "confidence": "medium",
  "sources": [
    "Public reporting: HAL-GE contract news (2021)",
    "Defence media reports (late 2025) on 113-engine order"
  ],
  "note": "Approximate figures from public reporting; verify before relying"
}
```

**Tool call: `lookup_engine`**

```json
{
  "aircraft": "Tejas Mk2"
}
```

**Tool result: `lookup_engine`**

```json
{
  "ok": true,
  "aircraft": "Tejas Mk2",
  "engine": "GE F414-INS6",
  "supplier": "General Electric (USA), with planned HAL-GE co-production",
  "thrust_kn_afterburning": 98,
  "orders": "No production engine order known; HAL-GE co-production/technology-transfer deal under negotiation",
  "deliveries": "None; aircraft still in development",
  "dates": "HAL-GE MoU June 2023; deal negotiation ongoing as of latest reports",
  "dependency": "Planned on US F414; local co-production would reduce but not remove dependency.",
  "confidence": "low-medium",
  "sources": [
    "Public reporting: June 2023 GE-HAL MoU coverage",
    "Defence media on F414 negotiations"
  ],
  "note": "Approximate figures from public reporting; verify before relying"
}
```

**Tool call: `get_kaveri_milestones`**

```json
{}
```

**Tool result: `get_kaveri_milestones`**

```json
{
  "ok": true,
  "note": "Approximate figures from public reporting; verify before relying",
  "program": "Kaveri (GTX-35VS), GTRE/DRDO",
  "thrust_kn": {
    "target_afterburning": 81,
    "target_dry": 51,
    "achieved_afterburning_range": [
      70,
      73
    ],
    "achieved_afterburning_best": 73,
    "confidence": "medium",
    "source": "Public reporting on GTRE tests incl. high-altitude tests in Russia (Gromov Flight Research Institute)"
  },
  "tests": [
    {
      "when": "2000s-2010s",
      "what": "Ground and high-altitude tests in Russia reaching roughly 70-73 kN wet",
      "source": "Public reporting; exact dates uncertain"
    }
  ],
  "certification_for_tejas": "Never certified or cleared for Tejas; Tejas Mk1/Mk1A fly on F404.",
  "current_direction": {
    "summary": "Pursued as a dry derivative (~46-49 kN) for unmanned combat aircraft",
    "dry_derivative_thrust_kn": [
      46,
      49
    ],
    "confidence": "medium",
    "source": "Public reporting on DRDO plans (2024-2025)"
  },
  "partnerships": [
    {
      "partner": "Safran (France)",
      "what": "Reported talks (2025) on a higher-thrust engine for AMCA",
      "confidence": "low-medium",
      "source": "Defence media reports 2025"
    }
  ],
  "status": "Not a near-term replacement for F404/F414 on Tejas"
}
```

**Tool call: `search_news`**

```json
{
  "topic": "Tejas F404 GE engine delivery delay",
  "days": 90
}
```

**Tool result: `search_news`**

```json
{
  "ok": true,
  "topic": "Tejas F404 GE engine delivery delay",
  "days": 90,
  "count": 6,
  "items": [
    {
      "title": "GE Aerospace to ship 4 engines for Tejas LCA - The Hindu",
      "source": "The Hindu",
      "date": "Wed, 07 Oct 2026 07:00:00 GMT",
      "link": "https://news.google.com/rss/articles/CBMizgFBVV95cUxPSnZLYlpvQjlCSTJ2VmJpTjlJaGtwczhHcFFTOVpRa0JIOTdQWVg3QnlNOHlLQkI2aFhWX28wXzIxM0ctYU9vbi10N1FXVExmRmZDWWV0eldlbzQxUVBpLU1KRndSbThkU05qN3NCRzBCX25EaXpVOERYR05kOGsxbnZuQVItUzlzOENmV05iY0p6M0RSZ2lFVE1yRkZqcTBBMVgyWWNvbkdieW1zZmVCRzJDMjNZMGozT3AwSmNJLXZBRkFQYzVYX19tT0Q2d9IB1AFBVV95cUxObXgtajU4U2t1MkpjLUl6ZlFCLTVHWmJVbU5pS0N6WVQ2T1pSMUtMRzBVbS1rdlRPaG4wV2I1Y0ZWMnptUno1NWJ4TU91emhXVzlMNnlvUEVFdUNpa2pYc2ZJSjJRX3d0SjJZcjNhSElTVVdpdkQwTGR3Q1h4ZEtOSmdOUFYtWTNkNG9MekJvZjhGeFVZWEdFX0s1RU5zWFA4NUFpTDhVekQ1MjhjaFRhbUZKcUVuekMtRjc4QXpPTHhxa2ZwZFpseW44bUdlaHZZeHF1UQ?oc=5"
    },
    {
      "title": "\"Focused on delivering engines needed to power India’s Tejas\": GE Aerospace ships 4 more F404 engines for Tejas in September - ANI News",
      "source": "ANI News",
      "date": "Wed, 07 Oct 2026 07:00:00 GMT",
      "link": "https://news.google.com/rss/articles/CBMiigJBVV95cUxOcmh1RTh1V2RtOTB1NnVWRzNZMUpKNlpFeUtydWdBaklHOTl5UUtucURQNDBYNDlPM0J4akVva2JoUFpoSUZYYzdnT3AtT0tzU2tOMzgwYXdJWFhPWUZLMVFEVWhHN2doUG0yZm5HYlpuTm1jSXlYT1Uxc2dZY0kycHpITmNtN2tscjlSLUdST0tsTEtpTXRCWG1YOGxJVGdoTzIzNF9XSUc4M09sN0UxOUZoc1k2eXZ3TnRYMXF2ZUp5ZFJOdktXdlgtV254MnFKdko4UDg0MVZsSkxhVV9YUzRSTEVoYjYtV0xONktuZm1BT2NEWWlYOEZob1ZRbkNGNHo2NW9RNWxGUQ?oc=5"
    },
    {
      "title": "GE Aerospace ships four more engines for Tejas Mk-1A; tally reaches 14 - The New Indian Express",
      "source": "The New Indian Express",
      "date": "Wed, 07 Oct 2026 07:00:00 GMT",
      "link": "https://news.google.com/rss/articles/CBMivAFBVV95cUxQSnc3RXZFQ29QS3dKZ1BnNl8xU3YwREFPRUNyN3VlUlRYZ3FObTV0bWhtNmxLT1RobHVSLUNMTGdGdjlwMWlJdVExUjlFRHBzVzFYSGhIM1BFMS1tVnR5ZkpxRjYxNkQtblJiRld1ZEFoWWZpUVZVZnpodGVCZGJwN1lHclVpaHlRcGIweFVHSGZRYmpobURXVVpQSFNQWkZ5WmJwR1Q5RlU5QmF0Tlk3SUJSend4Ymc3b0RmZtIBygFBVV95cUxNZlEyY2xNTlNVZnB4YkhTLVR6UFl5aXNVaEc4VkxlU2N1WTZmNl80VGpKeXVzRTgwMU9ManFaS3lYU29teGJUVVA5SVptLVlFMU1EaUo2Q2luWFZqU0s2WFZBNFZRQWJNS3Vic0VwU2c3Smt2Rl9kUjloUVZZV0tBU0RLM3prUkFPeHByTWFtNkZDSG9iUHoxd1JTdGUydmltVlNROVp3TVBZcVBlOXJNN2dSbnh0a3VkZDB1VWFtMWI0dEZzRW1NTmVB?oc=5"
    },
    {
      "title": "IAF sets March 2027 deadline for first Tejas Mk1A fighter squadron - Aerospace Global News",
      "source": "Aerospace Global News",
      "date": "Wed, 18 Nov 2026 08:00:00 GMT",
      "link": "https://news.google.com/rss/articles/CBMiigFBVV95cUxNNXlZUWlNVTN5ZDVhMmZROWh0NXBhUXd2UncxTHE2QXFmTlR1T2tWX1BQV3NlbHJmRzBqekdmSXJOWmt0TVRmMERFM1JBelNJbGVMV000U0pUaVUxU1JyZFRLWnpFQmszQUswOTdjNC1uY3g2Nm9mNXFUMmN1TVo2TlJLZ1FSREVibmc?oc=5"
    },
    {
      "title": "GE Misses Last Month’s F404 Engine Delivery for Tejas Mk1A, Only One Unit Expected This Month - Defence.in",
      "source": "Defence.in",
      "date": "Mon, 23 Nov 2026 08:00:00 GMT",
      "link": "https://news.google.com/rss/articles/CBMiwwFBVV95cUxQRi1yVmJHSUZiWHl1aG5nOHk0c1VOd0VJRDZEX3NOSEhoRDJpN3V3Q2JFb0F0WjlFQl8tQjJyV0p6Zk04SUVYUXhqZ2tZMmZiS1FHbl83VWxCSzlyQjFnT3dRY2p6ZXQ2bEZZS1RiQ2JGbzJJRUVDbkNnc29wcmdSRjBvdXpSVVY2bE1RRGs2cGk3ZHczaG1VWHVLRUVPVllxa01DUVZWTXplaEFjTnk0LV9xa2tDUHh2X3FzMlFoTGMtd3c?oc=5"
    },
    {
      "title": "EXCLUSIVE: First Tejas Mk1A likely to be handed over to IAF in January ahead of Aero India 2027 - ThePrint",
      "source": "ThePrint",
      "date": "Fri, 13 Nov 2026 08:00:00 GMT",
      "link": "https://news.google.com/rss/articles/CBMiywFBVV95cUxNeVpnVWozbkhiYjVJRGxoLUI2XzlBeE5NZ2g2VVA5RHo0akE5SXRqcUowR1EtQjl1MGlUY3pXdV80ZWpJNksyX0QzbkNIOVRXMzJzRjRCU0VwUXptTFdlN21hWmtrRTk3SS1PS2g2ZGtIWmp6ZFFtTDFMZ0U1MUhKZWRVanJUUzNGZW5lTElMejA1SXVmb1dJNHN0YnI3RzFYY1hwc0xvTW9hWU9FUlNaMURHNHp2Tm15N0Y1NzBZZjgwRUE0T0w0X3lqVdIB0AFBVV95cUxPZkptNkpRYVNLNlRwSFp5LUNvWnpBZG82VmtrVXFBaTBDVThpU1pEc1Q3Ti1LTVU5ak5MeDlBamZ4ZEVxT3FOOFVzc01HNmo4V3N4Yy0tbkJBSXVSZDA5Z3dicFBRZTFSVGsxUVlsWXprYk01YVNwVWhnTGd4aU1nc2o4ZTVveUlLNmJ4MkJhZUhTTlZSb0RGTVlzMDBFZ0VzWlMtVkZjSE5ZV0RIeU5OdHY0SzluYmFPazZpRmtMWWNvR3Bqd0JEcHRwbnktamRh?oc=5"
    }
  ]
}
```

### Model call 2

**Model:**

> Let me check the Kaveri-indigenous angle and the Mk2/F414 talks, plus compute the Kaveri-vs-F404 thrust gap.

**Tool call: `search_news`**

```json
{
  "topic": "Kaveri engine indigenous fighter jet engine programme",
  "days": 90
}
```

**Tool result: `search_news`**

```json
{
  "ok": true,
  "topic": "Kaveri engine indigenous fighter jet engine programme",
  "days": 90,
  "count": 6,
  "items": [
    {
      "title": "After Decades of Foreign Reliance, India Is Finally Resurrecting its Indigenous Fighter Engine - TheWire.in",
      "source": "TheWire.in",
      "date": "Tue, 15 Dec 2026 13:16:33 GMT",
      "link": "https://news.google.com/rss/articles/CBMivgFBVV95cUxPOEdXWi1QMkpSc09HSjVCVS1Pc25UaU9yTUVKWjRyM2trN1hPVmVoVUplMzBra0ZWMkwyMUJ3RkRvYTFKdDNzc0diYmtJRVZpbllZZmlMb3ZlLWgxUjNYTUhLbmF6Sl9JYTVNZ28wLXRJbGZPV1lGYnk5TGRucm5SaHBfaGM2Qk4wWjdOSHFBOUd5ZjBLN1Q5ZmpsN3F2M3VqT2h3T3NSTjl0R2Q3SU5vdGh0M0Z2S25OQmoySk5n0gHQAUFVX3lxTE93bHhkeHc0azlqa2NtQUpWOC1udnI0Z0tyeEpPbFd3UnBfbXdDZ3A3UFBfQ3VILU9meWxrUnRzSmxFOWxvbFJ1WS02czNTRG9HcmpCRWpsbjFFbVFtb01reVRnUXotbGh5dko2RE8yU250T0ZzZTYySUk1MlYwSlR2Vm5VYmVwM1JRZmN6MldIQ003ZHlSWDg1NG5sRUdFdzZFbHZHeER5Y0VaQ2ZuZkVMeVdFdFpPSFhURVEzbUVhOVFNM3JfNDhzNVVxWER3M3A?oc=5"
    },
    {
      "title": "The Strategic Imperative for Kaveri 2.0 - MP-IDSA",
      "source": "MP-IDSA",
      "date": "Fri, 04 Dec 2026 08:00:00 GMT",
      "link": "https://news.google.com/rss/articles/CBMif0FVX3lxTFBTY0t4TEVNQjROMjh5X3Q1ZlROVEtLS2tJMEtfN3l0YjczZ29CSnhJbkh0OVo3bURwQU9mVFZWYWV6MEE5T2JiUGpvX205cU84VU9Rb05ISDMtZFdaT1ZheWRoSEJQR3RZSmxtOUhuelJtYktRaUhnLWRjVXg4bXc?oc=5"
    },
    {
      "title": "India's fighter jet engine efforts get a big boost: Desi Kaveri engine clears key step in Russia, ready fo - The Economic Times",
      "source": "The Economic Times",
      "date": "Wed, 30 Sep 2026 07:00:00 GMT",
      "link": "https://news.google.com/rss/articles/CBMisgJBVV95cUxOLUtSaVY5bFl4MGxsbC1ISTdrWEdjdkVXVV80aUtBWWhTMWtlVXJKblRpVFZTbEdzNGd5UTRxaXpLM2ZsQ2VrRGw5dTdGLU1oM0FUenFUaU1EcnEtRnp1LW9Xd3VlOWtfYndHdDBhSk93UGkzTmlFNFVJV0sxZUxieWhKZXI5VW0wUjlVX2d2WmhtZGhvTFNTWXlfd1VHY1Foa19jVDNaSW1oQ2xmaTJ6Qk1ReE42Zzk3UlVGWVVacWx6SGNTck54NUFaNkNqdFliUDBSeUt3X2EwQzFGRVVSeU9EdmJ2ZGJteTdfWjJoR2hHbGNtMmNCLTZNMjJleHRnR2d4UThhM1dmaGFRM1BXV1hzRnJYT1pfTkZoMTBiUmJxdmh2TzlYTWVuQ0M1Y0d6ZnfSAbcCQVVfeXFMTWpmUGZHZFNWNE5Dd1hLUko4V2hyaXVFc1NXUlJzc2dqX184Vko2Y0U1M20wRlRqanNla2g2NFNKLXZNczFGRW12UEpnZ2xCV3JTRlNLTEM3eTJHMl9pYUYtaHZJT01rVk05dGotd2gyU3hlWmZNd05wVlVjSFZEUHhsNHZfYkk1SnE0WHk1YTBsV0dCV3BOVHFFOXdYUGFVQnVYYk5mUGZwQzJ0ZllxLUs1QTNIXzU2SkVLVklGa2szOWMxV2x5d0IyeWtlbjlSZTZYdnhKbkUyLWxqQ2FfS2Zmb1ppdGpSSE0zS3lYaFlxRUNzR2JCSHlxZDFGUjlFd3lFOXBwU2l2VkxMbTN3ZVBXc1UtX01yV0dJeHl2dGFlWG5CVU5RVmxFQmhJdkQxcGhUSVNkZVE?oc=5"
    },
    {
      "title": "India Eyes Industry-Led Development Of Indigenous Fifth-Generation Fighter Jet Engine With Full Intellectual Property Rights - Swarajya",
      "source": "Swarajya",
      "date": "Tue, 08 Dec 2026 08:00:00 GMT",
      "link": "https://news.google.com/rss/articles/CBMi7AFBVV95cUxPamltRnVTcktqZUJ0enJnclE5c0c1QzlVNFVWdnJsLU1tYzM0YXZ6QVFZR2FCd3UyeUJxUTVDTlpna0o0RXRZanVQNmxEWnFpb2dyMFR6MWpKWlNZQnh3NkQ2azA1S0hQaVVKdjBNQUxtUWVDa2VIdW1KNXEydUN6cFpscG1ISTJZMDFnZFQ0NF9hWkRkRUVFbTFmMWlrc1MwM0ZEWWh2SlZTZU9rRW1XSmo5Rjl4TGl1SVRfSnE0OEt6ZjNrSzJaMGM2TjlLbWl1Wkp6UVNWTEVJXzBfa25TLUs3OEtMVl9DeGZLQtIB_AFBVV95cUxPZ0M4Y0JyV1UtZ290T2toRkxtaDVtcGY1SFZMOTcwblptSEhMR0g3VDlfbVdjUVhYaERHT3liRWplNlRtUUZpSUwzM1J1aVJRdUdBNHVyM3MyR201VUhrWkIxUlJjUlZ5TUJZVzZuY0JCMkhSRFIzcUItMkp5aFduMWFxbjBMbXZ5RGNHTkhWMlZNWl9qTHVFRDctTm8zUGpLQWtMV0pDN3A5ZWFkQ01EazlaT292c0Y1Vk5fS1BYNnp2bTRDV1Y5YmRtWFBZMy10bURzUEtwQzlzdVE2Z3h5Z2VNSFplbEE2MU80aTlsSlctZzZxZ0piRkpoQTU?oc=5"
    },
    {
      "title": "IAF lends a Tejas jet for Kaveri tests. IAF chief hopes trials will help indigenous engine take off - ThePrint",
      "source": "ThePrint",
      "date": "Mon, 07 Dec 2026 08:00:00 GMT",
      "link": "https://news.google.com/rss/articles/CBMi0AFBVV95cUxNdFExSmEyV19tWFNfM2ppellzUmI4OEJjNGEyVFBjN3NEUjkzZmdjR2kxeDU2UTFDTTVnQ0pVZnNOdWpZeFNlcm5tYkpqblpqVk9VLUR2MkZjZF8tSjVjVzZNclpUQ2JPcE9XZy1ZVkZGLWd0NVpkQzZGRHBlOUhrZVJ0TWM5Rkw0M2EtZ3AtTV9Zc3VQXzF2c0dVV3hBSEtwZzNsM2hodGFnQmNjY21OTzN2SjB0UWVTNTZfV0E0OU9pSFFyZDdhZ18yQzBXcFh50gHWAUFVX3lxTE90REtyYnA3Yy1zYUFTOER1NVllc2N1UTZaTC1IMjNydjk3TU1KLVpkTDcxNkp0eVJfb3N5ZC14ajJiTEZ1SnQ3STQ1LUZ5RWhYSnZHRXRlTXN4dGE2Szh4Tm9nTW9JY0VMVE1VV1o1SDkyd0dpekd2MWVneE5NaGNmNjYtVXZ1ckZPSWZQWjlaX1JFTmdZVHh3UTcyelFKU1Bpa1dGejRPTmw0MXh0alZpeVlFSDZmcm5iQ2Y1cWpiQUxmOFFpcW4tX29WYThZM0hCVzU3bUE?oc=5"
    },
    {
      "title": "With AMCA, India dreams of a stealth fighter. But can it really build its engine? - India Today",
      "source": "India Today",
      "date": "Sun, 20 Dec 2026 03:30:00 GMT",
      "link": "https://news.google.com/rss/articles/CBMi3wFBVV95cUxNMXloNkpONUxOQW41ME8tejh2dlFTQk1UcWhaVnR5ZU5zbFZOMGNDZDVjcGxDekxTdVJUMzRoS0xtejhyQnJnOGVuT003eDNYU21YUWgxNW9kNnlKbG44OW9MQWU4MmVESzVyXzZ1bWNHUHlKNWdWSU5ieEtNWndmNzZyLXdwUXhyZVVWaDYtUHljaTZxMFZNbWpMOWhhY2k3ak9mLTRlOWx5cV9JNmJ0MW5kclhqQ0l1Yk1xZXBtOHo4QUxwdjZRSVpmQXpKdmFnTGFkVUZfQWZ4N3pSMUs00gHkAUFVX3lxTE9MOFlLelR4S2xORDliYzhaMlFkVmx4LTc3UFdyalFHSllnellDeXFKanJ2a3N2OF9iX0pHLXhPMFNHa2dURnRnSmNVdHc3N1dtekpsUm5qR3Qya2Z3ZXRkLWNKY3lldG90Vl9jcjhnV21JVm8yUWRNRzRTR1kyd3ZUcmtuQUN2SUE4d2QxeVZfTE8wR2w5YTZQSzNmSTJPU1FPSGhzaXlBbnBZRjlpZmFyVjltd21iVkZ0X2FFLVpJWmI3WGhBNE5xR0x6alhja3dsTTZ1eXdLb2s2a2wwUVFBdFd0SQ?oc=5"
    }
  ]
}
```

**Tool call: `search_news`**

```json
{
  "topic": "Tejas Mk2 F414 engine co-production HAL GE deal",
  "days": 90
}
```

**Tool result: `search_news`**

```json
{
  "ok": true,
  "topic": "Tejas Mk2 F414 engine co-production HAL GE deal",
  "days": 90,
  "count": 6,
  "items": [
    {
      "title": "‘Make in India’ Risks Becoming Foreign Tech Assembled at Home as Questions Loom Over Indias Fighter Jets - TheWire.in",
      "source": "TheWire.in",
      "date": "Sun, 18 Oct 2026 07:00:00 GMT",
      "link": "https://news.google.com/rss/articles/CBMi1wFBVV95cUxPV01sMXdodm5fd1FWamFnblh4Vzg4Ni1GYVRPcGRIaEJRR3JIZWVkRkNJTW56cmozZkJWWWRTRmk3VzFpcHJNQUlwMXAxelRULVpCaGp6bHh3UXkwdDBlbGExZnV3N1dwR2VneWgyWG42ekptNGM1LXlIUl95UVdHSEdfTVNrYUZRZkVhUGlfejF2X0pqR2JUYVlIR3FRLTUxejRybndMa0tRMjlZdXZoYjJTNHNXdl9BSk9YTnBkUTl5ZlZnSm5vbFMxMzV3MktLQ0xjekFoSdIB3AFBVV95cUxPTWJBSnR2RHU2TkVaWWtFTVZsVks2c2I4cWtsSHNyRzJWdk03ZzdicU82b0RBaHNtZmZlSEc0UU9RR0c1Snp6THZVMENkdlRSU0ljS2JJaE9uS05HQ25zY1Vpa3FsSzVVVDlrWkJqd29GTUdZYy0tclVPODZ5R2x0bGZnMTZMYUY2VVQtQVdwU1BOQ3FrVzhPMmlpN3JVM0dYNnBBdDJQQjI0NFFmcXhJaG1UdkNHZVhKR0JmaWdURDByUENad0wtUXdsVXhMYUlkY3ZZVTB2RjVYTHUw?oc=5"
    },
    {
      "title": "As F414 Engine Negotiations Stall, Experts Urge Aggressive Tejas Mk2 Prototype Testing to Avoid Delays - Defence.in",
      "source": "Defence.in",
      "date": "Thu, 26 Nov 2026 08:00:00 GMT",
      "link": "https://news.google.com/rss/articles/CBMi0AFBVV95cUxNa1FFdTdpS2dsV1gxcnZiMHhoaXRFNGJuUVVzUnQ0SEdUMHFFczFEVXhLajBNeHhXU1VoTW1kYzV5U09fQnR3bUgybjFqTlowX1g4TS1pcmtXZmhteEVaSzdRTGo5bmUxSU1PbWtOTzdycUd5WVN1cDJVUG5heEF5Q0R6YXhsMTd2dFhMVnZPRFdYUWwtaUpaRlJIRUlsdTk2ZkY3dzBKQkxtZ3RnYVczXzVTa2RPZ2diVHFQMHVjT2x6anN1aVpLNF9YZndXMWdj?oc=5"
    },
    {
      "title": "Tejas Mk2 Fighter: IAF Reportedly Tells HAL It Needs Over 160 Jets - ClashReport",
      "source": "ClashReport",
      "date": "Mon, 21 Dec 2026 04:28:00 GMT",
      "link": "https://news.google.com/rss/articles/CBMiwAFBVV95cUxNVUlOMDZTZGVxSkVINTRHY3c1QU85OENKYi04ZHdQTDBJNi1hZUpHdXpMY3QwQXVYYjBpSlVsUzF6U0xaVnRvN3d2VHhUY0RXUDFzcWJpZDhZLTZqVFRQeUtSdlk4UkNWLWk3cTR0dlFpSTdGZ0ZBdFFUSFZoakhuZDVDRmtFVVRnbTZwV2lKam1raHNySWRzemVYaDN5MlE0UXpReEJDaFdfRGE0LWtXRE9ObFFWazlDb1VrbHpWakE?oc=5"
    },
    {
      "title": "India’s Fighter Engine Quest after Kaveri - Raksha Anirveda",
      "source": "Raksha Anirveda",
      "date": "Sat, 24 Oct 2026 07:00:00 GMT",
      "link": "https://news.google.com/rss/articles/CBMieEFVX3lxTE91ZFY1MEhVNzZ0UEtreEZhZDE5eC03LWxFeThHTDhTY3Z3NzFEMS11bHZLM3lnRFJaREVuTzBZQjR5UmhRS2VCTHNMS29QNS1yQTNueGhENVVzU2NVZHB1ejAzZmlZY0FIa0pWaXB2YVhnNWRCT0t3bg?oc=5"
    },
    {
      "title": "Rubio Visit Passes Without F-414 Progress, Prolonging Uncertainty for Tejas Mk2 and AMCA Timelines - Defence.in",
      "source": "Defence.in",
      "date": "Fri, 23 Oct 2026 07:00:00 GMT",
      "link": "https://news.google.com/rss/articles/CBMiywFBVV95cUxPbXoxdnUwMm5UMXZ4WlJfUjVPdGJic1dXcWhYNW8tMHN6WVEzb2d2cFJZbjdJclFFLTdMMGtWOTRUZkJFQlE2eHZLaTdGb1FCZ3ZyTXgybHphdTdlcTBZVnZvcTBuZlg0a3pTT2RfcVo2d3NqbTBpTlhnZE1EY2VsRXdPZ1otY3p5b3g5UFRGUW51UlB3UmhsZ3o5WkFzLVAwc0NUand4WGtZQWhmdVZsSVpXTkxsY2swZW9vNGpvZ2JYbXB0U09jMnYtWQ?oc=5"
    },
    {
      "title": "IAF Signals In-Principle Go-Ahead for Tejas Mk2, Communicates Over 160-Jet Requirement to HAL Ahead of 2027 First Flight - Defence.in",
      "source": "Defence.in",
      "date": "Sun, 20 Dec 2026 17:52:34 GMT",
      "link": "https://news.google.com/rss/articles/CBMi6AFBVV95cUxNSlpGR1FVckFMU3ltQ2hxdXZIaG12YWhYRzdteG95LTIxWkkyME5nNUgtcndsVWtCM0FfOEhzQUN5SURTdEJjZlFGNkdlMEVIaEk5RzNhdUdLajd4VWxRTk1QZVFWNTUyRlcyekJKS1FvOW1BWWE3czFHcUx1YkJuUHg5bVhZaGJIV3NLMG10RHNCaXNKd2tROHFKOVlzUzdzRjI0Q0lPazc0dG9mcno5TXdoR0llUFpOaXhBdnFyWVVfamU4dnhvREl0UHU5SnJUYVA1RzU0T0xyZTJvODFSQUhzT09XVGV4?oc=5"
    }
  ]
}
```

**Tool call: `calculate_gap`**

```json
{
  "current": 73,
  "target": 84
}
```

**Tool result: `calculate_gap`**

```json
{
  "ok": true,
  "current": 73,
  "target": 84,
  "gap": 11,
  "percent_of_target_achieved": 86.9,
  "percent_shortfall": 13.1,
  "note": "Values are assumed to be in kN (thrust). A negative gap means current exceeds target."
}
```

### Model call 3

**Final answer:**

> ## Tejas engines vs. US General Electric engines
> 
> **Short answer: every Tejas flying today is powered by a General Electric engine — there is no Indian engine in service.**
> 
> ### Which engine on which variant
> | Variant | Engine | Supplier | Afterburning thrust | Status |
> |---|---|---|---|---|
> | Tejas Mk1 | GE F404-IN20 | GE (USA) | 84 kN | In service since 2016 (IOC 2015, FOC 2019); fleet includes ~40 Mk1/LSP aircraft (lookup_engine) |
> | Tejas Mk1A | GE F404-IN20 | GE (USA) | 84 kN | 99 engines contracted 2021 (~$716M) for 83 jets, plus a further 113 reported ordered late 2025 — 212 total (lookup_engine) |
> | Tejas Mk2 | GE F414-INS6 | GE (USA), planned HAL co-production | 98 kN | No production order; HAL–GE MoU June 2023, deal still under negotiation (lookup_engine) |
> 
> ### The dependence problem
> - **Mk1:** "Fully dependent on US-origin F404 engine; no Indian engine in service" (lookup_engine).
> - **Mk1A:** "Entirely dependent on GE F404 supply; delays have held up Mk1A deliveries" (lookup_engine). Recent news confirms this is live, not historical: GE shipped 4 more F404s in September, taking the Mk1A tally to 14 (ANI, New Indian Express, Oct 2026) — a tiny fraction of 212 ordered; GE then missed a monthly delivery with only one unit expected (Defence.in, Nov 2026). The IAF has set a March 2027 deadline for the first Mk1A squadron (Aerospace Global News, Nov 2026), with the first handover likely January 2027 (ThePrint, Nov 2026).
> - **Mk2:** the F414 strand looks worse, not better — "As F414 Engine Negotiations Stall" (Defence.in, Nov 2026) and "Rubio Visit Passes Without F-414 Progress, Prolonging Uncertainty for Tejas Mk2 and AMCA Timelines" (Defence.in, Oct 2026), even as the IAF signals a 160+ jet requirement ahead of a 2027 first flight (Defence.in, Dec 2026).
> 
> ### Where Kaveri stands
> - Target 81 kN wet / 51 kN dry; achieved roughly **70–73 kN** in ground and high-altitude tests in Russia — never certified or cleared for Tejas (get_kaveri_milestones).
> - Gap to the F404-IN20 it would replace: **11 kN short, i.e. 86.9% of target thrust, 13.1% shortfall** (calculate_gap, 73 vs 84 kN).
> - Programme has pivoted to a dry derivative (~46–49 kN) for unmanned combat aircraft, with Safran talks (2025) on a higher-thrust engine for AMCA (get_kaveri_milestones). Status: "not a near-term replacement for F404/F414 on Tejas."
> - Recent momentum is real though: Kaveri cleared a key step in Russia (Economic Times, Sep 2026), an IAF Tejas has been lent for Kaveri flight tests (ThePrint, Dec 2026), and commentary now frames "Kaveri 2.0" and an industry-led 5th-gen engine with full IPR as strategic imperatives (MP-IDSA, Dec 2026; Swarajya, Dec 2026). Skepticism persists — "can India really build its engine?" (India Today, Dec 2026).
> 
> ### VERDICT
> Tejas engine supply is a **single-point US dependency (GE) across all three variants**, currently binding on the programme: F404 deliveries are trickling in against a 212-engine backlog and the Mk1A squadron stand-up is slipping toward 2027, while the Mk2's F414 arrangement is stalled. Kaveri cannot close the gap in this decade — at 73 kN achieved against the 84 kN F404 benchmark it is ~13% short and uncertified for the airframe, and is being redirected to dry/UCAAV and future-engine work. Expect GE dependence for Mk1, Mk1A and Mk2 through the 2030s, with co-production improving availability but not eliminating dependence.
> 
> **Confidence: medium-high.** Variant/thrust figures are public-reporting-derived and flagged "medium" confidence (lookup_engine); news is consistent across multiple outlets; low-medium confidence on the F414 deal terms and the exact number of engines delivered to date.
