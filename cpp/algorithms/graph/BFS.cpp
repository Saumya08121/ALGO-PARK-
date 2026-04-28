#include "Algorithm.hpp"
#include <chrono>
#include <vector>
#include <queue>

using namespace std;

class BFS : public Algorithm {
    int n = 0;
    int startNode = 0;
    long long lastStepUs = 0;

    vector<vector<int>> adj;
    vector<bool> visited;
    vector<int>  order;      // order nodes were visited
    queue<int>   bfsQueue;
    int          currentNode = -1;
    int          neighborIdx = 0;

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
                adj[v].push_back(u);   // undirected
            }
        }

        visited.assign(n, false);
        order.clear();
        while (!bfsQueue.empty()) bfsQueue.pop();

        visited[startNode] = true;
        bfsQueue.push(startNode);
        currentNode  = -1;
        neighborIdx  = 0;

        comparisons = 0; swaps = 0; steps = 0; unstable = 0;
        done = false; lastStepUs = 0;
    }

    ActionPacket step() override {
        if (done) return makePacket(ActionType::FINISHED, -1, -1, -1);

        auto t0 = chrono::high_resolution_clock::now();
        ActionPacket packet;

        if (currentNode == -1) {
            // Pop next node from queue
            if (bfsQueue.empty()) {
                done = true;
                return makePacket(ActionType::FINISHED, -1, -1, (int)order.size());
            }
            currentNode = bfsQueue.front();
            bfsQueue.pop();
            order.push_back(currentNode);
            neighborIdx = 0;
            steps++;
            packet = makePacket(ActionType::VISIT_NODE, currentNode, -1, (int)order.size());
        } else {
            // Explore one neighbour
            if (neighborIdx < (int)adj[currentNode].size()) {
                int nb = adj[currentNode][neighborIdx++];
                comparisons++; steps++;

                if (!visited[nb]) {
                    visited[nb] = true;
                    bfsQueue.push(nb);
                    packet = makePacket(ActionType::COMPARE, currentNode, nb, (int)bfsQueue.size());
                } else {
                    packet = makePacket(ActionType::MARK_SORTED, currentNode, nb, -1);
                }
            } else {
                // Done with this node's neighbours
                currentNode = -1;
                packet = makePacket(ActionType::MARK_FOUND, -1, -1, (int)order.size());
            }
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
        currentNode = -1; neighborIdx = 0;
        visited.assign(n, false);
        order.clear();
        while (!bfsQueue.empty()) bfsQueue.pop();
        visited[startNode] = true;
        bfsQueue.push(startNode);
    }

    int getMemoryBytes() const override {
        int edgeCount = 0;
        for (auto& v : adj) edgeCount += v.size();
        return (n + edgeCount) * sizeof(int) + n * sizeof(bool);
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