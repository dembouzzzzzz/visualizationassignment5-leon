import React from "react";

function Bars(props) {
    const { data, xScale, yScale, height, selectedStation, setSelectedStation } = props;

    const getColor = (selectedStation, station) => {
        return station === selectedStation ? "red" : "steelblue";
    };

    if (data) {
        return (
            <g>
                {data.map((d, i) => (
                    <rect
                        key={i}
                        x={xScale(d.station)}
                        y={yScale(d.start)}
                        width={xScale.bandwidth()}
                        height={height - yScale(d.start)}
                        fill={getColor(selectedStation, d.station)}
                        onMouseEnter={() => {
                            setSelectedStation(d.station);
                        }}
                        onMouseLeave={() => {
                            setSelectedStation(null);
                        }}
                    />
                ))}
            </g>
        );
    } else {
        return <g></g>;
    }
}

export default Bars;