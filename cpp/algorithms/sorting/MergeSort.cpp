#include "Algorithm.hpp"
#include <chrono>
#include <vector>
#include <queue>

using namespace std;

// Merge sort is recursive — we flatten it into steps using a queue of merge tasks
struct MergeTask {
    int left, mid, right;
};

class MergeSort : public Algorithm {
    int n = 0;
    long long lastStepUs = 0;

    // All merge tasks pre-computed, executed one element at a time
    vector<MergeTask> tasks;
    int taskIndex = 0;

    // Current merge state
    bool merging = false;
    int mLeft, mMid, mRight;
    int mi, mj, mk;
    vector<int> leftBuf, rightBuf;

    // Track which positions are fully sorted
    vector<bool> sortedFlags;

public:
    void initialize(vector<int> data) override {
        arr = data;
        n = arr.size();
        comparisons = 0; swaps = 0; steps = 0; unstable = 0;
        done = false; merging = false; taskIndex = 0;
        lastStepUs = 0;
        tasks.clear();
        sortedFlags.assign(n, false);

        // Pre-compute all merge tasks bottom-up
        for (int width = 1; width < n; width *= 2) {
            for (int left = 0; left < n - width; left += 2 * width) {
                int mid   = left + width - 1;
                int right = min(left + 2 * width - 1, n - 1);
                tasks.push_back({left, mid, right});
            }
        }
    }

    ActionPacket step() override {
        if (done) return makePacket(ActionType::FINISHED, -1, -1, -1);

        auto t0 = chrono::high_resolution_clock::now();
        ActionPacket packet;

        if (!merging) {
            if (taskIndex >= (int)tasks.size()) {
                // Mark everything sorted
                for (int k = 0; k < n; k++) sortedFlags[k] = true;
                done = true;
                return makePacket(ActionType::FINISHED, -1, -1, -1);
            }
            // Start next merge task
            MergeTask& t = tasks[taskIndex++];
            mLeft  = t.left;
            mMid   = t.mid;
            mRight = t.right;

            leftBuf.assign(arr.begin() + mLeft, arr.begin() + mMid + 1);
            rightBuf.assign(arr.begin() + mMid + 1, arr.begin() + mRight + 1);

            mi = 0; mj = 0; mk = mLeft;
            merging = true;

            steps++;
            packet = makePacket(ActionType::SELECT_PIVOT, mLeft, mRight, mMid);
        } else {
            if (mi < (int)leftBuf.size() && mj < (int)rightBuf.size()) {
                comparisons++; steps++;
                if (leftBuf[mi] <= rightBuf[mj]) {
                    arr[mk] = leftBuf[mi++];
                } else {
                    arr[mk] = rightBuf[mj++];
                    swaps++;
                }
                packet = makePacket(ActionType::COMPARE, mk, mMid, mLeft);
                mk++;
            } else {
                // Drain remaining elements
                while (mi < (int)leftBuf.size())  arr[mk++] = leftBuf[mi++];
                while (mj < (int)rightBuf.size()) arr[mk++] = rightBuf[mj++];

                // Mark merged range as sorted
                for (int k = mLeft; k <= mRight; k++) sortedFlags[k] = true;
                merging = false;

                packet = makePacket(ActionType::MARK_SORTED, mLeft, mRight, mRight - mLeft + 1);
            }
        }

        auto t1 = chrono::high_resolution_clock::now();
        lastStepUs = chrono::duration_cast<chrono::microseconds>(t1 - t0).count();
        packet.timing_us = lastStepUs;

        return packet;
    }

    bool finished() const override { return done; }

    void reset() override {
        comparisons = 0; swaps = 0; steps = 0; unstable = 0;
        done = false; merging = false; taskIndex = 0; lastStepUs = 0;
        tasks.clear(); sortedFlags.clear();
    }

    int getMemoryBytes() const override {
        return (arr.size() * 2 + leftBuf.size() + rightBuf.size()) * sizeof(int);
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