import React from "react";

function Points(props) {
    const {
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

    const getColor = (selectedStation, station) => {
        return station === selectedStation ? "red" : "steelblue";
    };

    const getRadius = (selectedStation, station) => {
        return station === selectedStation ? 10 : 5;
    };

    if (data) {
        const selectedData = data.find(d => d.station === selectedStation);

        return (
            <g>
                {selectedStation && (
                    <rect
                        x={0}
                        y={0}
                        width={width}
                        height={height}
                        fill="yellow"
                        opacity={0.3}
                        pointerEvents="none"
                    />
                )}

                {data.map((d, i) => (
                    <circle
                        key={i}
                        cx={xScale(d.tripdurationS)}
                        cy={yScale(d.tripdurationE)}
                        r={getRadius(selectedStation, d.station)}
                        fill={getColor(selectedStation, d.station)}
                        onMouseEnter={(event) => {
                            setSelectedStation(d.station);
                            if (setSelectedPoint) setSelectedPoint(d);
                            if (setTooltipX) setTooltipX(event.pageX);
                            if (setTooltipY) setTooltipY(event.pageY);
                        }}
                        onMouseMove={(event) => {
                            if (setTooltipX) setTooltipX(event.pageX);
                            if (setTooltipY) setTooltipY(event.pageY);
                        }}
                        onMouseLeave={() => {
                            setSelectedStation(null);
                            if (setSelectedPoint) setSelectedPoint(null);
                            if (setTooltipX) setTooltipX(null);
                            if (setTooltipY) setTooltipY(null);
                        }}
                    />
                ))}

                {selectedData && (
                    <circle
                        cx={xScale(selectedData.tripdurationS)}
                        cy={yScale(selectedData.tripdurationE)}
                        r={10}
                        fill="red"
                        pointerEvents="none"
                    />
                )}
            </g>
        );
    } else {
        return <g></g>;
    }
}

export default Points;