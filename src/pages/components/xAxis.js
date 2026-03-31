import React from "react";

function XAxis(props) {
    const { xScale, height, width, axisLable } = props;

    if (xScale) {
        const isLinear = typeof xScale.ticks === "function";

        return (
            <g transform={`translate(0, ${height})`}>
                {isLinear
                    ? xScale.ticks().map((tickValue, index) => (
                          <g
                              key={index}
                              transform={`translate(${xScale(tickValue)}, 0)`}
                          >
                              <line y2="6" stroke="black" />
                              <text
                                  style={{ textAnchor: "middle", fontSize: "10px" }}
                                  dy="1.2em"
                              >
                                  {tickValue}
                              </text>
                          </g>
                      ))
                    : xScale.domain().map((tickValue, index) => (
                          <g
                              key={index}
                              transform={`translate(${xScale(tickValue) + xScale.bandwidth() / 2}, 0)`}
                          >
                              <line y2="6" stroke="black" />
                              <text
                                  transform="rotate(70)"
                                  style={{ textAnchor: "start", fontSize: "10px" }}
                                  dx="0.4em"
                                  dy="0.3em"
                              >
                                  {tickValue}
                              </text>
                          </g>
                      ))}

                <line x1={0} x2={width} stroke="black" />

                {axisLable && (
                    <text
                        x={width / 2}
                        y={60}
                        style={{ textAnchor: "middle", fontSize: "12px" }}
                    >
                        {axisLable}
                    </text>
                )}
            </g>
        );
    } else {
        return <g></g>;
    }
}

export default XAxis;