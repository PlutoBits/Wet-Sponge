type DataContainerProp = {
  optionMap: {
    name: string;
    value: string;
  }[];
};

function DataContainer({ optionMap }: DataContainerProp) {
  return (
    <div className="DataContainer">
      {optionMap.map((option, key) => (
        <div
          className="dataCase"
          data-state={key === optionMap.length - 1 && "dataCaseNoBottom"}
          key={key}
        >
          <p className="n">{option.name}</p>
          <p className="v">{option.value}</p>
        </div>
      ))}
    </div>
  );
}

export default DataContainer;
