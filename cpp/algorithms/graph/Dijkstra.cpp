#include "Algorithm.hpp"
#include <chrono>
#include <vector>
#include <queue>
#include <climits>

using namespace std;

struct Edge {
    int to, weight;
};

struct PQNode {
    int dist, node;
    bool operator>(const PQNode& o) const { return dist > o.dist; }
};

class Dijkstra : public Algorithm {
    int n = 0;
    int startNode = 0;
    long long lastStepUs = 0;

    vector<vector<Edge>> adj;
    vector<int>  dist;
    vector<bool> settled;
    priority_queue<PQNode, vector<PQNode>, greater<PQNode>> pq;

    int currentNode = -1;
    int neighborIdx = 0;
    bool processing = false;

public:
    // data = [numNodes, startNode, src0, dst0, weight0, src1, dst1, weight1, ...]
    void initialize(vector<int> data) override {
        if (data.size() < 2) { done = true; return; }

        n         = data[0];
        startNode = data[1];

        adj.assign(n, vector<Edge>());
        for (int i = 2; i + 2 < (int)data.size(); i += 3) {
            int u = data[i], v = data[i + 1], w = data[i + 2];
            if (u >= 0 && u < n && v >= 0 && v < n && w > 0) {
                adj[u].push_back({v, w});
                adj[v].push_back({u, w});
            }
        }

        dist.assign(n, INT_MAX);
        settled.assign(n, false);
        while (!pq.empty()) pq.pop();

        dist[startNode] = 0;
        pq.push({0, startNode});

        currentNode = -1;
        neighborIdx = 0;
        processing  = false;

        comparisons = 0; swaps = 0; steps = 0; unstable = 0;
        done = false; lastStepUs = 0;
    }

    ActionPacket step() override {
        if (done) return makePacket(ActionType::FINISHED, -1, -1, -1);

        auto t0 = chrono::high_resolution_clock::now();
        ActionPacket packet;

        if (!processing) {
            // Pop min-distance node
            while (!pq.empty() && settled[pq.top().node]) pq.pop();

            if (pq.empty()) {
                done = true;
                return makePacket(ActionType::FINISHED, -1, -1, -1);
            }

            PQNode top = pq.top(); pq.pop();
            currentNode = top.node;
            settled[currentNode] = true;
            neighborIdx = 0;
            processing  = true;
            steps++;

            // Emit SELECT_PIVOT to highlight current settled node
            packet = makePacket(ActionType::SELECT_PIVOT, currentNode, -1, dist[currentNode]);

        } else {
            if (neighborIdx < (int)adj[currentNode].size()) {
                Edge& e  = adj[currentNode][neighborIdx++];
                int nb   = e.to;
                int newD = dist[currentNode] + e.weight;
                comparisons++; steps++;

                if (!settled[nb] && newD < dist[nb]) {
                    // Relaxation — better path found
                    dist[nb] = newD;
                    pq.push({newD, nb});
                    swaps++;
                    packet = makePacket(ActionType::SWAP, currentNode, nb, newD);
                } else {
                    packet = makePacket(ActionType::COMPARE, currentNode, nb, dist[nb] == INT_MAX ? -1 : dist[nb]);
                }
            } else {
                // Done processing this node
                processing = false;
                packet = makePacket(ActionType::MARK_SORTED, currentNode, -1, dist[currentNode]);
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
        currentNode = -1; neighborIdx = 0; processing = false;
        dist.assign(n, INT_MAX);
        settled.assign(n, false);
        while (!pq.empty()) pq.pop();
        dist[startNode] = 0;
        pq.push({0, startNode});
    }

    int getMemoryBytes() const override {
        int edgeCount = 0;
        for (auto& v : adj) edgeCount += v.size();
        return (n * 2 + edgeCount * 2) * sizeof(int);
    }

private:
    ActionPacket makePacket(ActionType type, int a, int b, int ex) {
        ActionPacket p;
        p.type           = (int)type;
        p.indexA         = a;
        p.indexB         = b;
        p.extra          = ex;   // distance value
        p.comparisons    = comparisons;
        p.swaps          = swaps;
        p.steps          = steps;
        p.timing_us      = lastStepUs;
        p.memory_bytes   = getMemoryBytes();
        p.unstable_count = 0;
        return p;
    }
};