import React from "react";
import Bars from "./bars.js";
import XAxis from "./xAxis.js";
import YAxis from "./yAxis.js";

function BarChart(props) {
    const {
        offsetX,
        offsetY,
        data,
        xScale,
        yScale,
        height,
        width,
        selectedStation,
        setSelectedStation
    } = props;

    return (
        <g transform={`translate(${offsetX}, ${offsetY})`}>
            <Bars
                data={data}
                xScale={xScale}
                yScale={yScale}
                height={height}
                selectedStation={selectedStation}
                setSelectedStation={setSelectedStation}
            />
            <YAxis
                yScale={yScale}
                height={height}
                axisLable={"Bikers start from"}
            />
            <XAxis
                xScale={xScale}
                height={height}
                width={width}
            />
        </g>
    );
}

export default BarChart;