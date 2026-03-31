import React from "react";
import Points from "./points.js";
import XAxis from "./xAxis.js";
import YAxis from "./yAxis.js";

function ScatterPlot(props) {
    const {
        offsetX,
        offsetY,
        data,
        xScale,
        yScale,
        height,
        width,
        selectedStation,
        setSelectedStation,
        setSelectedPoint,
        setTooltipX,
        setTooltipY
    } = props;

    return (
        <g transform={`translate(${offsetX}, ${offsetY})`}>
            <Points
                data={data}
                xScale={xScale}
                yScale={yScale}
                height={height}
                width={width}
                selectedStation={selectedStation}
                setSelectedStation={setSelectedStation}
                setSelectedPoint={setSelectedPoint}
                setTooltipX={setTooltipX}
                setTooltipY={setTooltipY}
            />
            <YAxis
                yScale={yScale}
                height={height}
                axisLable={"Trip duration end in"}
            />
            <XAxis
                xScale={xScale}
                height={height}
                width={width}
                axisLable={"Trip duration start from"}
            />
        </g>
    );
}

export default ScatterPlot;