#include "Algorithm.hpp"
#include <chrono>
#include <vector>
#include <stack>

using namespace std;

struct DFSFrame {
    int node;
    int neighborIdx;
};

class DFS : public Algorithm {
    int n = 0;
    int startNode = 0;
    long long lastStepUs = 0;
    int recursionDepth = 0;
    int maxDepth = 0;

    vector<vector<int>> adj;
    vector<bool> visited;
    vector<int>  order;
    stack<DFSFrame> callStack;

public:
    // data = [numNodes, startNode, src0, dst0, src1, dst1, ...]
    void initialize(vector<int> data) override {
        if (data.size() < 2) { done = true; return; }

        n         = data[0];
        startNode = data[1];

        adj.assign(n, vector<int>());
        for (int i = 2; i + 1 < (int)data.size(); i += 2) {
            int u = data[i], v = data[i + 1];
            if (u >= 0 && u < n && v >= 0 && v < n) {
                adj[u].push_back(v);
                adj[v].push_back(u);
            }
        }

        visited.assign(n, false);
        order.clear();
        while (!callStack.empty()) callStack.pop();

        // Push start frame
        visited[startNode] = true;
        callStack.push({startNode, 0});
        order.push_back(startNode);

        recursionDepth = 1;
        maxDepth       = 1;

        comparisons = 0; swaps = 0; steps = 0; unstable = 0;
        done = false; lastStepUs = 0;
    }

    ActionPacket step() override {
        if (done) return makePacket(ActionType::FINISHED, -1, -1, maxDepth);

        auto t0 = chrono::high_resolution_clock::now();
        ActionPacket packet;

        if (callStack.empty()) {
            done = true;
            return makePacket(ActionType::FINISHED, -1, -1, maxDepth);
        }

        DFSFrame& frame = callStack.top();
        int node = frame.node;

        if (frame.neighborIdx == 0) {
            // Just arrived at this node
            steps++;
            packet = makePacket(ActionType::VISIT_NODE, node, -1, recursionDepth);
        } else if (frame.neighborIdx < (int)adj[node].size()) {
            // Explore next neighbour
            int nb = adj[node][frame.neighborIdx++];
            comparisons++; steps++;

            if (!visited[nb]) {
                visited[nb] = true;
                order.push_back(nb);
                callStack.push({nb, 0});
                recursionDepth++;
                if (recursionDepth > maxDepth) maxDepth = recursionDepth;
                packet = makePacket(ActionType::COMPARE, node, nb, recursionDepth);
            } else {
                // Already visited — skip
                packet = makePacket(ActionType::MARK_SORTED, node, nb, recursionDepth);
            }
        } else {
            // All neighbours explored — backtrack
            callStack.pop();
            recursionDepth--;
            packet = makePacket(ActionType::MARK_FOUND, node, -1, recursionDepth);
        }

        if (frame.neighborIdx == 0 && !callStack.empty()) {
            callStack.top().neighborIdx++;  // advance parent's pointer after push
        }

        auto t1 = chrono::high_resolution_clock::now();
        lastStepUs = chrono::duration_cast<chrono::microseconds>(t1 - t0).count();
        packet.timing_us = lastStepUs;
        return packet;
    }

    bool finished() const override { return done; }

    void reset() override {
        comparisons = 0; swaps = 0; steps = 0;
        done = false; lastStepUs = 0;
        recursionDepth = 1; maxDepth = 1;
        visited.assign(n, false);
        order.clear();
        while (!callStack.empty()) callStack.pop();
        visited[startNode] = true;
        callStack.push({startNode, 0});
        order.push_back(startNode);
    }

    int getRecursionDepth() const override { return recursionDepth; }

    int getMemoryBytes() const override {
        int edgeCount = 0;
        for (auto& v : adj) edgeCount += v.size();
        return (n + edgeCount) * sizeof(int) + callStack.size() * sizeof(DFSFrame);
    }

private:
    ActionPacket makePacket(ActionType type, int a, int b, int ex) {
        ActionPacket p;
        p.type           = (int)type;
        p.indexA         = a;
        p.indexB         = b;
        p.extra          = ex;   // recursion depth
        p.comparisons    = comparisons;
        p.swaps          = swaps;
        p.steps          = steps;
        p.timing_us      = lastStepUs;
        p.memory_bytes   = getMemoryBytes();
        p.unstable_count = 0;
        return p;
    }
};