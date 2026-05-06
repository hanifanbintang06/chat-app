interface containerProps {
    placeholder?: string
    type?: string
    onChange: (value: string) => void;
}

export default function InputText({placeholder, type, onChange}: containerProps) {
    return(
        <input type={type} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} className="border border-gray-400 w-full px-4 py-3 rounded-md" />

    )
}