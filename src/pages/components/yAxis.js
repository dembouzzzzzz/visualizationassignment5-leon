import React from "react";

function YAxis(props) {
    const { yScale, height, axisLable } = props;

    if (yScale) {
        const isLinear = typeof yScale.ticks === "function";

        return (
            <g>
                {isLinear
                    ? yScale.ticks().map((tickValue, index) => (
                          <g
                              key={index}
                              transform={`translate(0, ${yScale(tickValue)})`}
                          >
                              <line x2="-6" stroke="black" />
                              <text
                                  style={{ textAnchor: "end", fontSize: "10px" }}
                                  x={-8}
                                  dy="0.32em"
                              >
                                  {tickValue}
                              </text>
                          </g>
                      ))
                    : yScale.domain().map((tickValue, index) => (
                          <g
                              key={index}
                              transform={`translate(0, ${yScale(tickValue) + yScale.bandwidth() / 2})`}
                          >
                              <line x2="-6" stroke="black" />
                              <text
                                  style={{ textAnchor: "end", fontSize: "10px" }}
                                  x={-8}
                                  dy="0.32em"
                              >
                                  {tickValue}
                              </text>
                          </g>
                      ))}

                <line y1={0} y2={height} stroke="black" />

                <text
                    style={{ textAnchor: "end", fontSize: "15px" }}
                    transform={`translate(20, 0) rotate(-90)`}
                >
                    {axisLable}
                </text>
            </g>
        );
    } else {
        return <g></g>;
    }
}

export default YAxis;