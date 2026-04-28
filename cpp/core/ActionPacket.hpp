#pragma once

enum class ActionType : int {
    COMPARE       = 0,
    SWAP          = 1,
    MARK_SORTED   = 2,
    SELECT_PIVOT  = 3,
    VISIT_NODE    = 4,
    MARK_FOUND    = 5,
    MARK_LOW      = 6,
    MARK_HIGH     = 7,
    MARK_UNSTABLE = 8,
    FINISHED      = 99
};

struct ActionPacket {
    int type;
    int indexA;
    int indexB;
    int extra;          // pivot index, recursion depth, or misc
    int comparisons;
    int swaps;
    int steps;
    long long timing_us; // microseconds for this step (chrono)
    int memory_bytes;    // peak memory usage so far
    int unstable_count;  // number of stability violations detected
};