#include "Algorithm.hpp"
#include <chrono>
#include <vector>
#include <stack>

using namespace std;

struct QSFrame {
    int low, high;
};

class QuickSort : public Algorithm {
    int n = 0;
    long long lastStepUs = 0;

    stack<QSFrame> callStack;
    int pivotIndex = -1;
    int lo, hi, pi;        // current partition range and pivot
    bool partitioning = false;
    int scanJ = 0;         // scanning pointer in partition
    int storeI = 0;        // store index for partition

public:
    void initialize(vector<int> data) override {
        arr = data;
        n = arr.size();
        comparisons = 0; swaps = 0; steps = 0; unstable = 0;
        done = false; partitioning = false; lastStepUs = 0;
        pivotIndex = -1;

        while (!callStack.empty()) callStack.pop();
        if (n > 1) callStack.push({0, n - 1});
    }

    ActionPacket step() override {
        if (done) return makePacket(ActionType::FINISHED, -1, -1, -1);

        auto t0 = chrono::high_resolution_clock::now();
        ActionPacket packet;

        if (!partitioning) {
            // Pop next subarray to sort
            while (!callStack.empty()) {
                QSFrame f = callStack.top(); callStack.pop();
                if (f.low < f.high) {
                    lo = f.low; hi = f.high;
                    pi = hi;               // pivot = last element
                    pivotIndex = pi;
                    storeI = lo - 1;
                    scanJ = lo;
                    partitioning = true;
                    steps++;
                    packet = makePacket(ActionType::SELECT_PIVOT, pi, lo, hi);
                    goto done_step;
                }
            }
            // Stack empty → done
            done = true;
            return makePacket(ActionType::FINISHED, -1, -1, -1);
        } else {
            if (scanJ < hi) {
                comparisons++; steps++;
                if (arr[scanJ] <= arr[pi]) {
                    storeI++;
                    swap(arr[storeI], arr[scanJ]);
                    swaps++;
                    packet = makePacket(ActionType::SWAP, storeI, scanJ, pivotIndex);
                } else {
                    packet = makePacket(ActionType::COMPARE, scanJ, pi, pivotIndex);
                }
                scanJ++;
            } else {
                // Place pivot in correct position
                storeI++;
                swap(arr[storeI], arr[pi]);
                swaps++;
                pivotIndex = storeI;

                packet = makePacket(ActionType::MARK_SORTED, storeI, -1, storeI);

                // Push subarrays
                if (storeI - 1 > lo) callStack.push({lo, storeI - 1});
                if (storeI + 1 < hi) callStack.push({storeI + 1, hi});

                partitioning = false;
            }
        }

        done_step:
        auto t1 = chrono::high_resolution_clock::now();
        lastStepUs = chrono::duration_cast<chrono::microseconds>(t1 - t0).count();
        packet.timing_us = lastStepUs;
        return packet;
    }

    bool finished() const override { return done; }

    void reset() override {
        comparisons = 0; swaps = 0; steps = 0; unstable = 0;
        done = false; partitioning = false; lastStepUs = 0;
        pivotIndex = -1;
        while (!callStack.empty()) callStack.pop();
    }

    int getMemoryBytes() const override {
        return arr.size() * sizeof(int) + callStack.size() * sizeof(QSFrame);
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
        p.unstable_count = unstable;
        return p;
    }
};