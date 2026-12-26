function Switch({
  ValueSetState,
  ValueState,
}: {
  ValueSetState: (checked: boolean) => void;
  ValueState: boolean;
}) {
  return (
    <label className="switch">
      <input
        type="checkbox"
        onChange={(e) => ValueSetState(e.target.checked)}
        checked={ValueState}
      />
      <span className="slider"></span>
    </label>
  );
}

export default Switch;
