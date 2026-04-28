#include "Algorithm.hpp"
#include <chrono>
#include <vector>

using namespace std;

class InsertionSort : public Algorithm {
    int i = 1;
    int j = 0;
    int key = 0;
    int n = 0;
    bool inserting = false;
    vector<int> originalIndex;
    long long lastStepUs = 0;

public:
    void initialize(vector<int> data) override {
        arr = data;
        n = arr.size();
        i = 1;
        j = 0;
        key = 0;
        comparisons = 0; swaps = 0; steps = 0; unstable = 0;
        done = false;
        inserting = false;
        lastStepUs = 0;
        originalIndex.resize(n);
        for (int k = 0; k < n; k++) originalIndex[k] = k;
    }

    ActionPacket step() override {
        if (done) return makePacket(ActionType::FINISHED, -1, -1, -1);

        if (i >= n) {
            done = true;
            return makePacket(ActionType::FINISHED, -1, -1, -1);
        }

        auto t0 = chrono::high_resolution_clock::now();

        ActionPacket packet;

        if (!inserting) {
            // Pick the next element to insert
            key = arr[i];
            j = i - 1;
            inserting = true;
            steps++;
            packet = makePacket(ActionType::COMPARE, i, j < 0 ? 0 : j, i);
        } else if (j >= 0 && arr[j] > key) {
            // Shift element right
            comparisons++; swaps++; steps++;
            arr[j + 1] = arr[j];
            originalIndex[j + 1] = originalIndex[j];
            packet = makePacket(ActionType::SWAP, j, j + 1, i);
            j--;
        } else {
            // Place key in correct position
            if (j >= 0) comparisons++;
            arr[j + 1] = key;
            steps++;
            packet = makePacket(ActionType::MARK_SORTED, j + 1, -1, i);
            inserting = false;
            i++;
        }

        auto t1 = chrono::high_resolution_clock::now();
        lastStepUs = chrono::duration_cast<chrono::microseconds>(t1 - t0).count();
        packet.timing_us = lastStepUs;

        return packet;
    }

    bool finished() const override { return done; }

    void reset() override {
        i = 1; j = 0; key = 0;
        comparisons = 0; swaps = 0; steps = 0; unstable = 0;
        done = false; inserting = false; lastStepUs = 0;
    }

    int getMemoryBytes() const override {
        return (arr.size() + originalIndex.size()) * sizeof(int) + 6 * sizeof(int);
    }

    int getUnstableCount() const override { return unstable; }

private:
    ActionPacket makePacket(ActionType type, int a, int b, int ex) {
        ActionPacket p;
        p.type           = (int)type;
        p.indexA         = a;
        p.indexB         = b;
        p.extra          = ex;
        p.comparisons    = comparisons;
        p.swaps          = swaps;
        p.steps          = steps;
        p.timing_us      = lastStepUs;
        p.memory_bytes   = getMemoryBytes();
        p.unstable_count = unstable;
        return p;
    }
};