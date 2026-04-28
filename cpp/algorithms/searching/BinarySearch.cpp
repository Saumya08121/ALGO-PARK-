#include "Algorithm.hpp"
#include <chrono>
#include <vector>

using namespace std;

class BinarySearch : public Algorithm {
    int n = 0;
    int target = 0;
    int low = 0, high = 0, mid = 0;
    int foundAt = -1;
    long long lastStepUs = 0;

public:
    // Convention: data = [target, elem1, elem2, ...] (array must be sorted)
    void initialize(vector<int> data) override {
        if (data.empty()) { done = true; return; }
        target  = data[0];
        arr     = vector<int>(data.begin() + 1, data.end());
        n       = arr.size();
        low     = 0;
        high    = n - 1;
        foundAt = -1;
        comparisons = 0; swaps = 0; steps = 0; unstable = 0;
        done = false; lastStepUs = 0;
    }

    ActionPacket step() override {
        if (done) return makePacket(ActionType::FINISHED, foundAt, -1, target);

        if (low > high) {
            done = true;
            return makePacket(ActionType::FINISHED, -1, -1, target);
        }

        auto t0 = chrono::high_resolution_clock::now();

        mid = low + (high - low) / 2;
        comparisons++; steps++;

        ActionPacket packet;

        // Emit low/high markers
        packet = makePacket(ActionType::MARK_LOW, low, high, mid);

        if (arr[mid] == target) {
            foundAt = mid;
            done    = true;
            packet  = makePacket(ActionType::MARK_FOUND, mid, -1, target);
        } else if (arr[mid] < target) {
            packet = makePacket(ActionType::COMPARE, mid, low, high);
            low    = mid + 1;
        } else {
            packet = makePacket(ActionType::COMPARE, mid, low, high);
            high   = mid - 1;
        }

        auto t1 = chrono::high_resolution_clock::now();
        lastStepUs = chrono::duration_cast<chrono::microseconds>(t1 - t0).count();
        packet.timing_us = lastStepUs;
        return packet;
    }

    bool finished() const override { return done; }

    void reset() override {
        low = 0; high = 0; foundAt = -1;
        comparisons = 0; swaps = 0; steps = 0;
        done = false; lastStepUs = 0;
    }

    int getMemoryBytes() const override {
        return arr.size() * sizeof(int) + 5 * sizeof(int);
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