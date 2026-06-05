export const metrics = {

  totalRequests: 0,

  successfulRequests: 0,

  failedRequests: 0,

  repairedResponses: 0,

  totalLatency: 0

};



export function trackMetrics({

  success,

  repaired,

  latency

}) {

  metrics.totalRequests++;

  metrics.totalLatency += latency;



  if (success) {
    metrics.successfulRequests++;
  } else {
    metrics.failedRequests++;
  }



  if (repaired) {
    metrics.repairedResponses++;
  }

}



export function getMetrics() {

  return {

    ...metrics,



    avgLatency:

      metrics.totalRequests > 0
        ? (metrics.totalLatency / metrics.totalRequests).toFixed(2)
        : 0,



    successRate:

      metrics.totalRequests > 0
        ? (
            (metrics.successfulRequests /
              metrics.totalRequests) *
            100
          ).toFixed(2) + "%"
        : "0%"

  };

}