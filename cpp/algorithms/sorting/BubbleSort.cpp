#include "Algorithm.hpp"
#include <chrono>
#include <vector>

class BubbleSort : public Algorithm {
    int i = 0, j = 0, n = 0;

    // Stability tracking: store original index of each element
    std::vector<int> originalIndex;
    // originalIndex[pos] = which original position is now at pos
    // If two equal values have their original order reversed = unstable swap
    // BubbleSort is stable (only swaps on strict >) so unstable should stay 0

    long long lastStepUs = 0; // timing for last step

public:
    void initialize(std::vector<int> data) override {
        arr  = data;
        n    = arr.size();
        i    = 0; j = 0;
        comparisons = 0; swaps = 0; steps = 0; unstable = 0;
        done = false;
        lastStepUs = 0;

        // Record original positions
        originalIndex.resize(n);
        for (int k = 0; k < n; k++) originalIndex[k] = k;
    }

    ActionPacket step() override {
        if (done) return makePacket(ActionType::FINISHED, -1, -1, -1);

        if (i >= n - 1) {
            done = true;
            return makePacket(ActionType::FINISHED, -1, -1, -1);
        }

        // ── TIME THIS STEP ──
        auto t0 = std::chrono::high_resolution_clock::now();

        ActionPacket packet;
        comparisons++; steps++;

        if (arr[j] > arr[j + 1]) {
            // Check stability: if arr[j] == arr[j+1] this would be unstable
            // (BubbleSort only swaps on strict > so this never triggers for equal)
            if (arr[j] == arr[j + 1] && originalIndex[j] > originalIndex[j + 1]) {
                unstable++;
            }
            std::swap(arr[j],           arr[j + 1]);
            std::swap(originalIndex[j], originalIndex[j + 1]);
            swaps++;
            packet = makePacket(ActionType::SWAP, j, j + 1, -1);
        } else {
            packet = makePacket(ActionType::COMPARE, j, j + 1, -1);
        }

        // advance indices
        j++;
        if (j >= n - i - 1) {
            packet.extra = n - i - 1; // signal end of pass → sorted index
            j = 0; i++;
        }

        // ── RECORD TIMING ──
        auto t1 = std::chrono::high_resolution_clock::now();
        lastStepUs = std::chrono::duration_cast<std::chrono::microseconds>(t1 - t0).count();
        packet.timing_us = lastStepUs;

        return packet;
    }

    bool finished() const override { return done; }

    void reset() override {
        i = 0; j = 0;
        comparisons = 0; swaps = 0; steps = 0; unstable = 0;
        done = false; lastStepUs = 0;
    }

    // Memory: original array + originalIndex array + a few ints
    int getMemoryBytes() const override {
        return (int)((arr.size() + originalIndex.size()) * sizeof(int) + 6 * sizeof(int));
    }

    int getUnstableCount() const override { return unstable; }

private:
    ActionPacket makePacket(ActionType type, int a, int b, int ex) {
        ActionPacket p;
        p.type          = (int)type;
        p.indexA        = a;
        p.indexB        = b;
        p.extra         = ex;
        p.comparisons   = comparisons;
        p.swaps         = swaps;
        p.steps         = steps;
        p.timing_us     = lastStepUs;
        p.memory_bytes  = getMemoryBytes();
        p.unstable_count = unstable;
        return p;
    }
};