export default function Input({ title, children, className='', ...props }) {
    return (
        <selection className={`bg-white rounded-lg shadow p-4 ${className}`}>
            {title ? (
                <div className="px-5 py-4 border-b">
                    <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
                </div>) : null}
            <div className="p-5">
                {children}
            </div>
        </selection>
    )
}