#include <emscripten/bind.h>
#include <vector>
#include <string>
#include "algorithms/graph/BFS.cpp"
#include "algorithms/graph/DFS.cpp"
#include "algorithms/graph/Dijkstra.cpp"

using namespace std;
namespace em = emscripten;   // short alias — no clash with std::function


#include "algorithms/sorting/BubbleSort.cpp"
#include "algorithms/sorting/InsertionSort.cpp"
#include "algorithms/sorting/MergeSort.cpp"
#include "algorithms/sorting/QuickSort.cpp"
#include "algorithms/searching/LinearSearch.cpp"
#include "algorithms/searching/BinarySearch.cpp"

// ── INSTANCES ────────────────────────────────────────────────
BubbleSort    bubbleSorter;
InsertionSort insertionSorter;
MergeSort     mergeSorter;
QuickSort     quickSorter;
LinearSearch  linearSearcher;
BinarySearch  binarySearcher;
BFS      bfsTraverser;
DFS      dfsTraverser;
Dijkstra dijkstraRunner;

// ── PACKET TO JSON ───────────────────────────────────────────
string packetToJson(const ActionPacket& p) {
    return "{"
        "\"type\":"           + to_string(p.type)           +
        ",\"a\":"             + to_string(p.indexA)         +
        ",\"b\":"             + to_string(p.indexB)         +
        ",\"extra\":"         + to_string(p.extra)          +
        ",\"comparisons\":"   + to_string(p.comparisons)    +
        ",\"swaps\":"         + to_string(p.swaps)          +
        ",\"steps\":"         + to_string(p.steps)          +
        ",\"timing_us\":"     + to_string(p.timing_us)      +
        ",\"memory_bytes\":"  + to_string(p.memory_bytes)   +
        ",\"unstable\":"      + to_string(p.unstable_count) +
        "}";
}

// ── BUBBLE SORT ──────────────────────────────────────────────
void   initBubbleSort(vector<int> d) { bubbleSorter.initialize(d); }
string stepBubbleSort()              { return packetToJson(bubbleSorter.step()); }
bool   isBubbleSortDone()            { return bubbleSorter.finished(); }

// ── INSERTION SORT ───────────────────────────────────────────
void   initInsertionSort(vector<int> d) { insertionSorter.initialize(d); }
string stepInsertionSort()              { return packetToJson(insertionSorter.step()); }
bool   isInsertionSortDone()            { return insertionSorter.finished(); }

// ── MERGE SORT ───────────────────────────────────────────────
void   initMergeSort(vector<int> d) { mergeSorter.initialize(d); }
string stepMergeSort()              { return packetToJson(mergeSorter.step()); }
bool   isMergeSortDone()            { return mergeSorter.finished(); }

// ── QUICK SORT ───────────────────────────────────────────────
void   initQuickSort(vector<int> d) { quickSorter.initialize(d); }
string stepQuickSort()              { return packetToJson(quickSorter.step()); }
bool   isQuickSortDone()            { return quickSorter.finished(); }

// ── LINEAR SEARCH ────────────────────────────────────────────
void   initLinearSearch(vector<int> d) { linearSearcher.initialize(d); }
string stepLinearSearch()              { return packetToJson(linearSearcher.step()); }
bool   isLinearSearchDone()            { return linearSearcher.finished(); }

// ── BINARY SEARCH ────────────────────────────────────────────
void   initBinarySearch(vector<int> d) { binarySearcher.initialize(d); }
string stepBinarySearch()              { return packetToJson(binarySearcher.step()); }
bool   isBinarySearchDone()            { return binarySearcher.finished(); }

// ── BFS ──────────────────────────────────────────────────────
void   initBFS(vector<int> d) { bfsTraverser.initialize(d); }
string stepBFS()              { return packetToJson(bfsTraverser.step()); }
bool   isBFSDone()            { return bfsTraverser.finished(); }

// ── DFS ──────────────────────────────────────────────────────
void   initDFS(vector<int> d) { dfsTraverser.initialize(d); }
string stepDFS()              { return packetToJson(dfsTraverser.step()); }
bool   isDFSDone()            { return dfsTraverser.finished(); }

// ── DIJKSTRA ─────────────────────────────────────────────────
void   initDijkstra(vector<int> d) { dijkstraRunner.initialize(d); }
string stepDijkstra()              { return packetToJson(dijkstraRunner.step()); }
bool   isDijkstraDone()            { return dijkstraRunner.finished(); }

// ── BINDINGS ─────────────────────────────────────────────────
EMSCRIPTEN_BINDINGS(engine) {
    em::function("initBubbleSort",      &initBubbleSort);
    em::function("stepBubbleSort",      &stepBubbleSort);
    em::function("isBubbleSortDone",    &isBubbleSortDone);

    em::function("initInsertionSort",   &initInsertionSort);
    em::function("stepInsertionSort",   &stepInsertionSort);
    em::function("isInsertionSortDone", &isInsertionSortDone);

    em::function("initMergeSort",       &initMergeSort);
    em::function("stepMergeSort",       &stepMergeSort);
    em::function("isMergeSortDone",     &isMergeSortDone);

    em::function("initQuickSort",       &initQuickSort);
    em::function("stepQuickSort",       &stepQuickSort);
    em::function("isQuickSortDone",     &isQuickSortDone);

    em::function("initLinearSearch",    &initLinearSearch);
    em::function("stepLinearSearch",    &stepLinearSearch);
    em::function("isLinearSearchDone",  &isLinearSearchDone);

    em::function("initBinarySearch",    &initBinarySearch);
    em::function("stepBinarySearch",    &stepBinarySearch);
    em::function("isBinarySearchDone",  &isBinarySearchDone);

    em::function("initBFS",      &initBFS);
    em::function("stepBFS",      &stepBFS);
    em::function("isBFSDone",    &isBFSDone);

    em::function("initDFS",      &initDFS);
    em::function("stepDFS",      &stepDFS);
    em::function("isDFSDone",    &isDFSDone);

    em::function("initDijkstra", &initDijkstra);
    em::function("stepDijkstra", &stepDijkstra);
    em::function("isDijkstraDone", &isDijkstraDone);
  
    em::register_vector<int>("VectorInt");
}