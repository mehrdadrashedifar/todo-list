export default function SelectInput({
    options = [],
    value,
    onChange,
    className = '',
    ...props
}) {
    return (
        <select
            {...props}
            value={value}
            onChange={onChange}
            className={
                'rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 ' +
                className
            }
        >
            {options.map((option) => (
                <option key={option.value} value={option.value}>
                    {option.label}
                </option>
            ))}
        </select>
    );
}