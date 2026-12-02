#include "check.cuh"
#include <thrust/device_vector.h>
#include <thrust/sort.h>
#include <thrust/transform.h>
#include <thrust/copy.h>
#include <thrust/reduce.h>
#include <thrust/functional.h>
struct Square { __host__ __device__ int operator()(int x) const { return x * x; } };
struct Even { __host__ __device__ bool operator()(int x) const { return x % 2 == 0; } };
int main() {
    int input[] = {4, 1, 3, 2};
    thrust::device_vector<int> values(input, input + 4), selected(4);
    thrust::sort(values.begin(), values.end());
    thrust::transform(values.begin(), values.end(), values.begin(), Square{});
    auto end = thrust::copy_if(values.begin(), values.end(), selected.begin(), Even{});
    int total = thrust::reduce(selected.begin(), end, 0, thrust::plus<int>{});
    CUDA_CHECK(cudaDeviceSynchronize());
    if (total != 20) return EXIT_FAILURE;
    std::printf("even square sum = %d\n", total);
}
