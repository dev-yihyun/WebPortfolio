import { createContext, useContext, useState } from "react";
import "./Tab.css";

const TabsContext = createContext();

export function Tabs({ defaultValue, value, onValueChange, orientation = "horizontal", children }) {
    const [internalValue, setInternalValue] = useState(defaultValue);

    const currentValue = value ?? internalValue;

    const handleChange = (newValue) => {
        if (value === undefined) {
            setInternalValue(newValue);
        }

        onValueChange?.(newValue);
    };

    return (
        <TabsContext.Provider
            value={{
                value: currentValue,
                onChange: handleChange,
                orientation,
            }}
        >
            <div className={`tabs tabs-${orientation}`}>{children}</div>
        </TabsContext.Provider>
    );
}

export function TabsList({ children, variant = "default", className = "" }) {
    const { orientation } = useContext(TabsContext);

    return (
        <div className={`tabs-list tabs-list-${variant} tabs-list-${orientation} ${className}`}>
            {children}
        </div>
    );
}

export function TabsTrigger({ value, children, disabled = false, className = "" }) {
    const { value: activeValue, onChange, orientation } = useContext(TabsContext);

    const active = activeValue === value;

    return (
        <button
            type="button"
            disabled={disabled}
            className={`tabs-trigger ${
                active ? "active" : ""
            } tabs-trigger-${orientation} ${className}`}
            onClick={() => onChange(value)}
        >
            {children}
        </button>
    );
}

export function TabsContent({ value, children, className = "" }) {
    const { value: activeValue } = useContext(TabsContext);

    if (activeValue !== value) return null;

    return <div className={`tabs-content ${className}`}>{children}</div>;
}
