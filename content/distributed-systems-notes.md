---
title: "Notes on Distributed Systems"
date: "2026-03-20"
tags: ["study", "systems"]
summary: "Key concepts from studying distributed systems — consensus, replication, and the CAP theorem."
draft: false
---

## CAP Theorem

A distributed system can only guarantee two of three properties simultaneously:

- **Consistency** — every read receives the most recent write
- **Availability** — every request receives a response (not necessarily up-to-date)
- **Partition tolerance** — the system continues to operate despite network partitions

In practice, partition tolerance is non-negotiable in real networks, so the choice is between CP and AP.

## Consensus

The goal: get a set of nodes to agree on a value, even in the presence of failures.

### Raft

Raft uses a leader-based approach:

1. A leader is elected (nodes with the most up-to-date log win elections)
2. The leader accepts writes and replicates to followers
3. A write is committed once a majority of nodes acknowledge it

### Practical implications

- **Quorum writes** — writes succeed only when majority acknowledges → consistent reads
- **Split-brain** — two network partitions each elect a leader → divergent state
