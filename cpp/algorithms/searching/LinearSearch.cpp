#include "Algorithm.hpp"
#include <chrono>
#include <vector>

using namespace std;

class LinearSearch : public Algorithm {
    int n = 0;
    int current = 0;
    int target = 0;
    int foundAt = -1;
    long long lastStepUs = 0;

public:
    // target is passed via extra — encode in first element of data
    // Convention: data = [target, elem1, elem2, ...]
    void initialize(vector<int> data) override {
        if (data.empty()) { done = true; return; }
        target  = data[0];
        arr     = vector<int>(data.begin() + 1, data.end());
        n       = arr.size();
        current = 0; foundAt = -1;
        comparisons = 0; swaps = 0; steps = 0; unstable = 0;
        done = false; lastStepUs = 0;
    }

    ActionPacket step() override {
        if (done) return makePacket(ActionType::FINISHED, foundAt, -1, target);

        auto t0 = chrono::high_resolution_clock::now();

        ActionPacket packet;
        comparisons++; steps++;

        if (arr[current] == target) {
            foundAt = current;
            done    = true;
            packet  = makePacket(ActionType::MARK_FOUND, current, -1, target);
        } else {
            packet = makePacket(ActionType::COMPARE, current, -1, target);
            current++;
            if (current >= n) {
                done   = true;
                packet = makePacket(ActionType::FINISHED, -1, -1, target);
            }
        }

        auto t1 = chrono::high_resolution_clock::now();
        lastStepUs = chrono::duration_cast<chrono::microseconds>(t1 - t0).count();
        packet.timing_us = lastStepUs;
        return packet;
    }

    bool finished() const override { return done; }

    void reset() override {
        current = 0; foundAt = -1;
        comparisons = 0; swaps = 0; steps = 0;
        done = false; lastStepUs = 0;
    }

    int getMemoryBytes() const override {
        return arr.size() * sizeof(int) + 4 * sizeof(int);
    }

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
        p.unstable_count = 0;
        return p;
    }
};